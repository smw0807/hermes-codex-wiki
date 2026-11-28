---
title: "에이전트 작업공간 진입 규칙"
type: "workspace"
created: "2026-11-28"
updated: "2026-11-28"
tags: ["wiki", "work-rule"]
confidence: "medium"
keywords: ["작업공간", "에이전트"]
sources: []
---
# Agent Workspace

주요 문서 작업공간은 이 저장소의 `wiki/`이다.
작업 시작 시 `wiki/SCHEMA.md`, `wiki/index.md`, `wiki/log.md` 최근 항목,
`wiki/00_home/dashboard.md`를 읽는다. Hermes 전용 세부 규칙은 `.hermes.md`에 있다.

원문은 raw/, 질문은 queries/, 운영 입력은 ops/inbox/, 실행 계획은 ops/projects/,
지식은 entities/·concepts/, 제작물은 content/로 구분한다.
raw는 수정하지 않는다. 필수 frontmatter·출처·교차 링크를 유지한다.
실질적 변경은 index와 append-only log에 반영한다.
기존 note/는 사용자 지시 없이 이동·일괄 수집하지 않는다. 커밋·푸시는 별도 요청 때만 한다.
