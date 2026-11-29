# Game Concept: 더블 액션 (Double Action) *(guessed)*

*Created: 2026-11-28*
*Status: Draft*

> 원문과 한 장짜리 요약은 `design/game-brief.md`에 있다. 이 문서는 그 브리프를 `standard` 이상에서 쓰는 콘셉트 문서 형식으로 펼친 것이다.
> 표시 규칙(브리프와 동일): 표시 없음 = 사용자가 말한 것 · *(inferred (strong))* = 사용자 말에서 강하게 추론 · *(guessed)* = 제안, 확정 아님.

---

## Elevator Pitch

> 서부 배경의 탑다운 서바이벌 로그라이크다. 끝없이 몰려오는 적에게서 살아남는 것이 목표다. 2인이면 한 총잡이를 이동 담당과 조준 담당이 나눠 조종하고, 레벨업마다 둘 다 특성을 골라 솔로보다 2배 빨리 강해진다.

---

## Core Identity

| Aspect | Detail |
| ---- | ---- |
| **Genre** | 탑다운 서바이벌 로그라이크 (서바이버라이크 + 트윈스틱 슈터) |
| **Platform** | PC *(guessed)* |
| **Target Audience** | 친구와 둘이 하는 협동 게임을 찾는 PC 플레이어 *(guessed)* |
| **Player Count** | 1인 또는 2인 협동 (온라인, 한 명이 호스트) |
| **Session Length** | 한 판 15~20분 *(guessed)* |
| **Monetization** | 미정 |
| **Estimated Scope** | Medium (3~9개월) *(guessed)* |
| **Comparable Titles** | 세피리아 (도트 그래픽 톤). 장르 비교작인 뱀파이어 서바이버, Brotato *(guessed)*. 판매 수치는 조사하지 않음 |

---

## Core Fantasy

황야의 총잡이가 되어 사방에서 몰려오는 무법자 떼를 혼자, 또는 둘이 한 몸이 되어 버텨낸다. 처음엔 리볼버 한 자루로 도망 다니다가, 고른 특성이 쌓이면 몇 분 전 나를 쫓던 무리를 총알 비로 쓸어버린다. 2인이면 "왼쪽으로 빠져!", "뒤에 하나 있어!"를 외치며 손발을 맞춰 살아남는 것 자체가 판타지다. *(inferred (strong))*

---

## Unique Hook

**서바이버라이크인데, 2인이면 한 캐릭터를 이동과 조준으로 나눠 조종하고, 레벨업마다 둘 다 특성을 골라 2배로 성장한다.**

- 같은 장르의 협동은 보통 각자 캐릭터를 하나씩 맡는다. 이 게임은 한 몸을 나눠 쓰기 때문에 소통 자체가 플레이가 된다.
- 2배 성장은 "둘이 하면 더 세진다"는 보상을 매 레벨업마다 보여준다. 협동할 이유가 시스템에 들어 있다.

---

## Player Experience Analysis (MDA Framework)

### Target Aesthetics (What the player FEELS)

| Aesthetic | Priority | How We Deliver It |
| ---- | ---- | ---- |
| **Fellowship** | 1 | 한 캐릭터를 둘이 나눠 조종, 레벨업 때 둘 다 선택 |
| **Challenge** | 2 | 시간이 갈수록 늘고 바뀌는 적 무리, 포위 압박 |
| **Expression** | 3 | 3택1 특성으로 매판 다른 빌드 |
| **Sensation** | 4 | 도트 총구 화염, 흙먼지, 강해질수록 화려해지는 탄막 *(guessed)* |
| **Fantasy** | 5 | 서부 총잡이 정체성 |
| **Discovery** | 6 | 특성 조합의 시너지 발견 *(guessed)* |
| **Narrative** | N/A | 스토리 없음 *(guessed)* |
| **Submission** | N/A | |

### Key Dynamics (Emergent player behaviors)
- 2인이 끊임없이 말로 방향과 위협을 주고받는다.
- 레벨업 때 둘이 서로의 선택을 보며 빌드 방향을 맞추거나 일부러 갈라 본다. *(guessed)*
- 이동 담당은 조준 담당이 쏘기 좋은 위치를 만들고, 조준 담당은 이동 담당의 퇴로를 연다.

