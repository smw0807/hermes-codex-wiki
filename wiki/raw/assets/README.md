---
title: "OKF 문서 생성 템플릿"
created: 2026-07-02
updated: 2026-07-25
type: hub
tags: [knowledge-management, wiki-ops, workflow]
keywords: [OKF 새 노트 만들기, GEN-Summary, GEN-Tags, Templater, document-generation, frontmatter]
signals: [okf-compatible-metadata, graph-expansion-default, bridge-question, controlled-tags]
sources: [schema.md]
point_count: 4
---

# OKF 문서 생성 템플릿

`assets/template/`은 사람이 Obsidian에서 직접 실행하거나 agent가 새 문서를 만들 때 참고하는 문서 생성 하네스다. 목적은 새 문서를 단순 메모로 끝내지 않고, `title/type/tags/keywords/signals/sources`와 그래프 확장 신호를 함께 남기는 것이다.

## 빠른 OKF 파일 만들기

| 파일 | 역할 |
|---|---|
| [[assets/template/OKF 새 노트 만들기\|OKF 새 노트 만들기]] | Templater의 **Template Hotkeys**에 등록하는 실행 템플릿. 제목·종류·참조 노트를 입력·선택받아, 현재 열어 둔 Markdown 노트와 같은 폴더에 새 OKF 파일을 만든다. |
| [[assets/template/Scripts/create_okf_note.js\|Scripts/create_okf_note.js]] | 제목·종류·시각·참조 노트의 OKF 속성·섹션으로 새 노트의 frontmatter와 raw/판단/wiki/OKF 카드 내용을 만드는 CommonJS user script. 네트워크/파일 부작용이 없다. |
| [[assets/template/Scripts/synthesize_okf_sections.js\|Scripts/synthesize_okf_sections.js]] | 참조 노트 본문을 `gpt-4.1-nano`로 읽어 raw/판단/OKF 카드를 합성하는 CommonJS user script. `create_okf_note.js`와 짝을 이뤄 LLM 정리 단계를 담당한다. 실패하면 `null`을 반환해 빈 템플릿으로 폴백한다. |

### Templater 설정

1. Obsidian **설정 → 커뮤니티 플러그인 → Templater**에서 플러그인을 설치·활성화한다.
2. Templater 설정에서 **Template folder location**을 `assets/template`, **User scripts folder**를 `assets/template/Scripts`로 지정한다.
3. **Template Hotkeys**에 `OKF 새 노트 만들기.md`를 등록한다.
4. Obsidian **설정 → 단축키**에서 `Templater: OKF 새 노트 만들기`에 원하는 단축키(예: `Ctrl+Shift+O`)를 지정한다.
5. 저장된 Markdown 노트를 연 상태에서 단축키를 누르고 제목·종류·참조 노트를 입력한다. 참조 노트 단계에서는 노트 경로 목록을 검색해 선택하며, 현재 노트 또는 `참조 노트 없이 만들기 (빈 템플릿)`도 고를 수 있다. **참조 노트를 고르면** `metadataCache` AST 기반으로 `원문(raw)·판단 메모·OKF 기록 카드`를 먼저 추출하고, 세 섹션 중 하나라도 비어 있으면 `gpt-4.1-nano`가 참조 본문을 읽고 합성한다. `description/type/tags/keywords/signals/sources/point_count`는 frontmatter에서 상속하고, `sources·출처·근거 경로`에는 참조 링크가 자동으로 들어간다. 같은 폴더에 `YYYY-MM-DD 제목.md`가 생성되어 열린다. 같은 이름이 있으면 `2`, `3`처럼 번호를 붙인다. `참조 노트 없이 만들기`를 고르면 LLM 호출 없이 빈 템플릿만 만든다.

새 `.js` 파일을 복사한 직후 Templater가 함수를 찾지 못하면 플러그인을 한 번 껐다 켜거나 **Reload app without saving** 후 다시 실행한다.

> [!safety]
> `create_okf_note.js`는 API 키, 네트워크 요청, 시스템 명령을 사용하지 않고 Markdown 문자열만 만든다. 다만 커뮤니티 플러그인은 신뢰한 코드만 설치·실행한다. 고객 식별 정보나 비밀값은 raw에 붙여넣기 전에 비식별화한다.

## 항상 적용할 두 단계

새 문서를 만들거나 기존 초안을 durable wiki note로 승격할 때는 아래 두 템플릿의 역할을 모두 적용한다.

1. [[assets/template/GEN-Tags\|GEN-Tags]]
   - YAML frontmatter를 로컬 [[schema|위키 스키마]]에 맞춘다.
   - `tags`는 통제 분류에서만 고르고, 문서 고유어는 `keywords`, 반복 패턴은 `signals`로 분리한다.
   - `sources`에는 실제 URL 또는 raw/source 경로만 넣는다.

2. [[assets/template/GEN-Summary\|GEN-Summary]]
   - 본문에 `## OKF 요약`을 추가한다.
   - 요약뿐 아니라 `강화된 cluster`, `드러난 gap`, `생성된 bridge question`, `다음 승격 위치`를 남긴다.
   - 이 블록은 나중에 `_meta/open-questions`, `_meta/comparison-gaps`, `_meta/thesis-candidates`로 승격할지를 판단하는 근거가 된다.

## Agent용 문서 생성 계약

Hermes/cron/remote bot이 `~/wiki`에 문서를 만들 때도 Obsidian UI 템플릿을 직접 실행하지 못할 수 있다. 그 경우에도 산출물은 아래 조건을 만족해야 한다.

- frontmatter는 [[assets/template/GEN-Tags\|GEN-Tags]]와 같은 필드 구조를 가진다.
- 본문 초반 또는 말미에 [[assets/template/GEN-Summary\|GEN-Summary]]와 같은 `## OKF 요약` / `### 그래프 확장 신호` 블록을 둔다.
- 새 문서가 단순 source capture가 아니라 graph-relevant 문서라면 최소 2개 outbound link와 1개 이상의 inbound path를 확보한다.
- `log.md`에는 생성/수정 파일을 위키링크로 기록한다.

## 사용하지 않는 방식

- `tags`에 제품명, 저장소명, 임시 키워드를 계속 추가하지 않는다. 그런 값은 `keywords`로 보낸다.
- 요약만 만들고 `gap`/`bridge question`을 비워두지 않는다. 이 vault의 기본 동작은 `collect → summarize → archive`가 아니라 `collect → connect → expose gaps → generate bridge questions → promote`다.
- URL이나 파일 경로가 확인되지 않은 값을 `sources`에 넣지 않는다.
