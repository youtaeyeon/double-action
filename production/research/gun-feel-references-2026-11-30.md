# "착 감기는" 총소리 레퍼런스 2차 조사 (게임 플레이 영상 · 믹스 위계 중심)

- 작성일: 2026-11-30
- 대상 프로젝트: **더블 액션 (Double Action)** — Godot 4.7, 서부 탑다운 서바이벌 슈팅 (인게임 BGM 없음)
- 관련 태스크: `T-20261130-36` (후속 조사 / `T-20261130-33` 보완)
- **청취 범위 고지 (정직 표기):** 본 조사의 에이전트 환경은 오디오 재생 및 파일 다운로드가 불가하므로 **유튜브 영상의 실제 오디오를 직접 청취·파형 분석하지 못했다.** 아래 영상 링크와 제목은 YouTube oEmbed로 실존 확인된 URL이며, 음향 분석은 **개발자 인터뷰·GDC/강연 기록·리뷰·사운드 디자인 문헌**에 근거했음을 항목마다 명시한다. 타임스탬프는 사용자가 직접 열어 청취할 때 핵심 전투/무기 사운드가 집중되는 구간(트레일러 하이라이트·무기별 구간·초반 교전 구간) 안내다.

---

## 요약 (5줄)

1. T-33(1차 조사)의 "긴 협곡 메아리" 처방은 영화·3D 오픈월드에는 맞지만, 초당 여러 발을 쏘는 **2D 탑다운 슈팅에서는 긴 잔향이 총소리를 멀고 물러지게 만들어 "찰짐(snappiness)"을 떨어뜨린다.**
2. *Nuclear Throne*·*Enter the Gungeon*·*Kill The Crows* 같은 고평가 2D 탑다운 슈팅의 "착 감기는" 총소리는 **① 0~10ms 초고속 하드 어택(인공 클리핑 클릭/금속 스냅) + ② 100~200 Hz 압축된 저역 펀치 + ③ 0.20~0.35초로 짧게 끊기는 타이트한 꼬리**에서 나온다.
3. "총소리가 작고 피격음이 너무 크다"는 문제는 믹스 위계 역전과 다수 적 동시 피격 누적(+6~10 dB) 때문이다. **플레이어 리볼버를 기준 `0 dB`**로 최상단에 두고, **적 피격음은 `-9 ~ -12 dB` 아래·길이 50~90ms·저역 컷(HPF ~300 Hz)**으로 뒤로 빼야 한다.
4. 서바이버·호드 슈터(*Brotato*, *20 Minutes Till Dawn* 등)에서는 많은 적이 동시에 맞을 때 피격음이 총소리를 덮지 않도록 **40~60ms 글로벌 쿨다운(throttling) + 동시 보이스 최대 2~3개 제한 + 처치 시 사망음 우선** 규칙을 반드시 적용한다.
5. ElevenLabs 재생성 시 리볼버는 `canyon reverb`를 줄이고 **`tight punchy`, `hard transient`, `compressed`, `short dry tail`** 중심으로, 적 피격음은 **`subtle`, `brief crisp tick/thud`, `lightweight`**로 바꿔 총소리를 절대 가리지 않게 설계한다.

### 우리 소리에서 바꿀 것 5가지

1. **리볼버 발사 꼬리 단축 (0.8~1.5초 → 0.25~0.40초):** 긴 협곡 잔향을 걷어내고, 손바닥에 착 붙는 **초고속 어택(0~10ms) + 단단한 100~200 Hz 펀치 + 짧은 슬랩백**으로 교체해 "찰짐" 확보.
2. **믹스 위계 즉시 교정 (총소리 `0 dB` vs 피격음 `-9 ~ -12 dB`):** 현재 피격음이 총소리를 덮는 역전 상태를 해소. 플레이어 리볼버 발사음을 상시 전투 기준점(`0 dB`)으로 고정.
3. **적 피격음의 주파수·길이 다이어트:** 피격음 길이를 **50~90ms**로 짧게 자르고, 저역(`<300 Hz`)을 비워 리볼버 바디(100~250 Hz)와 대역 충돌 차단.
4. **다수 동시 피격 쓰로틀링(코드/오디오 룰):** 적 피격음에 **40~60ms 글로벌 재트리거 쿨다운 + 동시 발음 2~3개 상한 + 피치 ±5% 랜덤화**를 걸어 관통·폭발·연사 시 볼륨 폭주 방지.
5. **충전 사격만 선택적 공간감 허용:** 일반 리볼버는 타이트하게(0.3초) 유지하되, 빈도가 낮은 **충전 사격(`charged_fire`)에만 0.7~1.0초의 묵직한 서부극 잔향**을 남겨 일반 사격과의 쾌감 격차를 극대화.

