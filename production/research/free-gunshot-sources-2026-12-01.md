# 무료 실녹음 총소리(소형 리볼버·권총) 후보 조사

- 작성일: 2026-12-01
- 태스크: `T-20261201-42`
- 대상 프로젝트: **더블 액션 (Double Action)** — 서부 2D 탑다운 서바이벌 슈팅
- 교체 범위 (2026-12-01 사용자 피드백 반영): **기본 공격 소리(`revolver_fire_1/2`) 단일 교체.** 현재 버전의 `charged_fire`·`reload`·`enemy_hit_1/2`는 괜찮다는 판정이므로 건드리지 않는다.
- 목표 음색: **"탕" 하고 터지는 날카로운 소형 리볼버/권총 실녹음 + 짧은 건조한 꼬리** (레퍼런스: *Hotline Miami 2* 무기 사운드)
- 사용자 거절 방향: 좁은 방 반사(`room slap`), 납작한 아케이드 박수(`arcade clap`), 과압축(`hyper-compression`), 둔탁한 중저역, 긴 협곡 메아리
- 작업 제약 준수: **외부 파일 미다운로드**, ElevenLabs 및 생성형·유료 오디오 서비스 미사용. 모든 후보는 웹 페이지 메타데이터·설명·라이선스 확인 기준이며, **실제 음원 청취는 미수행**이므로 아래 미리듣기 링크에서 사용자가 직접 청취 후 다운로드 대상을 승인해야 한다.

---

## 추천 Top 5 (미리듣기 링크 · 우선 검토)