### Core Mechanics (Systems we build)
1. 끝없는 탑다운 맵 위 이동 (적 무리와의 거리 싸움)
2. 조준 사격 (1인은 겸업, 2인은 분담)
3. 시간에 따라 커지는 적 스폰
4. 경험치 → 레벨업 → 특성 3택1 (2인은 각자 1개)
5. 무기 (종류와 강화는 추후 설계)

---

## Player Motivation Profile

### Primary Psychological Needs Served

| Need | How This Game Satisfies It | Strength |
| ---- | ---- | ---- |
| **Autonomy** | 매 레벨업 3택1로 빌드를 직접 만든다 | Core |
| **Competence** | 이동·조준 실력과 빌드 판단이 생존 시간으로 보인다 | Core |
| **Relatedness** | 한 몸을 나눠 쓰는 2인 협동 | Core |

### Player Type Appeal (Bartle Taxonomy)
- [x] **Socializers**: 2인 역할 분담과 소통
- [x] **Achievers**: 생존 시간과 레벨 기록 *(guessed)*
- [x] **Explorers**: 특성 시너지 찾기 *(guessed)*
- [ ] **Killers/Competitors**

### Flow State Design
- **Onboarding curve**: 첫 1분은 적이 적게 나와 이동과 사격만 익힌다. 첫 레벨업에서 특성 선택을 배운다. *(guessed)*
- **Difficulty scaling**: 시간에 따라 적 수와 종류가 늘어난다. 2인은 성장이 2배이므로 적 수에 2인 보정을 둔다. *(guessed)*
- **Feedback clarity**: 고른 특성이 숫자가 아니라 화면에 보이게 (총알 수, 범위, 화염) 바뀐다. *(guessed)*
- **Recovery from failure**: 죽으면 바로 새 판. 결과 화면에서 생존 시간과 고른 특성을 보여준다. *(guessed)*

---

## Core Loop

### Moment-to-Moment (30 seconds)
적과 거리를 벌리며 움직이고, 가장 위험한 적을 조준해 쏜다. 2인은 이 두 동작을 나눠 맡는다.

### Short-Term (5-15 minutes)
경험치를 모아 레벨업할 때마다 특성을 골라 빌드를 키우고, 새 종류의 적이 나올 때마다 빌드로 대응한다.

### Session-Level (30-120 minutes)
한 판 15~20분, 여러 판을 이어 하며 다른 빌드를 시도한다. *(guessed)* 스테이지 클리어 조건이 정해지면 "클리어"가 자연스러운 끝이 된다.

### Long-Term Progression
미정. 런 사이 영구 성장이나 해금은 첫 빌드 범위 밖이다. *(guessed)*

### Retention Hooks
- **Curiosity**: 아직 못 본 특성 조합 *(guessed)*
- **Social**: 친구와 다시 한 판
- **Mastery**: 더 오래 살아남기, 역할 분담 호흡

---

## Game Pillars

### Pillar 1: 둘이 한 몸
2인 플레이의 핵심은 한 캐릭터를 나눠 조종하는 것이며, 협동 기능은 이 분담을 살리는 쪽으로 만든다.

*Design test*: 2인용 기능을 고를 때, 각자 따로 노는 기능보다 이동 담당과 조준 담당이 서로를 필요로 하게 만드는 쪽을 택한다.

### Pillar 2: 두 배로 성장하는 쾌감
2인 성장 속도는 솔로의 2배이며, 그 차이는 화면에서 느껴져야 한다.

*Design test*: 2인 밸런스를 맞출 때 성장 속도를 깎기보다 적의 수나 세기를 올린다. *(guessed)*

### Pillar 3: 고르는 맛
레벨업 선택지는 매번 의미 있는 갈림길이어야 한다.

*Design test*: 특성을 추가할 때, 단순 수치 증가보다 플레이 방식을 바꾸는 효과를 우선한다. *(guessed)*

### Anti-Pillars (What This Game Is NOT)
- **NOT 스토리 게임**: 서부는 분위기와 정체성이지 서사가 아니다. *(guessed)*
- **NOT 각자 캐릭터 협동**: 2인이 각자 캐릭터를 따로 조종하는 모드는 핵심 훅을 흐린다. 2인은 한 캐릭터를 나눠 조종한다 (확정).
- **NOT 3인 이상**: 이동과 조준 두 역할에 맞춘 2인 게임이다. *(guessed)*

---