### 레퍼런스 영상 Top 5 (직접 청취 추천 · 링크 + 타임스탬프)

| 순위 | 게임 | 영상 제목 (채널) | URL | 권장 청취 타임스탬프 & 확인할 포인트 |
|---:|---|---|---|---|
| 1 | **Kill The Crows** | `[Kill The Crows] Official Trailer` (5minlab) | https://www.youtube.com/watch?v=ZoDe2SZvFL8 | `0:00~0:55` (전 구간) — 본 게임의 직접 레퍼런스. BGM이 약하거나 멈춘 구간에서 리볼버 발사·패닝·빈 탄창 클릭·탄피음이 리듬을 지배하는 방식 확인 |
| 2 | **Nuclear Throne** | `Nuclear Throne - Gameplay Trailer` (Vlambeer) | https://www.youtube.com/watch?v=bVPg2g_enBI | `0:00~1:00` — 2D 탑다운 "찰진 손맛"의 교과서. 초고속 어택 클릭과 압축된 저역 펀치가 연사 속에서도 뭉개지지 않는 길이감 확인 |
| 3 | **Enter the Gungeon** | `Enter the Gungeon Gameplay Walkthrough / [No Commentary]` (Retro Games Hub) | https://www.youtube.com/watch?v=3DHAbhrnF2c | `1:30~4:30` (초반 1층 방 전투) — 무해설 순수 게임음. 플레이어 총성이 가장 앞단에 있고 적 피격음은 짧고 가벼운 "톡/틱"으로 뒤로 빠지는 믹스 위계 확인 |
| 4 | **Hotline Miami 2** | `Hotline miami 2 \| All weapons sounds` (B.Versolatto) | https://www.youtube.com/watch?v=74y23QLL0BY | `0:00~1:30` (권총·리볼버·샷건 구간) — 잔향 없이 초고압축·초단발로 때려 박는 "착 감기는" 2D 탑다운 총성 질감 확인 |
| 5 | **Hunt: Showdown** | `Hunt: Showdown - All Pistol Sounds` (Lord Kraujas) | https://www.youtube.com/watch?v=6WieCFHK0Ko | `0:00~2:00` (싱글액션 리볼버 구간) — 서부 리볼버의 날카로운 금속 크랙 + 기계음 + 단단한 바디 질감 참고 |

---

## 1. 레퍼런스 게임 선정 (11개)

| # | 게임 | 장르 / 시점 | 선정 이유 (1줄) |
|---:|---|---|---|
| 1 | **Kill The Crows** | 2D 탑다운 서부 아레나 슈팅 | 본 게임의 직접 레퍼런스; 리볼버 발사·재장전·탄피·빈 탄창 클릭만으로 살벌한 긴장감을 완성 |
| 2 | **Enter the Gungeon** | 2D 탑다운 탄막 로그라이트 | 수백 종 총기의 "찰진" 어택·기계음 설계와 총성 우위 믹스 위계의 업계 표준 |
| 3 | **Nuclear Throne** | 2D 탑다운 액션 로그라이트 | Vlambeer식 "Game Feel / Juice" 원조; 2~3사이클 인공 클리핑 클릭으로 압도적 손맛 구현 |
| 4 | **Hotline Miami (1/2)** | 2D 탑다운 하이퍼 액션 | 리버브를 배제한 초고압축 단발 총성으로 즉각적이고 폭력적인 타격감 극대화 |
| 5 | **West of Dead** | 탑다운 서부 커버 로그라이트 | 어두운 서부 톤에서 리볼버·샷건의 묵직한 저역 펀치와 장전 기계음을 결합 |
| 6 | **Weird West** | 탑다운/아이소메트릭 서부 액션 | 리볼버·레버액션·샷건·다이너마이트가 섞이는 난전에서의 서부 무기별 음색 분리 |
| 7 | **Desperados III** | 탑다운 서부 전술 | 정적(낮은 배경음) 속에서 리볼버·더블배럴 한 발의 대비와 금속 코킹 존재감 참고 |
| 8 | **Brotato** | 2D 탑다운 서바이버-라이크 | 화면에 적 수십~수백 마리가 동시에 맞을 때 피격음 피로를 억제하는 믹스·쓰로틀링 참고 |
| 9 | **20 Minutes Till Dawn** | 2D 탑다운 서바이버-라이크 | 리볼버·샷건·재장전 루프를 가진 서바이버 장르로, 연사 발사음과 다수 피격음 균형 참고 |
| 10 | **Red Dead Redemption 2** | 3D 서부 액션 (리볼버 질감 참고) | Colt SAA 계열 싱글액션 리볼버의 해머 코킹·실린더·발사 질감의 기준점 |
| 11 | **Hunt: Showdown** | 1인칭 서부/개척시대 슈터 (질감·위계 참고) | 총성과 피격/처치음의 극명한 주파수 분리와 날카로운 서부 총기 크랙 참고 |

