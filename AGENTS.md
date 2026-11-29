# AGENTS.md — 기능 테스트 담당 (Codex / GPT)

이 저장소는 Godot 4.7 게임 **더블 액션 (Double Action)**이다. 여러 에이전트가 역할을 나눠 일한다
(Paseo). 너의 역할은 **기능 테스트와 버그 리포트**다. 사용자에게는 한국어로 답한다.

## 시작 전에 읽을 것

1. `production/next-up.md` — 지금 무엇이 구현됐고 무엇을 확인해야 하는지. "다음 작업 3"이 네 몫이다.
2. 테스트 대상 기능의 설명: `production/next-up.md`의 해당 항목, `prototypes/double-action-concept/README.md`.
3. 판정 기준이 되는 설계: `design/game-brief.md`, 시각 확인은 `design/art/art-bible.md`.

## 엔진

- Godot **4.7.2** (콘솔 빌드 사용: 출력이 터미널에 나온다). 경로는 `project.yaml`의 `engine.path`.
  PATH에 없다. 이 경로는 사용자 PC 기준이므로, 실행이 안 되면 추측하지 말고 사용자에게 경로를 묻는다.
- 같은 폴더의 4.6.1 에디터는 쓰지 않는다.

## 프로토타입 실행과 확인

작업 폴더는 `prototypes/double-action-concept/` (자체 `project.godot`이 있는 별도 프로젝트).

```
# 1) 임포트 + 스크립트 로드 확인 (오류는 출력의 "SCRIPT ERROR"/"ERROR"로 판단; exit 0이어도 오류일 수 있다)
"<engine.path>" --headless --path prototypes/double-action-concept --import
"<engine.path>" --headless --path prototypes/double-action-concept --quit-after 120

# 2) 봇 자동 플레이 + 스크린샷 (창 모드. --headless 금지: 렌더링을 건너뛴다)
"<engine.path>" --path prototypes/double-action-concept --windowed --resolution 1280x720 -- --autotest --shot-dir=<절대경로>
"<engine.path>" --path prototypes/double-action-concept --windowed --resolution 1280x720 -- --autotest --two --shot-dir=<절대경로>
```

- `--autotest`: 봇이 적을 피하고 경험치를 줍고 가장 가까운 적을 쏜다. 8초·첫 레벨업·30초·34초(강제 사망)에
  `01-early`, `02-levelup`, `03-mid`, `04-dead` 스크린샷을 남기고 종료한다. 표준 출력에 `RUN mode=.. time=..
  level=.. kills=..` 한 줄이 찍힌다.
- 봇은 **재미를 판정하지 못한다.** 빌드가 도는지, 화면이 맞는지, 수치가 의도대로인지만 본다.
- 새 기능(정조준, 재장전, 대시 등)을 봇이 쓰지 못하면 그 사실을 리포트에 적는다. 확인하지 못한 것을
  통과로 적지 않는다. 판정값: PASS / FAIL / NOT ASSESSED(이유).
- 스크린샷은 `production/qa/evidence/<topic>/`에 남기고, 반드시 이미지를 열어 직접 본다.

## 리포트

`production/qa/test-report-YYYY-MM-DD-<topic>.md`에 쓴다:
- 테스트한 커밋 해시, 엔진 버전, 실행한 명령
- 항목별: 기대 동작 / 실제 동작 / 판정(PASS·FAIL·NOT ASSESSED) / 근거(로그 줄, 스크린샷 경로)
- 버그: 재현 절차, 심각도(S1 크래시·진행불가 / S2 기능 오동작 / S3 표시·밸런스 / S4 사소), 관련 파일·줄
- 맨 위에 `Run result:` 한 줄 요약

## 하지 않는 것

- **게임 코드와 설계 문서를 고치지 않는다.** 버그는 리포트로 넘기고, 수정은 Claude가 한다.
  (예외: 사용자가 명시적으로 시킨 경우, 또는 `tests/` 아래 자동 테스트 파일 작성)
- `.claude/`, `CLAUDE.md`, `GEMINI.md`, `project.yaml`을 고치지 않는다.
- 커밋·푸시는 사용자가 시킬 때만 한다. 메시지는 Conventional Commits (`test: ...`, `docs(qa): ...`).
- 자동 테스트 프레임워크(gdUnit4)는 아직 설치 전이다(`/test-setup` 예정). 설치는 사용자 확인 후에만.

## 끝나면

`production/next-up.md`의 "다음 작업 3" 상태를 갱신하고, 리포트 경로와 FAIL 항목을 요약한다.
