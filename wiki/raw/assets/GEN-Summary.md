<%*
// ==========================================================
// OKF/LLM Wiki document-expansion summary template
// - Uses selected text when present; otherwise the whole active note.
// - Appends an OKF-oriented expansion block, not a generic abstract.
// - Pair with GEN-Tags.md before/after creating durable wiki notes.
// ==========================================================
const API_KEY = tp.user.secret();
const MODEL_NAME = "gpt-4.1-nano";
tR = "";

let content = tp.file.selection();
if (!content) {
    const editor = app.workspace.activeLeaf?.view?.editor;
    content = editor ? editor.getValue() : await tp.file.content;
}

if (!content || content.trim().length === 0) {
    new Notice("OKF 요약을 만들 텍스트가 없습니다.");
    return;
}

const systemPrompt = `
당신은 Obsidian 기반 LLM Wiki를 Open Knowledge Format(OKF)에 가깝게 확장하는 문서 편집자입니다.
아래 텍스트를 단순 요약하지 말고, 지식 번들 안에서 재사용될 수 있도록 "요약 + 그래프 확장 신호"를 작성하세요.

[위키 운영 원칙]
- 이 vault는 OKF를 그대로 구현한 저장소가 아니라, OKF와 호환되는 Markdown knowledge bundle입니다.
- 문서는 collect → connect → expose gaps → generate bridge questions → promote 흐름을 따라야 합니다.
- 새 문서는 raw/source, query, entity/concept/comparison/content/ops 중 어디에 속하는지 드러나야 합니다.
- tags는 통제 분류, keywords는 문서 고유 검색어, signals는 반복 패턴/긴장/운영 관찰입니다.

[출력 형식]
반드시 아래 Markdown 블록만 출력하세요. 과장된 표현이나 일반론을 쓰지 마세요.

## OKF 요약

> [!summary] 요약
> - 핵심 주장:
> - 근거/소스:
> - 이 문서가 재사용될 상황:

### 그래프 확장 신호
- 강화된 cluster:
- 드러난 gap:
- 생성된 bridge question:
- 다음 승격 위치:
- 연결해야 할 문서 후보:

### 한계 / 확인 필요
-
`;

new Notice(`OKF 요약 생성 중... (${MODEL_NAME})`);

try {
    const response = await requestUrl({
        url: "https://api.openai.com/v1/chat/completions",
        method: "POST",
        headers: {
            "Authorization": `Bearer ${API_KEY}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model: MODEL_NAME,
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: content }
            ],
            temperature: 0.2
        })
    });

    if (response.status === 200) {
        const result = response.json.choices[0].message.content.trim();
        tp.file.cursor_append(`\n\n${result}\n`);
        new Notice("OKF 요약/그래프 확장 신호가 추가되었습니다.");
    } else {
        new Notice(`OKF 요약 API 오류: ${response.status}`);
        console.error("OpenAI Error:", response);
        tp.file.cursor_append(`\n\n> [!failure] OKF 요약 API 오류\n> 상태 코드: ${response.status}\n`);
    }
} catch (error) {
    new Notice("OKF 요약 스크립트 오류");
    console.error("Script Error:", error);
    tp.file.cursor_append(`\n\n> [!failure] OKF 요약 스크립트 오류\n> ${error.message}\n`);
}
%>