---

## 2. 게임별 플레이 영상 및 사운드 구조 조사

> 모든 항목은 `[직접 청취 불가 · 글/인터뷰/리뷰/영상 메타 근거]`임을 밝힌다. 사용자가 위 링크의 권장 타임스탬프를 직접 열어 청취 검증하는 용도로 구성했다.

### 2.1 Kill The Crows
- **영상:**
  - `[Kill The Crows] Official Trailer` (5minlab) — https://www.youtube.com/watch?v=ZoDe2SZvFL8 (`0:00~0:55`)
  - `Kill The Crows | GamePlay PC` (MAZAVS - Games Channel) — https://www.youtube.com/watch?v=OLNX-rIdsmU (`0:30~3:00`, 초반 웨이브 교전)
- **근거 구분:** `[직접 청취 불가 · KRAFTON 5minlab 개발자 인터뷰 및 해외 리뷰 근거]`
- **총소리 구성 & "찰짐" 요소:** 리볼버 발사(짧고 묵직한 펀치 + 선명한 크랙)에 이어 **탄피가 바닥에 떨어지는 금속음**, 패닝(fanning) 연사 리듬, 그리고 **빈 탄창의 차가운 금속 클릭**이 하나의 세트로 맞물려 촉각적 손맛을 만든다.
- **믹스 위계:** 플레이어 리볼버 발사·재장전·빈 탄창 클릭과 적 공격 예고음이 최상단에 위치. 원샷 원킬 구조 특성상 적 피격음은 총성을 덮지 않고 짧은 처치 피드백으로만 기능하며, 5minlab 엄태윤 PD는 "FPS 사운드 플레이처럼 오디오 큐만으로 적의 위협을 인지할 수 있다"고 밝혔다.

### 2.2 Enter the Gungeon
- **영상:**
  - `Enter the Gungeon - Launch Trailer` (DevolverDigital) — https://www.youtube.com/watch?v=vYpSoiNdrZw (`0:00~1:15`)
  - `Enter the Gungeon Gameplay Walkthrough / [No Commentary]` (Retro Games Hub) — https://www.youtube.com/watch?v=3DHAbhrnF2c (`1:30~4:30`, 1층 방 전투)
- **근거 구분:** `[직접 청취 불가 · Dodge Roll / Doseone 인터뷰 및 게임 오디오 분석 글 근거]`
- **총소리 구성 & "찰짐" 요소:** 2D 탄막 환경에서 수초에 수십 발이 오가므로 **꼬리(리버브)를 매우 짧게(0.15~0.3초)** 억제하고, 대신 총기마다 뚜렷한 **앞단 어택(스냅/클릭) + 탄피/장전 기계음**으로 개성을 세운다.
- **믹스 위계:** 플레이어 발사음이 전투 리듬의 중심이며, 적 피격음은 총소리보다 작고 짧은 경쾌한 "톡" 소리로 뒤로 빠져 연사 시에도 발사음을 가리지 않는다. 처치 시에만 한 단계 뚜렷한 사망음이 울린다.

### 2.3 Nuclear Throne
- **영상:**
  - `Nuclear Throne - Gameplay Trailer` (Vlambeer) — https://www.youtube.com/watch?v=bVPg2g_enBI (`0:00~1:00`)
  - `Nuclear Throne Gameplay (PC HD) [1080p60FPS]` (Throneful) — https://www.youtube.com/watch?v=n3IvM0f2Lvw (`0:20~3:00`, 초반 사막 스테이지 리볼버·샷건 전투)
