# 더블 액션 (Double Action) 계획 문서 모음

2026-11-28 기준

| 파일 | 내용 | 쓰는 곳 |
| --- | --- | --- |
| `Godot 2인 협동게임 개발 계획.md` | 매칭, 네트워크 구조, NAT, 끊김 처리, 픽셀 에셋 도구, 진행 순서 | 사람이 읽는 개발 계획 |
| `images/network-structure.png` | 리슨 서버 구조 다이어그램 | 위 문서에 포함 |
| `design/game-brief.md` | 한 장짜리 게임 브리프 | claude-code-game-studios |
| `design/gdd/game-concept.md` | 콘셉트 문서 (무기·특성 초안, 열린 질문) | claude-code-game-studios |
| `design/gdd/systems-index.md` | 시스템 목록과 설계 순서 | claude-code-game-studios |

## 데스크탑에서 시작하기

1. `git clone https://github.com/donchitos/claude-code-game-studios`
2. 이 zip의 `design/` 폴더를 클론한 레포 루트에 그대로 복사한다 (기존 `design/` 폴더와 합쳐짐).
3. 레포 폴더에서 `claude` 실행 → `/start` (이미 기획이 있는 경로 선택, rigor는 `standard`)
4. `/setup-engine godot`
5. `/prototype` 로 한 화면 2인 역할 분담부터 검증 (브리프의 Build order 1~3)
6. 재미가 확인되면 `/design-system` 으로 특성 → 무기 → 스테이지 클리어 순서로 설계