## Inspiration and References

| Reference | What We Take From It | What We Do Differently | Why It Matters |
| ---- | ---- | ---- | ---- |
| [세피리아](https://store.steampowered.com/app/2436940) (TEAM HORAY) | 도트 그래픽 톤, 탑다운 액션 로그라이트의 손맛 | 던전이 아닌 끝없는 서부 들판, 몰려오는 적에게서 생존 | 사용자가 지정한 레퍼런스 |
| 뱀파이어 서바이버 *(guessed)* | 몰려오는 무리, 레벨업 선택 성장 | 자동 공격이 아닌 직접 조준 사격 | 장르의 기본 루프 |
| 트윈스틱 슈터 장르 *(guessed)* | 이동과 조준의 분리 | 그 분리를 두 사람에게 나눠 줌 | 핵심 훅의 출발점 |

**Non-game inspirations**: 마카로니 웨스턴의 석양과 결투 분위기 *(guessed)*

---

## Target Player Profile

| Attribute | Detail |
| ---- | ---- |
| **Age range** | 미정 |
| **Gaming experience** | Mid-core *(guessed)* |
| **Time availability** | 저녁에 친구와 30분~1시간 *(guessed)* |
| **Platform preference** | PC |
| **Current games they play** | 세피리아 같은 도트 로그라이크 *(guessed)* |
| **What they're looking for** | 둘이 말하며 같이 하는 짧고 강렬한 협동 *(guessed)* |
| **What would turn them away** | 접속이 어렵거나 지연이 심한 협동 *(guessed)* |

---

## Technical Considerations

| Consideration | Assessment |
| ---- | ---- |
| **Recommended Engine** | Godot 4 (GDScript). 내장 High-level Multiplayer API로 2인 온라인에 충분 |
| **Key Technical Challenges** | 한 캐릭터를 두 사람이 조종하는 온라인 동기화, 수백 마리 적의 성능 |
| **Art Style** | Pixel (도트) |
| **Art Pipeline Complexity** | Medium (custom 2D). 이펙트는 pixelfx, 캐릭터는 SpriteKiln으로 생성 후 다듬기 |
| **Audio Needs** | Moderate *(guessed)* |
| **Networking** | P2P 호스트-클라이언트 (한 명이 호스트). Steam이면 GodotSteam, 아니면 noray로 NAT 해결 |
| **Content Volume** | 미정 (무기, 특성 수는 추후 설계) |
| **Procedural Systems** | 끝없는 맵: 청크 단위 지형 생성 또는 반복 *(guessed)* |

### 2인 온라인 구조 (리슨 서버)
- 호스트가 서버 역할을 겸하고, 게스트가 접속한다. 매칭은 방 코드 → 친구 초대 순서로 붙인다.
- **한 캐릭터를 둘이 조종하므로 권한을 노드 단위로 나눈다.** *(guessed)*
  - 몸통(이동, 위치): 이동 담당 플레이어의 권한. 이동 담당이 지연 없이 움직인다.
  - 총(조준 각도, 사격 입력): 조준 담당 플레이어의 권한. 조준 담당이 지연 없이 겨눈다.
  - 탄환 명중, 적, 경험치, 레벨업 결과, 난수: 호스트의 권한.
- 호스트가 나가면 런이 끝난다. 호스트 마이그레이션은 만들지 않는다.
- 첫 빌드는 한 화면 2인(로컬 입력 두 개)으로 분담의 재미를 먼저 확인하고, 그다음 온라인을 붙인다.

---

## Risks and Open Questions

### Design Risks
- 2인 분담이 협력의 재미보다 답답함으로 느껴질 수 있다. 특히 조준 담당이 원하는 위치로 못 가는 답답함. *(guessed)*
- 2배 성장이 난이도를 무너뜨려 2인이 지나치게 쉬워질 수 있다. *(guessed)*
- 끝없는 맵에서 스테이지 클리어가 없으면 한 판의 끝이 흐려질 수 있다.

### Technical Risks
- 한 캐릭터의 이동과 조준이 서로 다른 기기에서 와서, 지연이 있으면 사격 방향이 어긋나 보일 수 있다.
- 적 수백 마리와 탄환의 동기화 비용. 적은 호스트만 계산하고 위치만 보내는 방식이 필요할 수 있다. *(guessed)*

### Market Risks
- 서바이버라이크 장르 경쟁이 치열하다 (not researched).

### Scope Risks
- 무기와 특성 종류가 늘수록 밸런스와 도트 작업량이 커진다.

### Open Questions
- **스테이지 클리어를 어떻게 할 것인가?** 후보: (A) 정해진 시간 생존 후 보스 처치, (B) 끝없는 생존과 기록 경쟁, (C) 맵 위 목표 지점(마을, 역 등)에 도착하면 클리어 *(guessed: 후보)*. 프로토타입으로 A와 B를 비교해 정한다.
- **2인 레벨업 선택지를 어떻게 나눌 것인가?** 둘이 같은 풀에서 각자 3개를 받는지, 역할별 풀(이동 담당은 이동·방어 특성, 조준 담당은 사격·무기 특성)을 받는지 *(guessed: 후보)*.
- **2인 난이도 보정은?** 적 수를 몇 배로 늘릴지. 플레이테스트로 정한다.
- **사격 방식은?** 클릭할 때마다 쏘는지, 누르고 있으면 연사하는지, 조준만 하면 자동 사격인지.
- **이동 담당에게도 버튼이 필요한가?** 예: 구르기, 엄폐. 이동만 하면 지루할 수 있다. *(guessed)*
- **런 사이 영구 성장이 있는가?**

---

## Weapons and Traits (초안, 추후 `/design-system`으로 확정)

> 사용자가 "앞으로 무기, 특성 등은 좀 더 디벨롭해야 한다"고 했으므로 아래는 모두 출발점용 후보다. *(guessed)*

### 무기 후보
| 무기 | 특징 |
| ---- | ---- |
| 리볼버 (기본) | 6발, 재장전 있음, 균형형 |
| 산탄총 | 근거리 부채꼴, 넉백 |
| 레버액션 라이플 | 관통, 느린 연사 |
| 개틀링 | 빠른 연사, 이동 속도 감소 |
| 다이너마이트 | 던지는 범위 폭발 |

### 특성 후보
| 분류 | 예시 |
| ---- | ---- |
| 사격 | 탄환 +1, 연사 속도, 관통, 튕기는 총알, 치명타 |
| 이동 | 이동 속도, 구르기 추가, 이동 중 피해 감소 |
| 생존 | 최대 체력, 처치 시 회복, 일정 시간 무적 방패 |
| 수집 | 경험치 흡수 범위, 경험치 획득량 |
| 2인 전용 | 둘이 같은 분류를 고르면 추가 효과 (공명) |

---

## MVP Definition

**Core hypothesis**: 둘이 한 캐릭터의 이동과 조준을 나눠 맡고 레벨업마다 각자 특성을 고르는 것이, 혼자 하는 서바이버라이크보다 더 재미있다.

**Required for MVP**:
1. 끝없는 맵, 이동, 조준 사격, 적 스폰, 체력과 게임오버
2. 경험치, 레벨업, 특성 3택1 (특성 8~10개) *(guessed: 개수)*
3. 한 화면 2인 역할 분담과 각자 선택

**Explicitly NOT in MVP**:
- 온라인 2인 (MVP 검증 후)
- 스테이지 클리어, 보스
- 무기 여러 종, 영구 성장

### Scope Tiers

| Tier | Content | Features | Timeline |
| ---- | ---- | ---- | ---- |
| **MVP** | 무기 1, 특성 8~10, 적 2~3종 | 한 화면 2인까지의 핵심 루프 | 미정 |
| **Vertical Slice** | 무기 3, 특성 20, 적 5종, 보스 1 | 온라인 2인, 스테이지 클리어 1종 | 미정 |
| **Alpha** | 전체 무기·특성 초안 | 모든 기능 거칠게 | 미정 |
| **Full Vision** | 콘텐츠 완성 | 폴리시, 밸런스 | 미정 |

---

## Next Steps

- [ ] `/setup-engine godot` 으로 엔진 설정
- [ ] `/prototype` 로 한 화면 2인 역할 분담 검증 (Build order 1~3)
- [ ] 결과가 PROCEED이면 `/map-systems` 로 시스템 분해 확인 (`design/gdd/systems-index.md` 초안 있음)
- [ ] `/design-system` 으로 무기, 특성, 스테이지 클리어를 하나씩 설계
- [ ] 온라인 2인은 `network-programmer`와 함께 설계
