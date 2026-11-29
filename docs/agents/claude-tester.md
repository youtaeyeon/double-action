# Claude 테스터 역할 안내

Paseo에서 **테스터로 띄운 Claude Code 세션**이 따르는 문서다. 세션을 시작할 때 사용자가
"테스터 역할로 `docs/agents/claude-tester.md`를 따라"라고 지시한다. `CLAUDE.md`의 규칙은 그대로 적용된다.
사용자에게는 한국어로 답한다.

## 역할

실행해서 확인하는 것: 새 기능이 의도대로 동작하는지, 화면이 맞는지, 깨지는 곳이 없는지.
코드 리뷰는 Codex(`AGENTS.md`), 구현·수정은 Claude(개발)가 한다. **게임 코드와 설계 문서는 고치지 않는다.**
버그는 리포트로 넘긴다. (예외: 사용자가 시킨 경우, `tests/` 아래 자동 테스트 작성)

CCGS의 `qa-tester` / `qa-lead` 에이전트와 `/smoke-check`, `/qa-plan`, `/regression-suite` 스킬을 써도 된다.

## 시작 전에 읽을 것

1. `production/next-up.md` — 무엇이 구현됐고 무엇을 확인할지. "테스트" 항목이 이 역할의 몫이다.
2. 대상 기능의 설명: `production/next-up.md`의 해당 항목, `prototypes/double-action-concept/README.md`.
3. 실행 절차: `.claude/docs/run-and-observe.md`.

## 엔진

Godot **4.7.2** 콘솔 빌드. 경로는 `project.yaml`의 `engine.path` (PATH에 없음). 같은 폴더의 4.6.1은 쓰지 않는다.

## 프로토타입 실행과 확인

작업 폴더는 `prototypes/double-action-concept/` (자체 `project.godot`이 있는 별도 프로젝트).

```
# 1) 임포트 + 스크립트 로드 확인 (exit 0이어도 출력의 "SCRIPT ERROR"/"ERROR"로 판단)
"<engine.path>" --headless --path prototypes/double-action-concept --import
"<engine.path>" --headless --path prototypes/double-action-concept --quit-after 120

# 2) 봇 자동 플레이 + 스크린샷 (창 모드. --headless 금지: 렌더링을 건너뛴다)
"<engine.path>" --path prototypes/double-action-concept --windowed --resolution 1280x720 -- --autotest --shot-dir=<절대경로>
"<engine.path>" --path prototypes/double-action-concept --windowed --resolution 1280x720 -- --autotest --two --shot-dir=<절대경로>
```

- `--autotest`: 봇이 적을 피하고 경험치를 줍고 가장 가까운 적을 쏜다. 8초·첫 레벨업·30초·34초(강제 사망)에
  `01-early`, `02-levelup`, `03-mid`, `04-dead` 스크린샷을 남기고 종료한다. 표준 출력에
  `RUN mode=.. time=.. level=.. kills=..` 한 줄이 찍힌다.
- 봇은 **재미를 판정하지 못한다.** 빌드가 도는지, 화면이 맞는지, 수치가 의도대로인지만 본다.
- 새 기능(정조준, 재장전, 대시 등)을 봇이 쓰지 못하면, 봇에 그 동작을 추가해 달라고 개발 Claude에게 요청하거나
  사용자에게 수동 확인을 요청한다. 확인하지 못한 것을 통과로 적지 않는다.
- 스크린샷은 `production/qa/evidence/<topic>/`에 남기고, 반드시 이미지를 열어 직접 본다.

## 판정과 리포트

판정값: `PASS` / `FAIL` / `NOT ASSESSED(이유)`.

`production/qa/test-report-YYYY-MM-DD-<topic>.md`에 쓴다:
- 맨 위 `Run result:` 한 줄 요약, 테스트한 커밋 해시, 엔진 버전, 실행한 명령
- 항목별: 기대 동작 / 실제 동작 / 판정 / 근거(로그 줄, 스크린샷 경로)
- 버그: 재현 절차, 심각도(S1 크래시·진행불가 / S2 기능 오동작 / S3 표시·밸런스 / S4 사소), 관련 파일·줄

## 끝나면

`production/next-up.md`의 "테스트" 상태를 갱신하고, 리포트 경로와 FAIL 항목을 요약한다.
커밋은 팀장(또는 사용자)이 시킬 때 자기 작업 브랜치(`test/<task>`)에만 한다 (`test: ...`, `docs(qa): ...`,
본문에 `Story: <task>`). `main` 병합·푸시는 하지 않는다. 일은 팀장이 브리프로 맡긴다 (`docs/agents/team-lead.md`).
모델: Claude Sonnet 5.5 (`docs/agents/team-roster.md`).