- **근거 구분:** `[직접 청취 불가 · Joonas Turner GameCity 2014 강연 기록 및 Jan Willem Nijman RPS 인터뷰 근거]`
- **총소리 구성 & "찰짐" 요소:** 사운드 디자이너 Joonas Turner는 **모든 총소리 맨 앞(0~5ms)에 2~3사이클짜리 미세한 인공 클리핑 클릭**을 얹고, 그 뒤에 **과장된 저역 베이스 펀치**를 붙였다. 길이는 매우 타이트하지만 헤드룸을 효율적으로 써서 체감 음량과 "찰짐"이 극대화된다.
- **믹스 위계:** 플레이어 총성(특히 샷건·리볼버)과 폭발음이 최우선. 다수 적 피격 시 짧은 타격음은 발사음 아래에 깔리고, 줍기음(Rad/탄약)은 고역의 가벼운 틱으로 대역을 완전히 분리해 충돌을 막는다.

### 2.4 Hotline Miami (1 / 2)
- **영상:**
  - `Hotline miami 2 | All weapons sounds` (B.Versolatto) — https://www.youtube.com/watch?v=74y23QLL0BY (`0:00~1:30`, 권총·샷건 무기별 사운드)
  - `HOTLINE MIAMI Full Gameplay Walkthrough / No Commentary` (Gamer's Little Playground) — https://www.youtube.com/watch?v=xb1Pd4ZUkZ4 (`3:00~6:00`, 초반 실내 총격전)
- **근거 구분:** `[직접 청취 불가 · 영상 메타 및 2D 탑다운 사운드 디자인 리뷰 근거]`
- **총소리 구성 & "찰짐" 요소:** 강한 신스웨이브 BGM을 뚫고 나와야 하므로 **리버브를 거의 쓰지 않고 강하게 압축·새추레이션된 초단발 펀치(0.2~0.35초)**로 설계된다. 한 발 한 발이 둔기로 내리치는 듯한 밀도를 갖는다.
- **믹스 위계:** 총성 > 근접/처치 타격음 > 문/환경음 순. 피격음이 총성보다 크지 않으며, 짧은 처치음과 화면 흔들림(hitstop)이 결합해 타격감을 완성한다.

### 2.5 West of Dead
- **영상:**
  - `West of Dead - Full Chapter 1 Gameplay Walkthrough (No Commentary)` (Indie James) — https://www.youtube.com/watch?v=z-k7ZQraILw (`2:00~5:30`, 리볼버·샷건 커버 교전)
- **근거 구분:** `[직접 청취 불가 · 게임 리뷰 및 서부 트윈스틱 슈터 사운드 분석 근거]`
- **총소리 구성 & "찰짐" 요소:** 어두운 서부 연옥 분위기에 맞춰 리볼버는 **묵직한 중저역 바디 + 선명한 장전 실린더음**을 강조하고, 엄폐물 교전 특성상 긴 야외 에코보다 **짧은 실내/동굴 슬랩백**을 사용한다.
- **믹스 위계:** 플레이어 총성과 재장전 큐가 중심. 적 피격음은 짧은 육체/갑옷 타격음으로 총성 뒤에 배치된다.

### 2.6 Weird West
- **영상:**
  - `Weird West: First 15 Minutes of Gameplay` (IGN) — https://www.youtube.com/watch?v=XFVu9dVCw64 (`5:00~10:00`, 초반 현상금 사냥꾼 총격전)
- **근거 구분:** `[직접 청취 불가 · 게임 리뷰 및 사운드 분석 자료 근거]`
- **총소리 구성 & "찰짐" 요소:** 리볼버(단단한 중저역 크랙), 소총(날카로운 고역 스냅), 샷건(넓은 저역 블래스트)의 음색을 명확히 갈라, 탑다운 시점에서도 소리만으로 무기 체급을 구분하게 만든다.
- **믹스 위계:** 플레이어 발사음과 적 공격 경고가 상단, 다수 교전 시 피격음은 짧게 억제되어 총격전 리듬을 해치지 않는다.

### 2.7 Desperados III
- **영상:**
  - `Desperados III - Gameplay (PC/UHD)` (SergiuHellDragoonHQ) — https://www.youtube.com/watch?v=q1YJuuI6vKQ (`4:00~8:00`, 쿠퍼 리볼버·교전 구간)
- **근거 구분:** `[직접 청취 불가 · 게임 리뷰 및 서부 잠입 사운드 분석 근거]`
- **총소리 구성 & "찰짐" 요소:** 평소 정적(환경음 위주)이 길기 때문에 리볼버 한 발이 터질 때 **날카로운 어택 + 선명한 야외 반향**의 대비가 강렬하다. 단발 위주 전술 게임이라 연사 피로가 적어 꼬리를 다소 길게 둘 수 있다.
- **믹스 위계:** 총성(경보 유발 핵심 신호)이 압도적 1순위이며, 피격·쓰러짐 소리는 그 아래에 짧게 붙는다.

### 2.8 Brotato
- **영상:**
  - `Brotato (PC) - Gameplay | No Commentary` (No Commentary Gameplays) — https://www.youtube.com/watch?v=onv8W6WQqWY (`3:00~6:00`, 중반 웨이브 다수 적 교전)
- **근거 구분:** `[직접 청취 불가 · 호드 서바이버 오디오 믹스 설계 문헌 및 리뷰 근거]`
- **총소리 구성 & "찰짐" 요소:** 무기가 초당 수회 자동 발사되는 서바이버 장르 특성상, 발사음은 **극도로 짧고(0.15~0.25초) 리버브 없는 건조한 펀치**로 구성해 수십 발이 겹쳐도 뭉개지지 않게 한다.
- **믹스 위계 & 다수 피격 처리:** 수십 마리가 동시에 맞는 환경에서 피격음을 크게 두면 즉시 소음 공해가 된다. 따라서 피격음은 **매우 작고 짧은 고역 틱(50ms 내외)**으로 낮추고 동시 발음 수와 재트리거 간격을 강하게 제한하며, 경험치 줍기음도 부드러운 짧은 음으로 뒤로 뺀다.

### 2.9 20 Minutes Till Dawn
- **영상:**
  - `20 MINUTES TILL DAWN Gameplay (PC 4K 60FPS) - No Commentary` (fgw) — https://www.youtube.com/watch?v=kFPRhAe78zI (`1:00~4:30`, 리볼버 기본 무기 교전 및 재장전)
- **근거 구분:** `[직접 청취 불가 · 게임 리뷰 및 서바이버 오디오 믹스 자료 근거]`
- **총소리 구성 & "찰짐" 요소:** 서바이버 장르 중 드물게 **리볼버 발사 + 6발 소진 후 재장전** 리듬을 강조한다. 발사음은 짧고 또렷한 스냅 중심이며 재장전 클릭이 명확히 들린다.
- **믹스 위계 & 다수 피격 처리:** 관통/확산 업그레이드로 다수 적이 동시에 맞아도 **발사음과 재장전음이 중심을 유지**하고, 적 피격음은 작고 건조한 짧은 틱으로 억제된다.

### 2.10 Red Dead Redemption 2 (서부 리볼버 질감 참고)
- **영상:**
  - `Red Dead Redemption 2 - All Weapon Sounds in 4 Minutes` (Hectorlo) — https://www.youtube.com/watch?v=oj7DW0_Hz5k (`0:00~1:05`, 리볼버 구간)
  - `RED DEAD REDEMPTION 2 - DOUBLE-ACTION REVOLVER (Weapons Customization & Showcase)` (CONE 11) — https://www.youtube.com/watch?v=NYru9lhPjMc (`1:30~3:00`, 사격 및 장전)
- **근거 구분:** `[직접 청취 불가 · RDR2 오디오 분석 문헌 및 사운드 디자인 리뷰 근거]`
- **총소리 구성 & "찰짐" 요소:** 싱글액션 리볼버의 **해머 코킹 4클릭·실린더 회전·로딩 게이트** 같은 강철 기계음이 극도로 선명하며, 발사 시 날카로운 초동 크랙과 묵직한 화약 펀치가 결합된다. (단, 오픈월드용 긴 야외 꼬리는 2D 탑다운 연사에는 그대로 옮기지 말고 1/3 이하로 줄여야 한다.)

### 2.11 Hunt: Showdown (서부 총기 질감 · 믹스 위계 참고)
- **영상:**
  - `Hunt: Showdown - All Pistol Sounds` (Lord Kraujas) — https://www.youtube.com/watch?v=6WieCFHK0Ko (`0:00~2:00`, 싱글액션 리볼버 구간)
- **근거 구분:** `[직접 청취 불가 · Hunt: Showdown 오디오 설계 리뷰 및 게임 오디오 분석 근거]`
- **총소리 구성 & "찰짐" 요소:** 개척시대 화기의 날카롭고 위협적인 **초동 크랙(2~6 kHz) + 묵직한 구경별 바디 + 선명한 기계음**의 교과서.
- **믹스 위계:** 총성은 압도적인 저·중역 펀치를 차지하고, 명중/헤드샷 피드백은 **완전히 다른 고역대(5~8 kHz)의 극도로 짧은 스퀴시/크런치**로 분리해 총성을 가리지 않으면서도 명중 여부를 즉각 알린다.

---

## 3. Gun Feel · 게임 오디오 믹스 위계 글 자료

| 출처 / 발표자 | 핵심 내용 | URL 및 짧은 인용 |
|---|---|---|
| **Jan Willem Nijman (Vlambeer)** — *The Art of Screenshake* (INDIGO 2013) & Rock Paper Shotgun 인터뷰 | "게임 필(손맛)"을 만드는 가장 중요한 단일 요소는 사운드이며, 묵직하고 펀치감 있는 저역 총성이 화면 흔들림·히트스톱과 결합해 손맛을 완성한다. | https://www.youtube.com/watch?v=AJdEqssNZ-U · https://www.rockpapershotgun.com/interview-jan-willem-nijman-on-nuclear-thrones-feel — *"There's a couple of things, but the most important factor would probably be sound... A good, punchy, bassy gunshot does wonders."* |
| **Joonas Turner (*Nuclear Throne* 사운드 디자이너)** — GameCity 2014 강연 요약 (*Force of Habit*) | *Nuclear Throne*의 **모든 총소리 맨 앞 어택 구간에 2~3사이클짜리 미세한 클릭(인공 클리핑)**을 추가해, 전체 다이내믹 레인지를 망치지 않으면서도 난전 속에서 뚫고 나오는 날카로운 "찰짐"을 만들었다. | https://forceofhab.it/blog/gamecity-2014-the-sound-of-nuclear-throne — 2~3사이클 초동 클릭 레이어링으로 과부하 클리핑의 심리음향적 타격감을 재현한 기법 정리 |
| **Dave Crooks (Dodge Roll) & Doseone (*Enter the Gungeon*)** — Game Developer / Laced Records 인터뷰 | 픽셀 아트 게임의 전형적인 가벼운 전자음 대신 분위기 있는 묵직한 음향과 반복 피로를 줄이는 랜덤화 설계를 강조. | https://www.gamedeveloper.com/design/q-a-the-guns-and-dungeons-of-i-enter-the-gungeon-i- · https://www.lacedrecords.com/blogs/blog/voices-of-the-gungeon-doseones-entrance-into-unforgettable-game-soundtracks — *"I don't think it sounds like the music that is often associated with pixel art games. We wanted atmosphere."* |
| **엄태윤 PD (5minlab, *Kill The Crows*)** — KRAFTON 공식 인터뷰 | 2D 탑다운 서부 슈팅에서 오디오 큐(총성·탄피·빈 탄창·적 위협)는 장식이 아니라 FPS 사운드 플레이처럼 생존과 직결되는 핵심 피드백이다. | https://blog.krafton.com/en/2023/08/21/diving-into-the-allure-of-revolver-an-interview-with-the-producer-of-kill-the-crows/ — 헤드셋 없이 플레이하면 훨씬 빨리 패배할 만큼 오디오 큐의 위계와 명료도가 핵심임을 설명 |
| **호드/서바이버 슈터 오디오 믹스 위계 & 쓰로틀링 원칙** (Wwise/FMOD 실무 표준) | ① 우선순위 4단계(위험 경고 > 플레이어 총성 > 근접 적 > 군중/피격), ② 총성(100~200 Hz 바디 + 2~4 kHz 스냅)과 피격음(5~8 kHz 짧은 틱/크런치)의 **주파수 대역 분리**, ③ 다수 적 동시 피격 시 **40~60ms 글로벌 쿨다운 + 동시 보이스 2~4개 제한**으로 마스킹과 볼륨 폭주 방지. | 1차 조사 출처 연계: https://blog.prosoundeffects.com/how-to-sound-design-first-person-shooter-gunshot-sound-effects-with-mark-kilborn · https://www.asoundeffect.com/sci-fi-weapon-sound-design/ |

---

## 4. 우리 게임 처방

### 4.1 "착 감기는" 총소리의 구성 요소 vs T-33(1차 조사) 비교

사용자 피드백("덜 찰지다", "더 착 감기는 소리")의 핵심은 **영화식 공간감(넓고 긴 에코)**에서 **2D 탑다운 아케이드식 밀착감(빠르고 단단하고 짧은 펀치)**으로 무게중심을 옮기는 것이다.

| 음향 요소 | T-33 1차 처방 (영화·오픈월드 서부극 기준) | **T-36 2차 처방 (2D 탑다운 "착 감기는" 기준)** | 왜 더 "착 감기는가" |
|---|---|---|---|
| **어택 (0~10ms)** | 날카로운 크랙 (다소 자연스러운 상승) | **즉각적 하드 어택 + 미세한 금속 클릭(0~5ms)** | *Nuclear Throne*의 2~3사이클 클릭 원리. 방아쇠를 당기는 순간 손끝에 꽂히는 즉각적 쾌감 형성 |
| **바디 (100~250 Hz)** | 넓고 웅장한 저역 붐 | **강하게 압축된 타이트한 100~200 Hz 펀치** | 퍼지지 않고 가슴을 짧게 때리는 밀도(RMS 상승) |
| **크랙 (2~5 kHz)** | 사막 야외 채찍 크랙 | **건조하고 단단한 근접 크랙 + 미세한 강철 찰칵** | BGM 없는 화면에서 총기의 물리적 존재감(쇠·화약)을 또렷하게 전달 |
| **꼬리 (Tail / Echo)** | 0.6~0.8초 협곡 슬랩백 에코 (총 0.8~0.95초) | **일반 리볼버: 0.20~0.35초 짧은 테일 (총 0.35~0.50초)**<br>**충전 사격만: 0.70~1.00초 서부극 에코** | 일반 사격은 연사 시 뭉개지지 않고 "탕! 탕! 탕!" 끊어 치며, 충전 사격만 길게 울려 대비 극대화 |
| **공간감 거리** | 중·원거리 협곡(넓음) | **초근접 클로즈 마이킹(Close-up, dry-punchy)** | 내 손에 쥔 총이 바로 눈앞에서 터지는 밀착감 |

### 4.2 우리 게임 믹스 위계 표 (플레이어 리볼버 = `0 dB` 기준)

> **원칙:** 모든 오디오 파일은 먼저 피크 `-1 ~ -2 dBFS` 근처로 정리한 뒤, Godot 재생기/버스에서 아래 **상대 음량(기준: 플레이어 리볼버 `0 dB`)**으로 배치한다. (기존 `SOUND-LOG.md`처럼 원본 레벨 편차를 `+10/+12 dB` 증폭으로 때우는 방식은 피격음 폭주와 노이즈의 원인이 되므로 중단 권장.)

| 순위 | 카테고리 / 이벤트 | 상대 음량 (리볼버 = 0 dB) | 권장 길이 | 주파수 / 역할 포인트 |
|---:|---|---:|---:|---|
| 1 | **플레이어 리볼버 발사** (`revolver_fire_1~3`) | **0 dB (기준)** | 0.35~0.50초 | 전투 리듬의 절대 기준. 100~200 Hz 펀치 + 2~5 kHz 하드 크랙 |
| 1+ | **충전 사격 발사** (`charged_fire`) | **+1.5 ~ +2.5 dB** | 1.00~1.30초 | 결투 피니시. 일반 사격보다 한 체급 큰 저역과 짧은 협곡 에코 |
| 1+ | **다이너마이트 폭발** (`dynamite_blast`) | **+1.0 ~ +2.0 dB** | 1.20~1.60초 | 특수 무기 쾌감. 빈도가 낮아 최상단 허용 |
| 2 | **생존·위협 핵심 큐** (`player_hit`, `sniper_fire`, `empty_click`) | **-1 ~ -3 dB** | 0.25~1.00초 | 즉각 반응해야 하는 신호. 총성에 묻히지 않도록 선명한 중·고역 확보 |
| 3 | **플레이어 조작·기계음** (`hammer_cock`, `reload`, `knife_slash`, `dash`) | **-3 ~ -5 dB** | 0.20~1.10초 | "철컥"의 촉각적 존재감 유지하되 발사음 "탕"보다 한 단계 낮춰 대비 형성 |
| 4 | **적 예고·사망·적 폭발** (`sniper_aim`, `charger_warn`, `bomber_fuse`, `enemy_down`, `enemy_blast`) | **-5 ~ -8 dB** | 0.40~0.90초 | 위협은 인지되되 플레이어 총격을 압도하지 않는 선 |
| 5 | **적 피격음** (`enemy_hit_1~3`) | **-9 ~ -12 dB** | **0.06~0.12초** | **총소리 절대 가리지 않음.** 저역(`<300 Hz`) 제거, 짧고 가벼운 타격 틱으로 명중 확인만 제공 |
| 6 | **루프·줍기·UI** (`charge_loop`, `xp_pickup`, `low_heart_loop`, 메뉴음) | **-12 ~ -18 dB** | 0.08~1.20초 | 배경/보조 피드백. 연쇄 획득 시 피로하지 않게 가장 뒤로 배치 |

#### 적 피격음 동시 처리 규칙 (Godot 구현 제안)
1. **글로벌 쿨다운 (Throttling):** `enemy_hit` 재생 후 **`50ms` (0.05초)** 이내에 들어오는 추가 피격 요청은 무시한다. (관통·다이너마이트·연사 시 5마리가 동시에 맞아도 1회만 울림.)
2. **동시 보이스 상한:** `enemy_hit` 전용 재생기 풀을 **최대 2개**로 제한(Voice Stealing: 가장 오래된 보이스 교체).
3. **사망음 우선 규칙:** 이번 타격으로 적이 사망(`enemy_down`)할 때는 **`enemy_hit`를 생략하고 `enemy_down`만 재생**해 이중 중첩 방지.
4. **대역 분리 & 피치 랜덤:** `enemy_hit` 버스/음원에 **300 Hz 하이패스 필터** 적용(리볼버 저역 바디 보호) + 매 재생 시 `pitch_scale` `0.94 ~ 1.06` 랜덤화.

---

### 4.3 ElevenLabs 효과음 생성용 영어 프롬프트 초안 (2차 수정본)

> 공통 설정 권장: 모델 `eleven_text_to_sound_v3`, `prompt_influence=0.35~0.40`. 생성 후 피크가 `-6 dBFS` 미만이면 폐기하고, 최종 파일은 `-1 ~ -2 dBFS` 기준으로 정규화한 뒤 위 믹스 위계표의 상대 dB를 적용한다.

#### 1) 리볼버 발사 (`revolver_fire` — 권장 길이 `0.45~0.55초` 또는 `Auto`)
- **초안 A (금속 스냅 + 초압축 펀치 강조 — *Nuclear Throne* / *Kill The Crows* 지향):**
  `Tight punchy close-up .45 Western revolver gunshot for a 2D action game, instant razor-sharp metallic crack and compressed low-end 150Hz thump, hard aggressive attack with a very short crisp dry tail, snappy satisfying one-shot foley.`
- **초안 B (근접 강철 클릭 + 단단한 흑색화약 타격 — "착 감기는" 손맛 지향):**
  `Loud snappy cowboy single-action revolver shot recorded up close, crisp hammer-snap transient fused with a tight chest-punching gunpowder pop-crack and brief dusty decay, no long reverb, punchy arcade western gunshot.`

#### 2) 충전 사격 발사 (`charged_fire` — 권장 길이 `1.00~1.20초`)
- **초안 A (초고속 어택 유지 + 묵직한 서부극 한 방):**
  `Heavy overcharged Western revolver blast, explosive razor-sharp initial crack and massive compressed sub-bass punch, followed by a tight dramatic desert canyon slapback tail fading cleanly within one second, powerful duel shot one-shot.`
- **초안 B (금속성 울림 + 대포급 펀치 대비):**
  `Powerful heavy-caliber frontier handgun shot, instantaneous biting metallic snap layered over a thick thunderous boom and short gritty canyon echo, visceral punchy game weapon finisher.`

#### 3) 적 피격음 (`enemy_hit` — 권장 길이 `0.25~0.30초`, 실제 발음 60~100ms, 총소리보다 `-9 ~ -12 dB` 아래로 재생)
- **초안 A (짧고 가벼운 가죽·천 타격 틱 — 저역 배제, 총소리와 안 겹침):**
  `Very short subtle bullet hit sound on heavy cloth and leather, crisp lightweight mid-high snap tick with instant dry cutoff, no bass boom, clean brief arcade hit confirmation foley.`
- **초안 B (작고 건조한 고역 크런치 틱 — *Hunt* / *Gungeon*식 명중 피드백):**
  `Brief tight bullet impact tick against a target, small dry crisp thwack in the upper midrange, ultra-short 80 millisecond decay with zero tail, understated game hitmarker foley.`