| 순위 | 후보명 (제작자) | 라이선스 | 핵심 적합 이유 | 미리듣기 / 페이지 링크 |
|---:|---|---|---|---|
| **1** | **The Free Firearm Sound Library — Smith & Wesson Model 642 (.38 Special 리볼버)** (Still North Media) | **CC0 1.0** (상업·수정·출처 불필요) | 실제 .38 스페셜 소형 리볼버를 근접 스테레오·중거리 멀티마이크로 수음한 무가공(Raw) + 가공본(Prepared) WAV. 날카로운 크랙과 짧은 실외 꼬리를 직접 컷 편집하기 가장 이상적. | [OpenGameArt 페이지 (웹 미리듣기)](https://opengameart.org/content/the-free-firearm-sound-library) · [GitHub 미러](https://github.com/buddingmonkey/FreeFirearmsSFXLibrary) |
| **2** | **A .22LR Revolver being shot once** (`serøutōnin--deprivəd`, Freesound #881368) | **CC0 1.0** (상업·수정·출처 불필요) | 소구경 .22LR 리볼버 단발 실녹음(44.1 kHz 32-bit WAV). 구경이 작아 둔탁한 중저역 없이 높고 날카롭게 "탕" 터지는 특성에 부합. | [Freesound 미리듣기 (#881368)](https://freesound.org/people/ser%C3%B8ut%C5%8Dnin--depriv%C9%99d/sounds/881368/) |
| **3** | **22 magnum pistol shot** (`michorvath`, Freesound #434606) | **CC0 1.0** (상업·수정·출처 불필요) | .22 매그넘 권총 근접 실녹음(44.1 kHz 16-bit Mono WAV, 3.13초). .22LR보다 화약량이 많아 초동 파열("탕")이 더 강하고 날카로우며, 꼬리를 250~350ms로 자르기 좋음. | [Freesound 미리듣기 (#434606)](https://freesound.org/people/michorvath/sounds/434606/) |
| **4** | **SSE Vintage Guns 1 — `S19-15 Exterior pistol shots with no reverb.wav` / `S18-27 Exterior pistol shot.wav`** (`craigsmith`, Freesound Pack #32773) | **CC0 1.0** (상업·수정·출처 불필요) | 1964–1987 할리우드 Sunset Editorial 아카이브의 **실외·무잔향(no reverb)** 아날로그 필름 실녹음(2.27초 / 1.40초). 서부극 톤에 자연스럽게 어울리면서 긴 메아리가 없음. | [Freesound 팩 미리듣기 (#32773)](https://freesound.org/people/craigsmith/packs/32773/) |
| **5** | **Revolver Gunshots (.38 Special)** (`C-V`, Freesound #835200) | **CC0 1.0** (상업·수정·출처 불필요) | 실제 .38 스페셜 리볼버 사격장 녹음(48 kHz 24-bit Stereo WAV, 8.84초, 다수 발사 포함). 한 파일에서 여러 발을 추출해 라운드 로빈(`revolver_fire_1~3`)으로 쓰기 유리. (단, 사격장 실내 반사 유무 청취 확인 필수) | [Freesound 미리듣기 (#835200)](https://freesound.org/people/C-V/sounds/835200/) |

---

## 라이선스 기준 요약

본 조사에서 채택한 라이선스 2종의 핵심 조건(원문 요약):

1. **CC0 1.0 Universal (Public Domain Dedication)**
   - 원문 요약(`creativecommons.org/publicdomain/zero/1.0/`): *"The person who associated a work with this deed has dedicated the work to the public domain by waiving all of his or her rights to the work worldwide under copyright law... You can copy, modify, distribute and perform the work, even for commercial purposes, all without asking permission."*
   - **상업 사용:** 허용 / **출처 표기:** 불필요(권장 사항) / **수정·편집:** 허용 / **오픈소스·게임 배포:** 제약 없음.
2. **Sonniss #GameAudioGDC Royalty-Free License (후보 #12 한정)**
   - 원문 요지(`sonniss.com/gameaudiogdc/` EULA): *"You may use the sound effects for personal and commercial projects of any kind on an unlimited number of projects... No attribution is required... You may publicly perform or distribute reproductions of the sound effects only when synchronized into your own project. Raw file redistribution and AI/ML training are prohibited."*
   - **상업 사용:** 허용 / **출처 표기:** 불필요 / **수정·편집:** 허용(프로젝트 동기화 용도) / **주의:** CC0가 아니므로 **원본 WAV 파일의 단독 재배포·타 라이선스 재배포·AI 학습 금지**. 공개 Git 저장소에 원본 WAV를 그대로 올릴 경우 라이선스 분리 표기가 필요하다.

---

## 무료 실녹음 총소리 후보 상세 (12개)

### 1. The Free Firearm Sound Library — Smith & Wesson Model 642 (.38 Special 리볼버)
- **URL / 미리듣기:** [OpenGameArt 페이지](https://opengameart.org/content/the-free-firearm-sound-library) · [GitHub 미러](https://github.com/buddingmonkey/FreeFirearmsSFXLibrary)
- **제작자:** Still North Media (Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney · 2014 Kickstarter 제작)
- **라이선스:** **CC0 1.0 Universal** (상업 사용 허용, 출처 표기 불필요, 수정·편집 허용)
- **길이 · 포맷:** 무압축 `.wav` (Raw 멀티마이크 원본 트랙 + EQ/리미터 적용 Prepared 버전 분리 제공, 개별 발사음 다수)
- **설명에 적힌 녹음 조건:** 실제 화기(.38 Special 단총신 소형 리볼버 Smith & Wesson 642)를 야외/사격 환경에서 **근접 스테레오(near) 및 중거리(mid-distance)** 멀티마이크로 동시 수음.
- **목표 적합 이유:** 우리 게임의 무기(소형 리볼버)와 실총 구경·구조가 정확히 일치한다. 근접 마이크(Raw) 트랙은 불필요한 긴 잔향이나 과압축이 없어, 날카로운 초동 "탕"을 살리고 꼬리만 250~350ms로 깔끔하게 다듬어 *Hotline Miami 2*식 타격감을 만들기 최적이다.

### 2. The Free Firearm Sound Library — Ruger Single-Six (.22 리볼버) & Walther PPQ (9mm)
- **URL / 미리듣기:** [OpenGameArt 페이지](https://opengameart.org/content/the-free-firearm-sound-library) · [GitHub 미러](https://github.com/buddingmonkey/FreeFirearmsSFXLibrary)
- **제작자:** Still North Media (Ben Jaszczak 외)
- **라이선스:** **CC0 1.0 Universal** (상업 사용 허용, 출처 표기 불필요, 수정·편집 허용)
- **길이 · 포맷:** 무압축 `.wav` (Raw / Prepared 제공)
- **설명에 적힌 녹음 조건:** 싱글액션 .22 리볼버(Ruger Single-Six) 및 9mm 권총(Walther PPQ), .22 LR(Ruger Mark III)의 근접·중거리 실녹음.
- **목표 적합 이유:** S&W 642(.38)가 조금 묵직하게 느껴질 경우, 더 가볍고 날카로운 고역 파열을 가진 `.22` 싱글액션 리볼버나 `9mm` 근접 트랙으로 바로 비교·대체할 수 있다. 한 번 승인·다운로드로 여러 소형 구경을 동시에 확보 가능.

### 3. A .22LR Revolver being shot once (`Freesound #881368`)
- **URL / 미리듣기:** https://freesound.org/people/ser%C3%B8ut%C5%8Dnin--depriv%C9%99d/sounds/881368/ (페이지 내 웹 플레이어로 즉시 미리듣기 가능)
- **제작자:** `serøutōnin--deprivəd`
- **라이선스:** **Creative Commons 0 (CC0 1.0)** — Freesound CC0 표기 *"This work is licensed under the Creative Commons 0 License."* (상업 사용·수정 허용, 출처 불필요)
- **길이 · 포맷:** 단발 클립(수 초 이내), `.wav`, 44.1 kHz, 32-bit float, Stereo
- **설명에 적힌 녹음 조건:** 실제 `.22 Long Rifle (.22LR)` 리볼버 1발 발사 녹음.
- **목표 적합 이유:** .22LR 리볼버는 저역이 과도하게 뭉치지 않고 고역·중고역이 얇고 날카롭게 "탕!" 하고 찢어지는 음색을 낸다. 32-bit float WAV라 후처리(트림·미세 EQ) 시 클리핑 여유가 크다.

### 4. 22 magnum pistol shot (`Freesound #434606`)
- **URL / 미리듣기:** https://freesound.org/people/michorvath/sounds/434606/ (웹 미리듣기 제공)
- **제작자:** `michorvath`
- **라이선스:** **Creative Commons 0 (CC0 1.0)** (상업 사용·수정 허용, 출처 불필요)
- **길이 · 포맷:** `0:03.130`, `.wav`, 44.1 kHz, 16-bit, Mono
- **설명에 적힌 녹음 조건:** `.22 Magnum` 권총의 근접 단발 실녹음.
- **목표 적합 이유:** .22 Magnum은 일반 .22LR보다 탄속과 총구 압력이 높아 **매우 날카로운 초음속 크랙("탕")**을 낸다. 모노 원본이라 2D 탑다운 게임에서 위치 왜곡 없이 단단하게 꽂히며, 3.13초 중 앞단 0.3초만 깔끔히 페이드아웃해 쓰기 좋다.

### 5. SSE Vintage Guns 1 — `S19-15 Exterior pistol shots with no reverb.wav` (`Freesound Pack #32773`)
- **URL / 미리듣기:** https://freesound.org/people/craigsmith/packs/32773/ (팩 페이지 내 각 트랙 웹 미리듣기 제공)
- **제작자:** `craigsmith` (원본: Sunset Editorial 아카이브, 1964–1987, USC Cinema 기증분 복원)
- **라이선스:** **Creative Commons 0 (CC0 1.0)** (상업 사용·수정 허용, 출처 불필요)
- **길이 · 포맷:** `0:02.272`, `.wav`
- **설명에 적힌 녹음 조건:** 35mm 마그네틱/광학 필름에서 디지털 복원한 **실외 권총 발사음(무잔향 · `with no reverb`)**.
- **목표 적합 이유:** 설명에 명시적으로 **실외(Exterior) + 무잔향(no reverb)**이 적혀 있어, 거절된 "좁은 방 반사"와 "긴 협곡 메아리" 둘 다 피할 수 있다. 아날로그 필름 특유의 자연스러운 테이프 포화가 서부극 질감과 잘 맞는다.

### 6. SSE Vintage Guns 1 — `S18-27 Exterior pistol shot.wav` (`Freesound Pack #32773`)
- **URL / 미리듣기:** https://freesound.org/people/craigsmith/packs/32773/ (팩 페이지 내 웹 미리듣기 제공)
- **제작자:** `craigsmith` (Sunset Editorial 아카이브 복원)
- **라이선스:** **Creative Commons 0 (CC0 1.0)** (상업 사용·수정 허용, 출처 불필요)
- **길이 · 포맷:** `0:01.399`, `.wav`
- **설명에 적힌 녹음 조건:** 위와 동일한 할리우드 아날로그 필름 아카이브의 실외 단발 권총음.
- **목표 적합 이유:** 1.40초 단발이라 길이가 짧고, S19-15와 함께 비교 청취해 가장 날카롭게 터지는 1발을 고르거나 두 발을 교대(라운드 로빈) 배치할 수 있다.

### 7. Revolver Gunshots (`Freesound #835200`)
- **URL / 미리듣기:** https://freesound.org/people/C-V/sounds/835200/ (웹 미리듣기 제공)
- **제작자:** `C-V`
- **라이선스:** **Creative Commons 0 (CC0 1.0)** (상업 사용·수정 허용, 출처 불필요 — 단, 제작자의 타 파일 중 CC-BY가 혼재하므로 다운로드 직전 #835200 페이지의 CC0 배지 최종 재확인 권장)
- **길이 · 포맷:** `0:08.842`, `.wav`, 48 kHz, 24-bit, Stereo
- **설명에 적힌 녹음 조건:** 사격장(shooting range)에서 녹음한 `.38 Special` 리볼버 연속/다발 발사음.
- **목표 적합 이유:** 48 kHz 24-bit 고해상도 실녹음이며 8.84초 안에 여러 발이 담겨 있어 변형 2~3개를 한 번에 확보할 수 있다. 다만 사격장 실내 벽 반사(`room slap`)가 강한지 미리듣기에서 반드시 확인해야 한다.

### 8. Pistol Shot (`Freesound #158586`)
- **URL / 미리듣기:** https://freesound.org/people/LeMudCrab/sounds/158586/ (웹 미리듣기 제공)
- **제작자:** `LeMudCrab`
- **라이선스:** **Creative Commons 0 (CC0 1.0)** (상업 사용·수정 허용, 출처 불필요)
- **길이 · 포맷:** `0:00.460` (460ms), `.wav`
- **설명에 적힌 녹음 조건:** `1911 Colt .45` 권총 단발 녹음(원래 플래시 게임용 효과음으로 컷 편집).
- **목표 적합 이유:** 이미 **0.46초**로 짧게 정리된 단발 실녹음이다. .45 구경이라 소형 리볼버보다 중저역이 다소 있을 수 있으나, 긴 잔향 없이 즉시 끊어지는 아케이드 감각이 *Hotline Miami 2* 방향과 가깝다.

### 9. Single Pistol Gunshot 3.wav (`Freesound #384666`)
- **URL / 미리듣기:** https://freesound.org/people/morganpurkis/sounds/384666/ (웹 미리듣기 제공)
- **제작자:** `morganpurkis`
- **라이선스:** **Creative Commons 0 (CC0 1.0)** (상업 사용·수정 허용, 출처 불필요)
- **길이 · 포맷:** `0:02.140`, `.wav`, 44.1 kHz, 16-bit, Stereo
- **설명에 적힌 녹음 조건:** 깔끔하게 정리된 단발 권총 발사음(일반 프로젝트용 클린 단발).
- **목표 적합 이유:** 잡음 없이 깔끔한 단발 파형으로, 어택이 날카로운지 미리듣기로 확인 후 꼬리 길이만 300ms 내외로 자르면 즉시 투입 가능한 형태다.

### 10. Handgun_Shot.wav (`Freesound #383186`)
- **URL / 미리듣기:** https://freesound.org/people/ken788/sounds/383186/ (웹 미리듣기 제공)
- **제작자:** `ken788`
- **라이선스:** **Creative Commons 0 (CC0 1.0)** (상업 사용·수정 허용, 출처 불필요)
- **길이 · 포맷:** `0:02.080`, `.wav`
- **설명에 적힌 녹음 조건:** 권총(Handgun) 단발 발사 실녹음.
- **목표 적합 이유:** 2초 길이의 무가공/준가공 단발 WAV. `morganpurkis`(#384666)와 함께 청취 비교해 둔탁함 없이 날카롭게 찢어지는 쪽을 선별하기 좋다.

### 11. AR15 pistol shot (`Freesound #427592`)
- **URL / 미리듣기:** https://freesound.org/people/michorvath/sounds/427592/ (웹 미리듣기 제공)
- **제작자:** `michorvath`
- **라이선스:** **Creative Commons 0 (CC0 1.0)** (상업 사용·수정 허용, 출처 불필요)
- **길이 · 포맷:** `0:00.908`, `.wav`
- **설명에 적힌 녹음 조건:** 단총신 AR-15 피스톨 구성의 근접 실녹음.
- **목표 적합 이유:** 비록 리볼버는 아니지만, 단총신 화기 특유의 **극도로 날카롭고 찢어지는 초동 크랙**과 0.91초의 짧은 길이를 갖고 있다. 단독 사용뿐 아니라, 리볼버 바디 위에 초동 "탕" 어택 레이어로 얹는 용도나 저격수/충전 사격 비교군으로 매우 유용하다.

### 12. OpenGameArt — `Gunshots` (`kurt`) & Sonniss #GameAudioGDC 무료 번들 (Gamemaster Audio 포함)
- **12-A. OpenGameArt `Gunshots` (CC0 1.0)**
  - **URL / 미리듣기:** https://opengameart.org/content/gunshots (페이지 내 웹 미리듣기 제공)
  - **제작자:** `kurt`
  - **라이선스:** **CC0 1.0 Universal** (상업 사용·수정 허용, 출처 불필요)
  - **길이 · 포맷:** 개별 슬라이스된 단발 오디오 파일 묶음 (`.22 Pistol`, `.22 Magnum`, `Black Powder` 등 포함)
  - **녹음 조건 및 적합 이유:** `.22 Pistol`·`.22 Magnum`·`Black Powder(흑색화약)`가 이미 한 발씩 컷 편집되어 있어 서부극 소형 리볼버 톤과 직접 비교하기 좋다.
- **12-B. Sonniss #GameAudioGDC 무료 번들 — Gamemaster Audio (`Gun Sound Pack` 등 수록 아카이브)**
  - **URL:** https://sonniss.com/gameaudiogdc/ (웹 개별 미리듣기는 미제공, 대용량 아카이브 다운로드 방식)
  - **제작자:** Sonniss 배포 / Gamemaster Audio 외 다수 프로 사운드 스튜디오
  - **라이선스:** **Sonniss GDC Royalty-Free EULA** (상업 사용 허용, 출처 불필요, 프로젝트 내 수정·사용 허용 / **CC0 아님 — 원본 파일 단독 재배포 및 AI 학습 금지**)
  - **길이 · 포맷:** 24-bit 96 kHz / 48 kHz 프로급 `.wav` 다수 (2017~2024 GDC 번들 수십 GB)
  - **목표 적합 이유:** 프로 게임 스튜디오 수준의 실녹음 권총·리볼버·기계음이 포함되어 있으나, 번들 용량이 매우 크고 웹 미리듣기가 없어 **1차로 위 CC0 단발 후보(#1~#11)를 청취한 뒤 부족할 때만 2차 검토**하는 것을 권장한다.

---

## 제외된 라이브러리 및 후보 (라이선스·조건 부적합)

| 대상 | 출처 / URL | 제외 사유 |
|---|---|---|
| **BBC Sound Effects** | https://sound-effects.bbcrewind.co.uk/ | **라이선스 부적합 (RemArc License):** 무료 이용은 개인·교육·연구 등 **비상업적 용도 한정**. 상업적 게임에 사용하려면 Pro Sound Effects를 통해 별도 유료 라이선스를 구매해야 함. |
| **Freesound — `Pistol Gun Shot Mix`** (`PNMCarrieRailfan`) | Freesound.org | **라이선스 부적합 (`CC BY-NC 4.0`):** NonCommercial 조항으로 상업적 게임 사용 불가. |
| **Freesound — `gunshots.wav` (9mm)** (`fstagi`) | Freesound.org | **라이선스 부적합 (`CC BY-NC 3.0`):** NonCommercial 조항으로 상업적 게임 사용 불가. |
| **Freesound — `Gun-Pistol(one shot).wav`** (`Shades`) | Freesound.org | **라이선스 부적합 (`Creative Commons Sampling+`):** 상업적 게임 에셋 배포·이용 조건 제약. |
| **Freesound — `Small pistol gunshot indoors`** (`acidsnowflake`) | Freesound.org (CC0) | **녹음 환경 부적합:** 9mm PAK 실내 소형 공간(`indoors`) 녹음으로, 사용자가 명시적으로 거절한 **좁은 방 벽 반사(`room slap`)** 성분이 강할 가능성이 높음. |
| **Freesound — `A Generic 9mm Handgun being shot once // video-gamey esque`** (`serøutōnin--deprivəd`, #883069) | Freesound.org (CC0) | **목표 부적합:** 제작자 설명상 비디오게임풍 가공/스타일화("video-gamey esque") 음원이어서, 순수 실녹음 원재료 탐색 목적에서 제외(단, 참고 비교용으로만 열람 가능). |
| **Kenney.nl Audio Packs** | https://kenney.nl/assets/category:Audio | **해당 에셋 부재:** CC0이나 공식 오디오 팩은 UI·임팩트·디지털·RPG·SF 위주이며 **실녹음 총기/화기 발사음 팩이 없음**. |

---

## 다음 단계 제안 (사용자 승인 후 다운로드)

1. 사용자가 위 **Top 5 미리듣기 링크**를 브라우저에서 직접 들어보고, 원하는 날카로운 "탕"에 가장 가까운 2~3개를 선택·승인한다.
2. 승인된 파일만 내려받아 `ffmpeg`로 다음 최소 후처리만 적용해 게임 오디션에 올린다:
   - 앞단 무음 제거 (0ms 즉시 어택)
   - 꼬리 길이 220~350ms 자연 페이드아웃(과압축 없이 어택 대비 유지)
   - 필요 시 150~250 Hz 미세 정리로 둔탁함 제거 + 피크 `-1.5 dBFS` 정규화
