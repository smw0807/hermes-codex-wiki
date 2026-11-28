---
title: "Wiki 변경 이력"
type: "log"
created: "2026-11-28"
updated: "2026-11-28"
tags: ["wiki"]
confidence: "medium"
keywords: ["변경 이력", "검증", "작업 기록"]
sources: ["[[raw/transcripts/wiki-workspace-request-2026-11-28]]"]
---
# Wiki Log

본문은 append-only. 실행일·행위·변경 파일·검증 결과를 기록한다.
문서 기준: [[SCHEMA]] · 탐색: [[index]].

## [2026-11-28] create | Wiki 기본 구조 생성
- 사용자 요청을 원문으로 보존하고 스키마·진입점·문서 양식·운영 가이드를 생성.
- 기존 note/ 자료는 수정·이동·일괄 수집하지 않음.
- Hermes 설정 적용과 최종 검증은 다음 항목에서 별도로 기록.
- 생성 파일:
  - `.hermes.md`
  - `AGENTS.md`
  - `bin/hermes-wiki`
  - `wiki/00_home/dashboard.md`
  - `wiki/00_home/date-index.md`
  - `wiki/SCHEMA.md`
  - `wiki/index.md`
  - `wiki/log.md`
  - `wiki/ops/projects/wiki-workspace.md`
  - `wiki/ops/templates/document-templates.md`
  - `wiki/raw/transcripts/wiki-workspace-request-2026-11-28.md`

## [2026-11-28] update | Hermes 기본 작업공간 연결
- default 프로필 terminal.cwd를 `/Users/songminwoo/Desktop/git/hermes-codex-wiki/wiki`로 설정하고 CLI readback 확인.
- 프로젝트 `llm-wiki` (`p_d0d0c5c6`) 생성·활성화, primary는 Wiki이고 저장소 루트도 추가 폴더로 등록.
- 기존 `hermes-review` 프로젝트는 보존. 기존 채팅의 workspace나 실행 중 gateway를 강제로 바꾸지 않음.
- `.hermes.md` 상속과 `AGENTS.md` 진입 규칙, `bin/hermes-wiki` 전용 실행기를 생성.
- 전용 실행기는 WIKI_PATH를 export하고 `hermes --in`으로 진입. 일반 CLI의 실행 폴더 의미는 유지.
- 변경: `/Users/songminwoo/.hermes/config.yaml` (config CLI), `/Users/songminwoo/.hermes/projects.db` (project CLI).
- 변경: `/Users/songminwoo/.hermes/skills/research/llm-wiki/SKILL.md`.
- 생성: `/Users/songminwoo/.hermes/skills/research/llm-wiki/references/local-workspace.md`.
- 변경: `/Users/songminwoo/.hermes/skills/autonomous-ai-agents/hermes-agent/references/projects-and-folders.md`.
- 전역 memory에 기본 Wiki 위치 포인터 추가. SOUL.md와 다른 프로필은 수정하지 않음.
- 빈 폴더 보존용 .gitkeep: `00_home/daily`, `raw/articles`, `raw/papers`, `raw/assets`,
  `queries`, `entities`, `concepts`, `content`, `ops/inbox`.

## [2026-11-28] lint | 0 issues found
- 실제 YAML 파서로 Wiki Markdown 8개 속성·문자열 출처·날짜·taxonomy 검증 통과.
- index 총수 8 일치, 누락·고아·깨진 링크·비원문 문서의 링크 부족 없음.
- raw 본문 SHA-256 검증 통과. 원문 안의 예제 링크는 불변 원칙에 따라 검사 제외.
- 저장소 루트·Wiki 루트·ops/projects에서 Hermes 실제 context loader로 `.hermes.md` loaded 확인.
- launcher bash 문법 및 테스트 대역을 통한 WIKI_PATH/--in/인자 전달 검사 통과.
- lint에서 발견한 SCHEMA 예제 링크를 실제 원문 경로로 수정한 뒤 재검증.
- 수정 파일: `wiki/SCHEMA.md`, `wiki/log.md`. index 총수는 변경 없음.
- 기존 note/와 작업 중 별도로 나타난 .obsidian/는 이 작업에서 수정하지 않음. 커밋·푸시하지 않음.

