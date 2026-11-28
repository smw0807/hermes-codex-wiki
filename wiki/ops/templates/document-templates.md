---
title: "문서 생성 양식"
type: "template"
created: "2026-11-28"
updated: "2026-11-28"
tags: ["template", "work-rule", "wiki"]
confidence: "medium"
keywords: ["frontmatter", "문서 양식", "출처"]
sources: ["[[raw/transcripts/wiki-workspace-request-2026-11-28]]"]
---
# 문서 생성 양식

복사 후 날짜를 실행일로, 제목·type·키워드·출처를 실제 내용으로 교체한다.
아래는 실행 전 템플릿이며 실제 문서나 완료된 업무가 아니다.

```yaml
---
title: "회의록 요약 규칙"
type: concept
created: "YYYY-MM-DD"
updated: "YYYY-MM-DD"
tags: [work-rule, meeting, summary]
confidence: low
keywords: [회의록, 액션아이템, 담당자, 마감일]
sources:
  - "[[raw/transcripts/실제로-존재하는-출처]]"
---
```

## 공통 본문
```markdown
# 실제 제목
## 요약
## 근거 / 출처
## 판단 / 미확정 사항
## 관련 문서
실제로 존재하는 서로 다른 두 문서 이상의 경로 링크.
```

## 역할별 추가 항목
- source: source_url 또는 source_path(있는 경우), source_kind, ingested, sha256.
  대화 원문은 source_kind: user-message로 표시. 본문 수정 없이 저장.
- query: 질문, 현재 근거, 분류, 승격 후보, 보류 이유, status.
- inbox: 원문 링크, 확인할 사항, 후속 조치, 실제 담당·기한, status.
- entity: 대상 개요, 확인된 사실, 관계, 출처.
- concept: 정의, 사용 조건, 근거, 한계, 관련 개념.
- content: 목적·대상 독자, 초안/최종 구분, 구성, 인용, 검수, status.
- project: 목표, 범위, 다음 행동, 담당·기한, 검증 기준, 결정, status.
- meeting: 회의일, 확인된 참석자, 논의, 결정, 액션아이템, 원문 링크.
- decision: 결정, 대안, 이유, 근거, 재검토 조건.

검증 기준: [[SCHEMA]]. 전체 경로 탐색: [[index]].
