# PRD Creator

Claude Code 스킬로 단계별 질문을 통해 PRD(Product Requirements Document) 마크다운 파일을 생성합니다.

## 설치

`skills/prd-creator/SKILL.md` 파일을 Claude Code 스킬 디렉토리에 복사합니다.

```bash
# macOS / Linux
cp skills/prd-creator/SKILL.md ~/.claude/skills/prd-creator/SKILL.md

# Windows
copy skills\prd-creator\SKILL.md %USERPROFILE%\.claude\skills\prd-creator\SKILL.md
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

총 7개 섹션으로 구성됩니다.

1. **개요** — 제품명, 한 줄 설명, 버전
2. **목적 및 배경** — 해결하려는 문제, 시장 기회
3. **타겟 사용자** — 주요 사용자 그룹, 페르소나
4. **기능 요구사항** — 핵심 기능 목록
5. **비기능 요구사항** — 성능, 보안, 확장성
6. **마일스톤** — 일정 및 단계별 목표
7. **성공 지표** — KPI, 측정 기준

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
└── skills/
    └── prd-creator/
        └── SKILL.md
```
