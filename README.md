# double-action

**더블 액션 (Double Action)** — 서부 배경 쿼터뷰 탑다운 서바이벌 로그라이크. Godot 4.7 / GDScript.

총잡이 한 명을 둘이 나눠 조종한다. 한 명은 달리고(이동) 한 명은 쏜다(조준·사격). 끝없이 몰려오는 적 속에서
레벨업마다 둘이 각자 특성을 골라, 혼자일 때보다 두 배 빨리 강해진다.

## 현재 상태

- Stage: Concept (콘셉트 프로토타입 플레이테스트 중)
- 지금 할 일과 담당: [`production/next-up.md`](production/next-up.md)

## 문서

| 문서 | 내용 |
|---|---|
| [`design/game-brief.md`](design/game-brief.md) | 한 장짜리 게임 브리프 |
| [`design/gdd/game-concept.md`](design/gdd/game-concept.md) | 콘셉트 문서 |
| [`design/gdd/systems-index.md`](design/gdd/systems-index.md) | 시스템 목록 |
| [`design/art/art-bible.md`](design/art/art-bible.md) | 아트 바이블 (Section 1–4) |
| [`design/plan/`](design/plan/) | 개발 계획 (네트워크, 매칭, 에셋 도구) |
| [`prototypes/double-action-concept/`](prototypes/double-action-concept/) | 콘셉트 프로토타입 (실행법은 README) |

## 에이전트 역할 (Paseo)

요청은 모두 팀장에게 한다. 전체 구성: [`docs/agents/team-roster.md`](docs/agents/team-roster.md)

| 에이전트 | 역할 | 안내 파일 |
|---|---|---|
| Claude Code (팀장, Opus 5.5) | 요청 접수·배분·검증·보고 | [`docs/agents/team-lead.md`](docs/agents/team-lead.md) |
| Claude Code (개발, Opus 5.5) | 게임 제작 | [`CLAUDE.md`](CLAUDE.md) |
| Claude Code (테스터, Sonnet 5.5) | 실행 테스트, 버그 리포트 | [`docs/agents/claude-tester.md`](docs/agents/claude-tester.md) |
| Gemini CLI | 픽셀 이펙트 (pixelfx) | [`GEMINI.md`](GEMINI.md) |
| Codex (GPT) | Godot 코드 리뷰·검수 | [`AGENTS.md`](AGENTS.md) |

## 도구

- 엔진: Godot 4.7.2 (경로는 `project.yaml`의 `engine.path`)
- 이펙트: [pixelfx](https://github.com/patch-gg/pixelfx) (MIT). `tools/pixelfx/`에 따로 받는다 (gitignore):
  `git clone https://github.com/patch-gg/pixelfx tools/pixelfx`
- 개발 프레임워크: [Claude Code Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) 1.2.0
  (원본 README: [`docs/ccgs-template-README.md`](docs/ccgs-template-README.md))
