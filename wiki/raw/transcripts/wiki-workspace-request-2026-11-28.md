---
title: "Wiki 작업공간 구축 요청 원문"
type: "source"
created: "2026-11-28"
updated: "2026-11-28"
tags: ["source", "wiki", "work-rule"]
confidence: "medium"
keywords: ["사용자 요청", "작업공간", "폴더 구조"]
sources: []
ingested: "2026-11-28"
source_kind: "user-message"
sha256: "31c7afb23327804fc6b57d038df712367a718c3cac60cdf8d747f5274514c6e3"
---
llm wiki를 만들고, 앞으로 hermes가 주요 작업공간으로 활용하도록 셋팅해 

## 구조
./wiki/
├── SCHEMA.md         ← 문서 형식과 폴더 역할의 기준
├── index.md          ← Wiki의 주요 진입점
├── log.md            ← 변경 이력
├── 00_home/          ← 대시보드·날짜 색인·일상 진입점
├── raw/              ← 원문과 출처 보존
├── queries/          ← 질문·분류·승격 대기
├── entities/         ← 사람·제품·조직 등 지식 노드
├── concepts/         ← 개념·주제 지식 노드
├── content/          ← 교육·연구·영상 등 제작 산출물
└── ops/              ← inbox·프로젝트·회의·결정·운영 기록


### 실제 운영에서 쓰는 흐름

원문이 들어옴
    ↓
raw/                  원문과 출처 보존
    ↓ 분류·질문·판단
queries/ 또는 ops/inbox/   아직 승격·조치 전인 기록
    ↓ 반복 가치·제작 필요 확인
concepts/ entities/ content/ ops/projects/

### 폴더 역할

| 폴더 | 저장하는 것 | 저장하지 않는 것 |
|---|---|---|
| `raw/` | 받은 원문, 이메일 원본, 링크 캡처, 실행 원문 | 해석만 남긴 최종 결론 |
| `queries/` | 질문, 분류 메모, 승격 전 판단 | 원문 전체의 무분별한 복사 |
| `ops/inbox/` | 확인·분류·후속 조치가 필요한 운영 입력 | 장기 지식 노드 |
| `ops/projects/` | 프로젝트·회의·결정·실행 계획 | 단순 링크 하나 |
| `content/` | 강의·연구·영상·보고서 등 제작 산출물 | 검토 전 raw 원문 |

### 파일생성 시 속성
마크다운 문서
예시>
---
title: 회의록 요약 규칙
type: entity
created: "YYYY-MM-DD" # 실행일로 교체
updated: "YYYY-MM-DD" # 실행일로 교체
tags: [work-rule, meeting, summary]
confidence: low # 단일 교육용 원문에만 근거함
keywords: [회의록, 액션아이템, 담당자, 마감일]
sources:
  - [[raw/sample-meeting-log]]
