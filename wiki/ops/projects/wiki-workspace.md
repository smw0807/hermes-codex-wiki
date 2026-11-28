---
title: "Wiki 기본 작업공간 운영"
type: "project"
created: "2026-11-28"
updated: "2026-11-28"
tags: ["wiki", "project", "work-rule"]
confidence: "medium"
keywords: ["Hermes", "기본 작업공간", "재시작", "CLI"]
sources: ["[[raw/transcripts/wiki-workspace-request-2026-11-28]]", "[[raw/transcripts/schema-review-decisions-2026-11-28]]"]
status: "active"
---
# Wiki 기본 작업공간 운영

## 목표와 범위
사용자 요청에 따라 지식·제작·운영 기록의 주요 공간을 `/Users/songminwoo/Desktop/git/hermes-codex-wiki/wiki`로 둔다.
기존 note/ 및 다른 프로젝트를 자동으로 이동·수집하지 않는다. 커밋·푸시는 별도 요청 때만 수행한다.

## 시작
- 기본 진입: [[00_home/dashboard]] → [[index]].
- 규칙: [[SCHEMA]], 이력: [[log]], 양식: [[ops/templates/document-templates]].
- CLI 명시 실행: `hermes --in /Users/songminwoo/Desktop/git/hermes-codex-wiki/wiki`.
- 전용 실행: `bash /Users/songminwoo/Desktop/git/hermes-codex-wiki/bin/hermes-wiki`.
  이 실행기는 WIKI_PATH를 해당 경로로 export하고 저장소 상대 위치의 wiki를 연다.
- 일반 `hermes` CLI는 실행한 폴더를 사용한다. 전역 terminal.cwd만으로 CLI가 자동 이동하지 않는다.

## 연동 설정 목표
- 현재 default 프로필에 `llm-wiki` 프로젝트를 등록하고 활성화한다.
- 기본 terminal.cwd를 Wiki 절대 경로로 지정한다(주로 gateway/cron 기본값).
- 기존 세션·다른 프로젝트의 명시적 workspace는 강제로 바꾸지 않는다.
- 저장소 `.hermes.md`가 하위 경로의 Hermes 운영 규칙을 제공한다.
- AGENTS.md는 다른 에이전트의 진입용이며 실제 규칙은 SCHEMA를 참조한다.
- llm-wiki 스킬에는 이 프로필의 기본 경로와 사용자 폴더 구조를 기록한다.
- 전역 메모리에는 기본 Wiki 위치만 짧게 남긴다. 작업 절차는 여기와 스킬에 둔다.
- 실제 적용·검증 결과는 완료 후 log에 기록한다. 이 문서만으로 실행 완료를 주장하지 않는다.

## 지속 운영
1. SCHEMA를 정책의 단일 기준으로 읽고, raw·index·log를 포함한 대상 파일·변경 요약을 승인받는다.
2. 개인정보·비밀을 제거한 승인된 입력만 보존하고 질문과 운영 조치를 분리한다.
3. 근거를 검토해 승인 범위에서 승격한다. entity·concept에는 확인된 연결·gap·다음 확인 질문을 남긴다.
4. 지식·제작물의 review_status는 쓰기 승인과 별도로 관리한다. 상세 값·전이 규칙은 SCHEMA를 따른다.
5. index는 문서당 한 항목을 갱신한다. 검증 결과는 log 끝에 추가하며 이전 바이트와 updated는 보존한다.
6. 조회는 기록하지 않는다. 범위 밖 불일치는 자동 수정하지 않고 별도 승인 대상으로 보고한다.

## 되돌리기
이 설정 전 terminal.cwd는 `.`이고 활성 프로젝트는 `hermes-review`였다.
필요 시 `hermes config set terminal.cwd .` 및 `hermes project use hermes-review`로 되돌릴 수 있다.
Wiki와 프로젝트 삭제, 스킬·메모리의 포인터 제거는 별도 의사결정으로 수행한다.
