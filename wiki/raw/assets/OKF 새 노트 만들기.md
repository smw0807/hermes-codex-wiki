<%*
// 이 템플릿은 Template Hotkeys에 등록해 사용합니다.
// 현재 열려 있는 Markdown 노트의 폴더에 OKF 파일을 만들고 바로 엽니다.
// 참조 노트를 고르면 LLM(gpt-4.1-nano)이 원문을 정리해 raw/판단/OKF 카드를 합성한다.
tR = "";

const requestedTitle = await tp.system.prompt(
    "새 OKF 파일 제목을 입력하세요",
    "예: 주간 FAQ 초안 회의",
    false,
    false,
    true,
);

if (requestedTitle === null) {
    new Notice("OKF 파일 생성을 취소했습니다.");
    return;
}

const title = requestedTitle.trim();
if (!title) {

    new Notice("제목이 비어 있어 OKF 파일을 만들지 않았습니다.");
    return;


}

const kind = await tp.system.suggester(
    ["회의록 · 업무 진행", "결정 · 승인 경계", "자료 · 리서치"],
    ["meeting", "decision", "research"],
    false,
    "OKF 파일 종류 선택",
    undefined,
    "meeting",
);

if (!kind) {
    new Notice("파일 종류 선택이 취소되었습니다.");
    return;
}

const activeFile = app.workspace.getActiveFile();
if (!activeFile) {
    new Notice("먼저 저장된 Markdown 노트를 열고 다시 실행하세요.");
    return;
}

const noReference = "__okf_no_reference__";
// 최근 수정 순 정렬 + 상위 100개로 제한해 suggester UI 지연을 방지.
const referenceFiles = app.vault
    .getMarkdownFiles()
    .filter((file) => file.path !== activeFile.path)
    .sort((left, right) => (right.stat?.mtime ?? 0) - (left.stat?.mtime ?? 0))
    .slice(0, 100);
const selectedReference = await tp.system.suggester(
    [
        "참조 노트 없이 만들기 (빈 템플릿)",
        `현재 노트: ${activeFile.path}`,
        ...referenceFiles.map((file) => file.path),
    ],
    [noReference, activeFile, ...referenceFiles],
    false,
    "참조할 기존 노트를 검색해 선택하세요 (최근 수정순, LLM이 정리)",
);

if (!selectedReference) {
    new Notice("참조 노트 입력이 취소되어 OKF 파일을 만들지 않았습니다.");
    return;
}

const referenceLink = selectedReference === noReference
    ? ""
    : `[[${selectedReference.path.replace(/\.md$/i, "")}]]`;

// metadataCache.headings 기반 섹션 추출.
// - 헤딩 레벨 1-3, **굵게**/`코드`/이탤릭 포맷, 끝 콜론 등을 자동 처리.
// - 동급/상위 헤딩이 다음 섹션 경계가 되도록 level-aware 종료.
// - 코드 펜스 안의 `##`는 AST가 이미 무시하므로 안전.
const normalizeHeading = (text) => String(text)
    .replace(/[*_`]/g, "")
    .replace(/[:：\s]+$/g, "")
    .replace(/\s+/g, "")
    .toLowerCase();
const extractSection = (content, allHeadings, targetHeadings) => {
    if (!Array.isArray(allHeadings) || allHeadings.length === 0) return "";
    const targets = targetHeadings.map(normalizeHeading);
    const targetIdx = allHeadings.findIndex((h) => targets.includes(normalizeHeading(h.heading)));
    if (targetIdx === -1) return "";

    const target = allHeadings[targetIdx];
    const targetLevel = target.level;

    let endLine = content.split(/\r?\n/).length;
    for (let i = targetIdx + 1; i < allHeadings.length; i++) {
        if (allHeadings[i].level <= targetLevel) {
            endLine = allHeadings[i].position.start.line;
            break;
        }
    }

    const lines = content.split(/\r?\n/);
    return lines.slice(target.position.start.line + 1, endLine).join("\n").trim();
};
const stripFrontmatter = (text) => {
    const match = /^---\r?\n[\s\S]*?\r?\n---\r?\n?/.exec(text);
    return match ? text.slice(match[0].length) : text;
};

const reference = selectedReference === noReference
    ? null
    : await (async () => {
        const fileCache = app.metadataCache.getFileCache(selectedReference);
        const referenceText = await app.vault.read(selectedReference);
        const frontmatter = fileCache?.frontmatter || {};
        const headings = fileCache?.headings || [];

        // 1단계: AST 기반 추출 (참조가 이미 OKF 형식이면 그대로 가져온다)
        const result = {
            frontmatter,
            raw: extractSection(referenceText, headings, ["원문(raw)", "원문"]),
            judgment: extractSection(referenceText, headings, ["판단 메모"]),
            okfCard: extractSection(referenceText, headings, ["OKF 기록 카드"]),
            referenceBody: stripFrontmatter(referenceText),
        };

        // 2단계: 어느 섹션도 없거나 일부만 있으면 LLM으로 합성한다.
        // 세 섹션이 모두 있으면 LLM 호출을 건너뛴다(비용·시간 절약).
        const needsSynthesis = !result.raw || !result.judgment || !result.okfCard;
        if (needsSynthesis) {
            const synthesized = await tp.user.synthesize_okf_sections({
                referencePath: selectedReference.path,
                referenceBody: result.referenceBody,
                kind,
                title,
            });
            if (synthesized) {
                result.raw = synthesized.raw || result.raw;
                result.judgment = synthesized.judgment || result.judgment;
                result.okfCard = synthesized.okfCard || result.okfCard;
            }
        }

        return result;
    })();

const folder = activeFile.parent?.path || "";
const safeFileName = title
    .replace(/[\\/:*?"<>|]/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\.+$/g, "")
    .trim();

if (!safeFileName) {
    new Notice("운영체제에서 사용할 수 있는 파일명 문자가 없습니다.");
    return;
}


const date = tp.date.now("YYYY-MM-DD");
const timestamp = tp.date.now("YYYY-MM-DDTHH:mm:ssZ");
const baseFileName = `${date} ${safeFileName}`;
const filePath = (fileName) => (folder ? `${folder}/${fileName}.md` : `${fileName}.md`);

let fileName = baseFileName;
let suffix = 2;
while (await tp.file.exists(filePath(fileName))) {
    fileName = `${baseFileName} ${suffix}`;
    suffix += 1;
}

const content = tp.user.create_okf_note({ title, kind, date, timestamp, referenceLink, reference });
const createdFile = folder
    ? await tp.file.create_new(content, fileName, false, folder)
    : await tp.file.create_new(content, fileName, false);

await app.workspace.getLeaf(true).openFile(createdFile);
new Notice(`OKF 파일을 만들었습니다: ${createdFile.path}`);
%>