## [2026-11-28] update | 승인된 스키마 개선 반영
- 승인: 사용자 요청과 선택 답변 후 "응 반영해줘."로 제시한 작업 묶음 승인.
- 근거: [[raw/transcripts/schema-review-decisions-2026-11-28]].
- 기존 폴더 유지, entities/concepts 구분, 양쪽에 근거 기반 graph expansion 적용.
- 링크 수 강제 폐지, 사실·해석·gap 구분, 작업 묶음 승인과 사람의 내용 검수 분리.
- 지식·제작물 review_status 추가, 비식별 처리 후 승인·저장·봉인 절차 명문화.
- SCHEMA를 단일 정책 기준으로 지정. 진입 파일·운영 가이드·스킬의 충돌 규칙 정리.
- index는 문서당 한 항목, log는 전체 파일 append-only로 전환. 기존 log의 updated도 고정.
- 기존 역사 기록에 남은 이전 규칙은 재작성하지 않으며 현재 정책은 SCHEMA를 따른다.
- 수정: `wiki/SCHEMA.md`, `wiki/ops/templates/document-templates.md`, `wiki/ops/projects/wiki-workspace.md`, `wiki/index.md`, `.hermes.md`, `AGENTS.md`.
- 추가만 수행: `wiki/log.md`.
- 생성: `wiki/raw/transcripts/schema-review-decisions-2026-11-28.md`.
- 스킬 수정: `~/.hermes/skills/research/llm-wiki/SKILL.md`, `~/.hermes/skills/research/llm-wiki/references/local-workspace.md`.
- 기존 raw·폴더·Hermes 설정은 수정하지 않음. 커밋·푸시하지 않음.

## [2026-11-28] lint | 신규 오류 0, 기존 미비 문서 1
- Wiki Markdown 총 10개, index 항목 10개 중복·누락 없음. frontmatter가 있는 9개 속성·날짜·태그·링크 검사 통과.
- 저장된 해시가 있는 raw 2개 본문 SHA-256 검사 통과. 이번 작업 전 raw 파일 바이트 모두 보존.
- 기존 `raw/clip3_sample-meeting-log.md`에는 frontmatter가 없어 출처 메타데이터·수집 해시를 검증할 수 없음.
  이번 승인 범위 밖 원문이므로 수정·추가 수집·승격하지 않았고 index에 처리 대기로만 표시함.
- 현재 entity·concept·content 실문서는 없음. review_status와 graph 규칙은 SCHEMA와 양식에 반영했으며 실제 지식 내용 검수 완료를 뜻하지 않음.
- Hermes context loader가 저장소 루트·Wiki·ops/projects에서 .hermes.md를 loaded로 확인.
- 작업 중 `.obsidian/workspace.json`의 별도 변경이 관찰됨. 이 작업의 쓰기 대상이 아니며 수정·되돌리기 하지 않음.
- 이 항목 추가 전 log 전체 내용이 기준 바이트와 동일함을 확인. 승인된 log 끝에만 이 항목을 추가.

## [2026-11-28] create | 회의록 요약 규칙 실습 초안
- 사용자 확인: 원문은 `raw/sample-meeting-rule.md`, 유형은 SCHEMA에 맞는 concept. 승인된 묶음은 새 concept·index·log만 포함.
- 생성: `concepts/meeting-summary-rule.md` (review_status: unreviewed). 원문 21·23·25행의 규칙과 27–31행의 미확정 사항을 분리해 기재.
- 갱신: `index.md`에 누락됐던 기존 raw 항목 및 새 concept 항목을 각각 추가하고 실제 Markdown 총수 12로 조정.
- 검증: index 문서별 한 항목·총수 일치, concept 출처 링크·graph 항목·미검수 상태 확인, git diff --check 통과.
- 미해결: 기존 실습 원문의 captured 날짜는 자리표시자이고 SCHEMA 필수 출처 메타데이터·본문 해시가 없어 수집 경위와 무결성을 확정할 수 없음. 원문은 수정하지 않음.
- SCHEMA·기존 entity·기존 raw는 수정하지 않음. 사람의 내용 검수 완료를 주장하지 않음.

## [2026-11-28] create | 신입 구성원 교육 회의 요약 초안
- 승인된 작업 묶음: `ops/projects/new-member-training-meeting.md` 생성, `index.md` 갱신, `log.md` 끝에 기록.
- 원문: [[raw/clip3_sample-meeting-log]]. 결정·제안·담당별 실행 약속을 타임코드로 구분해 초안 작성.
- 새 문서는 `status: draft`; 원문에서 회의 실제 날짜·완료 여부를 확인할 수 없어 추정하지 않음.
- index에 새 문서 한 항목 추가, 전체 Markdown 13개와 색인 13개 일치·중복 없음. git diff --check 통과.
- 기존 raw에는 frontmatter·수집 출처·해시가 없어 원문 무결성과 실제 회의 여부를 확인할 수 없음; 수정하지 않음.
- 기존 SCHEMA·다른 노트·기존 log 기록은 변경하지 않음. 사람의 내용 검수는 미완료.
