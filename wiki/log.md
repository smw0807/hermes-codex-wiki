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
