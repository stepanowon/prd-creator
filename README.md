# PRD Creator

Claude Code 플러그인으로, 단계별 질문을 통해 PRD(Product Requirements Document) 마크다운 파일을 생성합니다.

## 설치

Claude Code에서 이 저장소를 플러그인으로 추가합니다.

```
/plugin marketplace add stepanowon/prd-creator
/plugin install prd-creator@prd-creator
```

로컬 경로에서 바로 설치할 수도 있습니다.

```
/plugin install /path/to/prd-creator
```

## 사용법

Claude Code에서 스킬을 호출합니다.

```
/prd-creator
```

### 모드 선택

| 모드 | 설명 |
|------|------|
| **A) 대화형** | Claude가 각 섹션을 순서대로 질문 → 답변 수집 → `.md` 저장 |
| **B) 템플릿** | `prd-template.md` 생성 → 직접 편집 → `/prd-creator finish`로 완성 |

## PRD 섹션 구성

총 8개 섹션으로 구성됩니다.

1. **개요** — 제품명, 한 줄 설명, 버전
2. **목적 및 배경** — 해결하려는 문제, 시장 기회
3. **타겟 사용자** — 주요 사용자 그룹, 페르소나
4. **기능 요구사항** — 핵심 기능 목록
5. **기술 스택 및 인증 방식** — Frontend/Backend/Database/Infra 등 계층(Tier)별 기술 스택, 인증 방식
6. **비기능 요구사항** — 성능, 보안, 확장성
7. **마일스톤** — 일정 및 단계별 목표
8. **성공 지표** — KPI, 측정 기준

## 출력 예시

```markdown
# My SaaS App PRD

**버전:** 1.0
**작성일:** 2026-06-02

---

## 개요

이 제품은 개발자를 위한 PRD 자동 작성 도구입니다.

## 목적 및 배경
...
```

## 구조

```
prd-creator/
├── .claude-plugin/
│   ├── plugin.json        # 플러그인 매니페스트
│   └── marketplace.json   # 마켓플레이스 등록 정보
└── skills/
    └── prd-creator/
        └── SKILL.md
```
