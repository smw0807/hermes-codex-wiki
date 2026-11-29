/**
 * Create the starter content for an OKF-compatible note.
 *
 * This function has no network, API-key, shell-command, or file-system side
 * effects. The companion Templater launcher owns the interactive prompts and
 * file creation, then calls this function for Markdown content.
 *
 * Reference handling contract:
 * - Frontmatter fields are inherited from the reference note when present.
 * - Sections (`원문(raw)` / `판단 메모` / `OKF 기록 카드`) are copied verbatim
 *   from the reference when those exact headings exist (cache-based extraction
 *   handles formatting variants and heading levels 1–3).
 * - The reference link itself is promoted into `sources`, `출처:` and `근거 경로:`
 *   so the new note is graph-linked even when the reference has no OKF
 *   sections yet. We do NOT synthesize raw/description text from the reference
 *   body — that would violate single-source-of-truth.
 *
 * @param {{title: string, kind?: string, date: string, timestamp: string, referenceLink?: string, reference?: {frontmatter?: object, raw?: string, judgment?: string, okfCard?: string}}} input
 * @returns {string} Markdown content for a new OKF note.
 */
function createOkfNote(input) {
    const { title, kind = "meeting", date, timestamp, referenceLink = "", reference = null } = input || {};

    if (!title || !String(title).trim()) {
        throw new Error("OKF 파일 제목이 비어 있습니다.");
    }
    if (!date || !timestamp) {
        throw new Error("OKF 파일 생성 날짜 또는 시각이 없습니다.");
    }

    const profiles = {
        meeting: {
            type: "meeting-minutes",
            tags: ["workflow", "knowledge-management"],
            rawLabel: "회의록 원문 또는 비식별 메모",
            judgmentFirst: "회의에서 합의·결정된 사항",
            judgmentLast: "담당자·승인자·다음 회의까지 할 일",
        },
        decision: {
            type: "decision",
            tags: ["workflow", "knowledge-management", "safety"],
            rawLabel: "결정에 사용한 원문·근거",
            judgmentFirst: "결정의 범위·영향",
            judgmentLast: "되돌릴 수 있는지·승인자·승인 기준",
        },
        research: {
            type: "research",
            tags: ["knowledge-management"],
            rawLabel: "자료 발췌·관찰 원문",
            judgmentFirst: "이 자료가 업무에 주는 의미",
            judgmentLast: "자료의 한계·신뢰도·추가 확인 지점",
        },
    };
    const profile = profiles[kind] || profiles.meeting;
    const cleanTitle = String(title).trim();
    const cleanReferenceLink = String(referenceLink ?? "").trim().replace(/\r?\n/g, " ");
    const frontmatter = reference?.frontmatter && typeof reference.frontmatter === "object"
        ? reference.frontmatter
        : {};
    const textValue = (value, fallback = "") => {
        if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
            const trimmed = String(value).trim();
            return trimmed || fallback;
        }
        return fallback;
    };
    const listValue = (value, fallback) => {
        if (Array.isArray(value)) {
            return value
                .filter((item) => typeof item === "string" || typeof item === "number")
                .map((item) => String(item).trim())
                .filter(Boolean);
        }
        if (typeof value === "string" && value.trim()) {
            return [value.trim()];
        }
        return fallback;
    };
    const description = textValue(frontmatter.description);
    const type = textValue(frontmatter.type, profile.type) || profile.type;
    const tags = listValue(frontmatter.tags, profile.tags);
    const keywords = listValue(frontmatter.keywords, []);
    const signals = listValue(frontmatter.signals, []);
    // sources: inherit if present, otherwise seed with the reference link so
    // the new note is graph-anchored to where it came from.
    const inheritedSources = listValue(frontmatter.sources, []);
    const sources = inheritedSources.length > 0
        ? inheritedSources
        : (cleanReferenceLink ? [cleanReferenceLink] : []);
    const requestedPointCount = Number(frontmatter.point_count);
    const pointCount = Number.isInteger(requestedPointCount) && requestedPointCount >= 1 && requestedPointCount <= 5
        ? requestedPointCount
        : 3;

    // --- Section builders: preserve extracted content, but guarantee the
    // reference link is present in 출처 / 근거 경로 when it would otherwise be
    // empty. We never overwrite an explicit 출처 line that the reference
    // already provided.

    const ensureSourceLine = (block, label, link) => {
        const linePattern = new RegExp(`^[ \\t]*-[ \\t]+${label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[ \\t]*:`, "m");
        if (linePattern.test(block)) {
            // Block already has the label line. If its value is empty and we
            // have a link, fill it in.
            const valuePattern = new RegExp(
                `^([ \\t]*-[ \\t]+${label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[ \\t]*:[ \\t]*)([^\\n]*)$`,
                "m",
            );
            return block.replace(valuePattern, (match, prefix, value) => {
                if (String(value).trim()) return match;
                const trimmedPrefix = prefix.replace(/[ \t]+$/, "");
                return link ? `${trimmedPrefix} ${link}` : trimmedPrefix;
            });
        }
        const head = link ? `${label}: ${link}` : `${label}:`;
        return `- ${head}\n${block}`.trim();
    };

    const extractedRaw = textValue(reference?.raw);
    const rawSection = (() => {
        if (extractedRaw) {
            return ensureSourceLine(extractedRaw, "출처", cleanReferenceLink);
        }
        const sourceLine = cleanReferenceLink ? `- 출처: ${cleanReferenceLink}` : "- 출처: ";
        return `${sourceLine}\n- ${profile.rawLabel}:`;
    })();

    const extractedJudgment = textValue(reference?.judgment);
    const judgmentSection = extractedJudgment
        ? ensureSourceLine(extractedJudgment, "근거 경로", cleanReferenceLink)
        : `- ${profile.judgmentFirst}:\n- 근거 경로: ${cleanReferenceLink || ""}\n- ${profile.judgmentLast}:`;

    const okfCardSection = textValue(reference?.okfCard)
        || `- 강해진 연결: \n- 드러난 빈칸: \n- 다음 질문:`;

    const yamlQuote = (value) => `"${String(value)
        .replace(/\\/g, "\\\\")
        .replace(/"/g, '\\"')
        .replace(/\r?\n/g, " ")}"`;
    const yamlList = (values) => `[${values.map(yamlQuote).join(", ")}]`;

    return `---
title: ${yamlQuote(cleanTitle)}
description: ${yamlQuote(description)}
type: ${yamlQuote(type)}
created: ${date}
updated: ${date}
timestamp: ${timestamp}
tags: ${yamlList(tags)}
keywords: ${yamlList(keywords)}
signals: ${yamlList(signals)}
sources: ${yamlList(sources)}
point_count: ${pointCount}
---

# ${cleanTitle}

> [!tip] 작성 순서
> 원문(raw)에서 확인한 사실 → 판단 메모 → wiki 후보 → OKF 기록 카드 순서로 적습니다. 원문과 해석은 같은 문장에 섞지 않습니다.

## 원문(raw)
${rawSection}

## 판단 메모
${judgmentSection}

## Wiki 후보
- 반복해서 재사용할 개념·결정:
- 연결할 기존 노트: ${cleanReferenceLink}
- 승격 조건(반복 사용/검증 완료/승인 완료): 

## OKF 기록 카드
${okfCardSection}

## 다음 행동
- [ ] 원문 출처를 \`sources\`와 본문에 남긴다.
- [ ] 판단 메모의 승인자·확인 시점을 정한다.
- [ ] 다음 질문 한 개를 다음 작업으로 넘긴다.
`;
}

module.exports = createOkfNote;
