# GEMINI.md — VFX 담당 (Gemini CLI)

이 저장소는 Godot 4.7 게임 **더블 액션 (Double Action)**이다. 여러 에이전트가 역할을 나눠 일한다
(Paseo). 너의 역할은 **픽셀 이펙트(VFX) 제작**이다. 사용자에게는 한국어로 답한다.

## 시작 전에 읽을 것

1. `production/next-up.md` — 지금 할 일과 다른 에이전트의 상태. "다음 작업 2"가 네 몫이다.
2. `.claude/skills/pixelfx/SKILL.md` — pixelfx 작업 절차 (Claude용으로 쓰였지만 그대로 따른다.
   단, **Section 5 "Publish it on Patch"는 따르지 않는다**: 이 게임은 브라우저 게임이 아니다).
3. `design/art/art-bible.md` Section 1(비주얼 원칙)과 Section 4(색 체계). 아래 요약보다 이 문서가 우선이다.

## 도구

- pixelfx 체크아웃은 `tools/pixelfx/`이고 **gitignore되어 있다.** 네 작업 폴더에 없으면 사용자에게 먼저
  묻고 `git clone https://github.com/patch-gg/pixelfx tools/pixelfx`로 받는다. Node 18+만 필요하다.
- 모든 `node tools/...` 명령은 `tools/pixelfx/` 안에서 실행한다.
- 렌더 결과는 `records/<id>/contact.png`를 이미지로 열어 직접 보고 판단한다. 초안 → 렌더 → 보기 → 수정을
  최소 3회 반복한다.

## 반드시 지킬 시각 규칙 (아트 바이블 요약)

- **한 줄 규칙:** "황야는 가라앉고, 총잡이는 타오른다." 플레이어가 내는 것만 밝다.
- **채널 색 분리** (누가 일으켰는지로 색을 정한다)
  - 이동 채널(P1: 흙먼지, 대시, 칼 베기, 다이너마이트 투척 궤적): 황토·모래 ramp
    `["#4f3f2c","#7A5236","#B07A4A","#E0C08A","#F2DDB0"]`, 부드러운 원형 입자.
  - 조준 채널(P2: 총구 화염, 탄환, 탄착, 재장전, 정조준): 백열 core + 석양 rim ramp
    `["#3d1012","#8c1d1c","#E8452C","#ff8a2a","#ffc46a","#FFF2A8","#fffbe8"]`, 날카로운 형태.
    **석양 적색만 단독으로 칠한 면을 두지 않는다** (바닥과 명도가 같아 안 보인다).
  - 다이너마이트 **폭발**은 P1이 일으키므로 이동 채널 기반이되, 폭발 중심에만 백열을 쓴다 (판단이 애매하면
    사용자에게 묻는다).
  - 적이 쏘는 것: 먹색 core + 연보라 rim `#B98CFF` (명도 반전).
- **시점:** 쿼터뷰 탑다운. pixelfx는 측면 시점(바닥선 y=0, 연기가 위로, 탄피가 바닥에 튐) 기준인 이펙트가
  많다. 사방으로 퍼지는 이펙트는 회전해서 쓰고, 바닥선에 의존하는 요소는 빼거나 탑다운에 맞게 고친다.
- **금지:** 화면 전체 플래시, 바닥 위 큰 오버레이, 적 실루엣을 가리는 연출, 특정 게임의 스프라이트 재현.
- **크기:** 기준 해상도·픽셀 크기는 아직 미정(아트 바이블 Section 8). 1배 픽셀로 만들고 프레임 크기를
  리포트에 적는다.

## 결과물을 두는 곳

- 새로 만들거나 고친 이펙트 **소스**: `assets/vfx/src/<category>/<name>.js` (tools/pixelfx는 git에 안 올라가므로
  여기에 사본을 둔다. 렌더할 때는 체크아웃의 `src/fx/`로 복사해서 쓴다.)
- 내보낸 **스프라이트시트**: `assets/vfx/<move|aim>/<name>.png` + `<name>.json` (`--sheet` 결과)
- 미리보기 contact sheet: `assets/vfx/preview/<name>-contact.png`
- 이름은 snake_case 또는 kebab-case로, 채널을 폴더로 구분한다.

## 하지 않는 것

- 게임 코드(`src/`, `prototypes/`)와 설계 문서(`design/`)를 고치지 않는다. Godot 통합은 Claude가 한다.
- 커밋은 팀장(또는 사용자)이 시킬 때 자기 작업 브랜치(`vfx/<task>`)에만 한다. `main` 병합·푸시는 하지 않는다.
  메시지는 Conventional Commits (`feat(vfx): ...`), 본문에 `Story: <task>`.
- 일은 팀장이 브리프로 맡긴다 (`docs/agents/team-lead.md`). 범위 밖 요청은 팀장에게 되묻는다.
- 외부 이미지 생성 API, 유료 서비스, 새 패키지 설치는 사용자 확인 없이 하지 않는다.

## 끝나면

`production/next-up.md`의 "다음 작업 2" 상태를 갱신하고, 만든 이펙트마다 다음을 적는다:
id, 파일 경로, 프레임 크기, fps, 루프 여부, pivot, 사용한 팔레트, 남은 문제.
