<%*
// ==========================================================
// OKF/LLM Wiki metadata template
// - Uses selected text when present; otherwise the whole active note.
// - Creates/replaces YAML frontmatter with the local SCHEMA fields.
// - Keeps tags as controlled taxonomy; pushes specific terms into keywords/signals.
// ==========================================================
const API_KEY = tp.user.secret();
const MODEL_NAME = "gpt-4.1-nano";
tR = "";

let content = tp.file.selection();
const editor = app.workspace.activeLeaf?.view?.editor;
const fileContent = editor ? editor.getValue() : await tp.file.content;
if (!content) content = fileContent;

if (!content || content.trim().length === 0) {
    new Notice("OKF 속성값을 만들 텍스트가 없습니다.");
    return;
}

function extractDateFromFilename(filename) {
    const yyyymmddMatch = filename.match(/(\d{8})/);
    if (yyyymmddMatch) {
        const d = yyyymmddMatch[1];
        return `${d.substring(0, 4)}-${d.substring(4, 6)}-${d.substring(6, 8)}`;
    }
    const yymmddMatch = filename.match(/(\d{6})/);
    if (yymmddMatch) {
        const d = yymmddMatch[1];
        const year = parseInt(d.substring(0, 2)) < 50 ? `20${d.substring(0, 2)}` : `19${d.substring(0, 2)}`;
        return `${year}-${d.substring(2, 4)}-${d.substring(4, 6)}`;
    }
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
}

const fileName = tp.file.title;
const extractedDate = extractDateFromFilename(fileName);
const allowedTags = [
    "model", "architecture", "benchmark", "training",
    "person", "company", "lab", "open-source",
    "optimization", "fine-tuning", "inference", "alignment", "data",
    "scaling-law", "emergent-ability", "evaluation", "safety", "multimodal", "reasoning", "agent", "coding", "workflow", "automation", "memory", "context", "token-optimization", "knowledge-management", "sync", "design", "presentation", "learning",
    "comparison", "timeline", "controversy", "prediction", "survey",
    "source-capture", "digest", "transcript", "repo", "paper", "email", "github", "hacker-news", "youtube", "gmail", "webdav", "mcp", "claude-ecosystem", "research-feed", "triage", "daily-request", "graph-maintenance", "wiki-ops"
];

const systemPrompt = `당신은 Obsidian LLM Wiki의 OKF-compatible frontmatter 생성기입니다.
제공된 텍스트를 보고 아래 로컬 SCHEMA에 맞는 YAML frontmatter만 생성하세요.

[로컬 SCHEMA 핵심]
- title: 한국어 설명형 제목. 공식 제품명/사람/회사/저장소/프로토콜은 원문 유지.
- description: 문서의 재사용 맥락과 핵심 내용을 한 문장으로 설명.
- type: entity | concept | comparison | query | summary | research | thesis | script | curriculum | experiment | project | decision | meeting-minutes | hub 중 하나.
- created: ${extractedDate}
- updated: ${extractedDate}
- timestamp: ISO 8601 형식. 가능한 경우 문서 생성/수집 시각, 없으면 ${extractedDate}T00:00:00+09:00.
- tags: 반드시 허용 태그 목록에서만 2-6개 선택. tags는 통제 분류이며 자유 키워드 덤프가 아니다.
- keywords: 문서 고유 핵심어, 제품명, 저장소명, 다시 찾을 표현 3-8개.
- signals: 반복 패턴, 긴장, 운영 관찰 2-6개.
- sources: 텍스트에 명시된 URL이나 raw/source 경로만 넣고, 없으면 [].
- point_count: 문서 중요도 1-5. 보통 3, 반복적으로 재사용될 운영 규칙/핵심 개념은 4-5.

[허용 tags]
${allowedTags.join(", ")}

[출력 형식]
반드시 아래 YAML frontmatter만 출력하세요. 설명 문장, 코드펜스, 추가 마크다운을 붙이지 마세요.

---
title: "..."
description: "..."
type: research
created: ${extractedDate}
updated: ${extractedDate}
timestamp: ${extractedDate}T00:00:00+09:00
tags: [agent, workflow]
keywords: [핵심어1, 핵심어2]
signals: [반복신호1, 반복신호2]
sources: []
point_count: 3
---`;

new Notice(`OKF 속성값 생성 중... (${MODEL_NAME})`);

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
            temperature: 0.1
        })
    });

    if (response.status === 200) {
        const result = response.json.choices[0].message.content.trim().replace(/^```ya?ml\n?/i, "").replace(/```$/i, "").trim();
        const frontmatterRegex = /^---\n[\s\S]*?\n---/;
        const newContent = frontmatterRegex.test(fileContent)
            ? fileContent.replace(frontmatterRegex, result)
            : `${result}\n\n${fileContent}`;
        if (editor) {
            editor.setValue(newContent);
            new Notice("OKF frontmatter가 적용되었습니다.");
        } else {
            tp.file.cursor_append(`${result}\n\n`);
            new Notice("OKF frontmatter가 삽입되었습니다.");
        }
    } else {
        new Notice(`OKF 속성 API 오류: ${response.status}`);
        console.error("OpenAI Error:", response);
        tp.file.cursor_append(`\n> [!failure] OKF 속성 API 오류\n> 상태 코드: ${response.status}\n`);
    }
} catch (error) {
    new Notice("OKF 속성 스크립트 오류");
    console.error("Script Error:", error);
    tp.file.cursor_append(`\n> [!failure] OKF 속성 스크립트 오류\n> ${error.message}\n`);
}
%>
