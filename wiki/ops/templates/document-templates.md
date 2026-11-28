---
title: "문서 생성 양식"
type: "template"
created: "2026-11-28"
updated: "2026-11-28"
tags: ["template", "work-rule", "wiki"]
confidence: "medium"
keywords: ["frontmatter", "문서 양식", "출처"]
sources: ["[[raw/transcripts/wiki-workspace-request-2026-11-28]]", "[[raw/transcripts/schema-review-decisions-2026-11-28]]"]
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
review_status: unreviewed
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
확인된 관계만 링크. 탐색 링크는 지식 관계와 구분. 개수 강제 없음.
```

## 역할별 추가 항목
- source: source_url 또는 source_path(있는 경우), source_kind, ingested, sha256.
  대화는 source_kind: user-message와 발췌 범위를 표시. 비식별 처리본은 redacted: true와 redaction_note를 기록하고 승인 후 저장·봉인.
- query: 질문, 현재 근거, 분류, 승격 후보, 보류 이유, status.
- inbox: 원문 링크, 확인할 사항, 후속 조치, 실제 담당·기한, status.
- entity: 대상 개요, 확인된 사실, 관계, 출처, review_status.
- concept: 정의, 사용 조건, 근거, 한계, 관계, review_status.
- entity·concept 공통: 아래 graph 양식 사용. 사실·해석·가설을 구분.
- content: 목적·대상 독자, 초안/최종 구분, 구성, 인용, review_status, status.
- project: 목표, 범위, 다음 행동, 담당·기한, 검증 기준, 결정, status.
- meeting: 회의일, 확인된 참석자, 논의, 결정, 액션아이템, 원문 링크.
- decision: 결정, 대안, 이유, 근거, 재검토 조건.

## Graph 양식 (entity·concept)
```markdown
## 확인된 연결
- 대상 노트 / 관계 설명 / 근거 위치
## 드러난 gap
- 현재 근거로 확인할 수 없는 사항 한 문장
## 다음 확인 질문
- 위 gap을 확인할 질문 한 문장
```
실제 항목이 없으면 현재 확인된 항목 없음으로 표시한다. 개수를 맞추려고 생성하지 않는다.
후속 질문 파일도 생성 전에 승인받는다.

## 작성 전후 점검
- 작성 전: 대상 파일·변경 요약·raw·index·log를 포함해 작업 묶음 승인을 받는다.
- 작성 후: 근거·사실/해석 구분·링크·개인정보·raw 해시를 검증한다.
- 사람의 명시적 검수 전에는 reviewed로 표시하지 않는다. 실질적 변경은 unreviewed로 되돌린다.
- log는 frontmatter를 포함해 기존 바이트를 유지하고 끝에만 추가한다.

정책 기준: [[SCHEMA]]. 전체 경로 탐색: [[index]].
