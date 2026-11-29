/**
 * Synthesize OKF raw / judgment / okfCard from a reference note via gpt-4.1-nano.
 * Network-bound. Returns null on any failure so the caller falls back to
 * placeholder content.
 *
 * @param {{referencePath: string, referenceBody: string, kind: string, title: string}} input
 * @returns {Promise<{raw: string, judgment: string, okfCard: string} | null>}
 */
async function synthesizeOkfSections(input) {
    const { referencePath = "", referenceBody = "", kind = "meeting", title = "" } = input || {};

    if (!referenceBody || !referenceBody.trim()) {
        return null;
    }

    // Templater injects `requestUrl` and `tp` into the user-script scope.
    // We resolve them lazily so the file remains requireable from Node for tests.
    const getOpenAIKey = require("./secret.js");
    const apiKey = typeof getOpenAIKey === "function" ? getOpenAIKey() : null;
    if (!apiKey) {
        new Notice("OpenAI API 키가 없어 LLM 정리를 건너뜁니다.");
        return null;
    }

    const kindProfile = {
        meeting: {
            focus: "회의록·대화·업무 진행",
            rawHint: "발언·결정·할당·일정 같은 사실",
            judgmentFirst: "회의에서 합의·결정된 사항",
            judgmentLast: "담당자·승인자·다음 회의까지 할 일",
        },
        decision: {
            focus: "결정·승인 경계",
            rawHint: "결정 근거가 된 사실·수치·정책",
            judgmentFirst: "결정의 범위·영향",
            judgmentLast: "되돌릴 수 있는지·승인자·승인 기준",
        },
        research: {
            focus: "자료·리서치",
            rawHint: "출처에서 확인한 객관적 사실·데이터",
            judgmentFirst: "이 자료가 업무에 주는 의미",
            judgmentLast: "자료의 한계·신뢰도·추가 확인 지점",
        },
    }[kind] || {
        focus: "작업 자료",
        rawHint: "원문에서 확인된 사실",
        judgmentFirst: "이 자료가 업무에 주는 의미",
        judgmentLast: "승인 또는 확인이 필요한 지점",
    };

    const systemPrompt = `당신은 OKF(Open Knowledge Format) 호환 Markdown 노트 생성기다.
주어진 참조 노트 본문을 읽고, 새 OKF 노트의 세 섹션 내용을 합성한다.

[OKF 종류: ${kindProfile.focus}]
[OKF 5층 구조 원칙]
- 원문(raw): 확인된 사실·관찰. 해석·판단 금지. ${kindProfile.rawHint} 위주로 발췌.
- 판단 메모: 이 자료의 업무적 해석. kind별 아래 라벨을 그대로 사용.
- OKF 기록 카드: 강해진 연결 / 드러난 빈칸 / 다음 질문 — 각각 1문장.

[작성 규칙]
- 사실과 해석을 한 문장에 섞지 않는다.
- 한국어로 작성. 원문이 외국어면 한국어로 정리.
- "- 출처:" 줄은 작성하지 않는다 (템플릿이 자동으로 채운다).
- "- 근거 경로:" 값은 비워도 된다 (템플릿이 참조 링크로 채운다).
- 모르면 "-" 로 두지 말고 "확인 필요" 라고 쓴다.
- 원문이 길면 핵심 3-5개로 압축.

[출력 형식]
반드시 아래 JSON 키 구조만 출력. 마크다운 펜스·추가 설명·주석 금지.
{
  "raw": "Markdown 리스트. '- (사실)' 형식. 3-5줄.",
  "judgment": "Markdown 리스트. 반드시 아래 세 항목 라벨을 순서대로 포함 (콜론과 한 칸 공백 뒤에 내용):\n- ${kindProfile.judgmentFirst}:\n- 근거 경로:\n- ${kindProfile.judgmentLast}:",
  "okfCard": "Markdown 리스트. 반드시 아래 세 항목 라벨 포함:\n- 강해진 연결:\n- 드러난 빈칸:\n- 다음 질문:"
}`;

    const userPrompt = `[새 OKF 노트 제목]\n${title || "(제목 없음)"}\n\n[OKF 종류]\n${kindProfile.focus}\n\n[참조 노트 경로]\n${referencePath || "(경로 없음)"}\n\n[참조 노트 본문]\n${referenceBody.slice(0, 12000)}`;

    try {
        const response = await requestUrl({
            url: "https://api.openai.com/v1/chat/completions",
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: "gpt-4.1-nano",
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: userPrompt },
                ],
                response_format: { type: "json_object" },
                temperature: 0.2,
            }),
        });

        if (response.status !== 200) {
            new Notice(`LLM 정리 실패 (status ${response.status}). 빈 템플릿으로 진행.`);
            console.error("synthesize_okf_sections HTTP error:", response.status, response.text);
            return null;
        }

        const raw = response.json?.choices?.[0]?.message?.content;
        if (!raw) {
            return null;
        }
        const parsed = JSON.parse(raw);
        const result = {
            raw: String(parsed.raw || "").trim(),
            judgment: String(parsed.judgment || "").trim(),
            okfCard: String(parsed.okfCard || "").trim(),
        };
        if (!result.raw && !result.judgment && !result.okfCard) {
            return null;
        }
        new Notice("OKF 정리 완료.");
        return result;
    } catch (err) {
        console.error("synthesize_okf_sections error:", err);
        new Notice(`LLM 호출 실패: ${err?.message || err}. 빈 템플릿으로 진행.`);
        return null;
    }
}

module.exports = synthesizeOkfSections;
