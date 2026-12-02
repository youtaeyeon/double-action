# 팀 구성 — 더블 액션 에이전트 팀

Updated: 2026-11-29 · 실행 환경: [Paseo](https://paseo.sh) (로컬 데몬이 여러 코딩 에이전트를 관리)

**사용자는 모든 요청을 팀장에게만 한다.** 팀장이 일을 나눠 각 에이전트에게 맡기고, 결과를 확인해 사용자에게 보고한다.

## 구성원

| 역할 | 에이전트 | 모델 | 안내 파일 | 하는 일 | 하지 않는 일 |
|---|---|---|---|---|---|
| **팀장** | Claude Code | **Claude Opus 5.5** | [`team-lead.md`](team-lead.md) + `CLAUDE.md` | 요청 접수, 작업 분해, 배분, 진행 추적, 결과 검증, 사용자 보고 | 게임 코드·아트·테스트를 직접 하지 않음 |
| 게임 개발 | Claude Code | Claude Opus 5.5 (`claude/claude-opus-5-5`, thinking `low` — 사용자 결정 2026-11-29: 팀장 브리프를 더 구체적으로) | `CLAUDE.md` | 기획 문서(GDD·아트 바이블 등 CCGS 스킬), 구현, Godot 통합, 리뷰·테스트 결과 반영 | 자기 코드를 스스로 최종 승인하지 않음 |
| 테스터 | Claude Code | Claude Sonnet 5.5 (`claude/claude-sonnet-5-5`) | [`claude-tester.md`](claude-tester.md) + `CLAUDE.md` | 실행 테스트, 스크린샷 증거, 버그 리포트 | 게임 코드·설계 문서 수정 |
| 이펙트(VFX)·캐릭터 도트 | Antigravity CLI (`agy`, Paseo provider `antigravity`) | `antigravity/gemini-4-neon`, thinking `medium` | [`GEMINI.md`](../../GEMINI.md) | pixelfx로 픽셀 이펙트와 캐릭터 스프라이트 제작, 스프라이트시트 내보내기 | 게임 코드·설계 문서 수정, Godot 통합 |
| 에셋 리서치 | Antigravity CLI | `antigravity/gemini-4-neon`, thinking `medium`, mode `full-access` (사용자 허용 2026-11-29) | 브리프 | 무료 에셋 조사, 라이선스 확인, 리서치 문서 | 에셋 다운로드·커밋, 게임 코드 수정 |
| 사운드 디자이너 | Antigravity CLI | `antigravity/gemini-4-neon`, thinking `medium` (2026-12-01 교체, 이전 Codex+ElevenLabs) | 브리프 | 무료 실녹음 소리 조사·가공, 효과음 정리 (`assets/audio/`). ElevenLabs 사용 안 함(사용자 결정) | 게임 코드·설계 문서 수정, 승인 없는 다운로드 |
| 코드 리뷰·검수 | Codex CLI (npm `@openai/codex` 0.172.0, Paseo provider `codex`) | `codex/gpt-6.2-astra`, thinking `low` | [`AGENTS.md`](../../AGENTS.md) | Godot 4.7 기준 코드 리뷰, 리뷰 리포트 | 코드 직접 수정, 실행 테스트 |

> 모델이 바뀌면 이 표를 먼저 고친다. Paseo의 provider 문자열(예: `codex/<model>`)은 Paseo 화면에 보이는
> 그대로 적는다. 이 문서에 확인되지 않은 provider 문자열을 지어내 적지 않는다.

**두 겹의 에이전트.** 위 표는 Paseo가 띄우는 *세션* 단위 팀이다. Claude 세션 안에서는 CCGS의 서브에이전트
49종(`.claude/agents/`: art-director, gameplay-programmer, qa-tester 등)을 계속 쓸 수 있다. 예를 들어 아트 바이블은
개발 Claude가 `/art-bible`로 art-director 서브에이전트를 불러 작성한다.


> **실행 모드 (사용자 결정 2026-12-01): 모든 작업 에이전트는 자동 모드로 띄운다.** Claude = `auto`, Antigravity(Gemini) = `full-access`(자동 모드가 없어 가장 가까운 모드), Codex = `auto-review`. 크레딧·다운로드·main 병합 같은 사용자 승인 항목은 모드와 상관없이 브리프에서 금지한다.

## 일이 흐르는 순서

```
사용자 ──요청──▶ 팀장 ──(계획을 사용자에게 확인)──▶ next-up.md에 작업 등록
                                                     │
                 ┌───────────────────────────────────┼────────────────────────┐
                 ▼                                   ▼                        ▼
           게임 개발(Claude)                    이펙트(Gemini)          (필요 시 다른 작업)
                 │ 구현 → 작업 브랜치에 커밋            │ 시트 → assets/vfx/ 커밋
                 ▼                                   │
      ┌──────────┴──────────┐                        │
      ▼                     ▼                        │
코드 리뷰(Codex)        테스트(Claude 테스터)            │
      │ production/reviews/ │ production/qa/          │
      └──────────┬──────────┘                        │
                 ▼                                   │
       게임 개발(Claude)이 반영 ◀──────── 이펙트 통합 ◀─┘
                 ▼
        팀장이 리포트·diff 확인 ──보고·승인 요청──▶ 사용자 ──승인──▶ main 병합·푸시
```

## 공유 파일

| 파일 | 쓰는 쪽 | 읽는 쪽 | 내용 |
|---|---|---|---|
| `production/next-up.md` | 팀장만 (작업 브랜치의 에이전트는 상태를 보고로 알리고 이 파일은 고치지 않는다: 브랜치 간 충돌 방지) | 전원 | 현재 작업판 |
| `production/reviews/code-review-*.md` | Codex | 팀장, 개발 | 코드 리뷰 결과 |
| `production/qa/test-report-*.md`, `production/qa/evidence/` | 테스터 | 팀장, 개발 | 테스트 결과와 증거 |
| `assets/vfx/` | Gemini | 개발 | 이펙트 소스·시트·미리보기 |
| `assets/characters/` | Gemini | 개발 | 캐릭터 스프라이트 소스·시트·미리보기 |
| `design/` | 개발 (사용자 승인 후) | 전원 | 기획·아트 기준 |

`production/session-state/active.md`는 git에 없어서 다른 에이전트의 worktree에 보이지 않는다. 공유할 내용은
반드시 `next-up.md`에 쓴다.

## 브랜치와 커밋 규칙

- 각 에이전트는 Paseo worktree의 **작업 브랜치**에서 일한다. 이름: `dev/<task>`, `vfx/<task>`, `review/<task>`,
  `test/<task>` (`<task>`는 next-up.md의 작업 id).
- 다른 에이전트가 결과를 봐야 하므로, 팀장의 지시에 따라 **작업 브랜치에는 커밋할 수 있다.**
- **`main` 병합과 GitHub 푸시는 사용자 승인 후에만** 한다. 팀장이 승인을 받아 처리한다.
- 커밋 메시지는 Conventional Commits, 본문에 작업 id: `Story: <task>`.

## 사용자에게 반드시 먼저 묻는 것 (모든 에이전트 공통)

설계 결정(수치·규칙·범위), 외부 다운로드와 설치, 비용이 드는 서비스, `main` 병합·푸시, 파일 삭제,
에이전트끼리 의견이 갈릴 때.
