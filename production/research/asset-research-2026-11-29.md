# 무료 도트 에셋 리서치 — 더블 액션 (Double Action)

- **작성일:** 2026-11-29
- **작업 ID:** `T-20261129-19`
- **조사 기준 규격:** Godot 4.7, 640×360 도트(×2 확대), 캐릭터 프레임 32×32(키 20–22px), 탑다운(쿼터뷰) 8방향, 굵은 1px 어두운 외곽선, 2~2.5등신 꼬마 도트, 밝은 색
- **조사 원칙:**
  - itch.io, OpenGameArt, Kenney 등 무료 배포처만 조사(유료 제외, "무료 + 선택 후원(Name your own price)" 포함).
  - 모든 후보의 실제 배포 페이지를 직접 조회해 URL·가격·라이선스 문구를 확인함.
  - 페이지에 라이선스/상업적 사용 조건이 명시되지 않은 에셋은 **"불명확"**으로 분류하고 추천에서 제외함.
  - 상용 게임 립(rip)·출처 의심 에셋 제외.

---

## 1. 상위 3개 추천 요약

### 방향 A: 작은 동물 캐릭터 (세피리아풍 꼬마 도트, 탑다운)

| 순위 | 에셋명 (제작자) | 라이선스 | 핵심 추천 이유 | 활용 방식 |
|---|---|---|---|---|
| **1** | **Ninja Adventure - Asset Pack** (`pixel-boy`) | CC0 1.0 | 굵은 1px 어두운 외곽선·2등신 꼬마 비율·밝은 색감이 목표 화풍과 가장 근접. 50+ 캐릭터와 30+ 몬스터(귀여운 동물/요괴 포함), 4방향 애니메이션, Godot 4 예제까지 포함한 CC0 올인원 팩. | 수정해서 쓰기 |
| **2** | **[Free Sample] 16x16 Pixel Forest Animal Pack – Top-down RPG Style** (`inkBubi`) | CC0 1.0 | 탑다운 RPG 시점의 숲속 동물 5종에 4방향 Idle·Run 애니메이션과 프레임 타이밍(`duration.txt`)이 완비된 CC0 팩. 작은 동물 적·동료 프로토타입에 즉시 투입 가능. | 수정해서 쓰기 |
| **3** | **Tiny Creatures** (`Clint Bellanger`) | CC0 1.0 | 16×16 굵은 외곽선 스타일로 동물 50종 이상·몬스터 100종 이상(총 180종)을 CC0로 제공. 애니메이션은 적지만 다양한 동물/적 실루엣을 빠르게 배치하고 리드로우 베이스로 쓰기 최적. | 수정해서 쓰기 |

> **방향 A 요약 소견:** 무료·CC0 시장에 "8방향 + 총기 조준"까지 완비된 귀여운 동물 캐릭터 팩은 존재하지 않습니다. 위 3개 CC0 팩으로 2~2.5등신 외곽선 꼬마 체형과 4방향 이동 베이스를 확보한 뒤, 32×32 프레임 확장·대각선 4방향 보강·서부 소품(모자/스카프) 및 무기 레이어 분리를 적용하는 것이 가장 현실적입니다.

### 방향 B: 서부 웨스턴 슈팅 로그라이트 (캐릭터·타일셋·총기·이펙트·UI)

| 순위 | 에셋명 (제작자) | 라이선스 | 핵심 추천 이유 | 활용 방식 |
|---|---|---|---|---|
| **1** | **ma9ici4n's 32x32 Firearm Pack** (`ma9ici4n`) | 제작자 허용(상업 가능, 출처 선택) | **Colt Revolver, Winchester 1873** 등 서부 실존 총기를 32×32 규격으로 무료 제공. P2 조준용 무기 스프라이트·무기 선택 UI에 바로 투입 가능. | 그대로 쓰기 / 수정해서 쓰기 |
| **2** | **Top down WESTERN tileset** (`Jarp.pix`) | 제작자 허용(상업 가능) | 무료 배포처에서 매우 드문 **탑다운 슈터 전용 서부 타일셋**(No generative AI). 사막 바닥·서부 환경 프로토타입 맵을 빠르게 구축할 수 있음. | 수정해서 쓰기 |
| **3** | **Gun Muzzle Flash Effects (Fire and Ion and Melee)** (`Reactorcore`) + **1858 Navy Revolver with Paper Cartridge Animations** (`pyranostudios`) | CC0 1.0 / OGA-BY 4.0 | 총구 화염·근접 베기 232종(CC0)과 서부 1858 네이비 리볼버 장전·코킹·발사 5종 애니메이션(16×16, OGA-BY 4.0) 조합으로 P1 근접·P2 사격 연출과 HUD를 즉시 커버. *(UI는 Kenney `UI Pack: Pixel Adventure` CC0 조합 권장)* | 수정해서 쓰기 (팔레트 보정) |

> **방향 B 요약 소견:** 타일셋·서부 총기·VFX·UI는 무료·상업용 에셋으로 충분히 조합할 수 있으나, **무료 + 비AI + 상업적 사용 명확 + 탑다운 8방향 서부 총잡이 캐릭터**는 무료 시장에 공백이 큽니다. 캐릭터는 방향 A의 꼬마 동물/캐릭터 베이스에 서부 모자·판초를 얹는 하이브리드(동물 서부 총잡이) 또는 자체 제작을 권장합니다.

---

## 2. 방향 A 전체 후보 (작은 동물 캐릭터, 탑다운)

### 후보 요약 표

| # | 이름 | 제작자 | URL | 라이선스 | 상업 | 출처 | 수정 | 적합도 | 활용 방식 |
|---|---|---|---|---|---|---|---|---|---|
| A1 | Ninja Adventure - Asset Pack | pixel-boy | https://pixel-boy.itch.io/ninja-adventure-asset-pack | CC0 1.0 | O | 불필요 | O | **상** | 수정해서 쓰기 |
| A2 | [Free Sample] 16x16 Pixel Forest Animal Pack | inkBubi | https://opengameart.org/content/free-sample-16x16-pixel-forest-animal-pack-%E2%80%93-top-down-rpg-style | CC0 1.0 | O | 불필요 | O | **상** | 수정해서 쓰기 |
| A3 | Tiny Creatures | Clint Bellanger | https://opengameart.org/content/tiny-creatures | CC0 1.0 | O | 불필요 | O | **상** | 수정해서 쓰기 |
| A4 | 2D Pixel Art Fox / Cat Sprites | Elthen's Pixel Art Shop | https://elthen.itch.io/2d-pixel-art-fox-sprites | 자체 라이선스 | O (NFT금지) | 선택 | O | **중** | 참고만 |
| A5 | Bunny character spritesheet | pyranostudios | https://opengameart.org/content/bunny-character-spritesheet | OGA-BY 4.0 | O | **필수** | O | **중** | 수정해서 쓰기 |
| A6 | [LPC] bears, deer, lions and more | tapatilorenzo | https://opengameart.org/content/lpc-bears-deer-lions-and-more | CC-BY 4.0 | O | **필수** | O | **중** | 참고만 |
| A7 | Cats Rework / LPC Chicken Rework | AntumDeluge | https://opengameart.org/content/cats-rework | CC-BY 3.0 | O | **필수** | O | **중** | 참고만 |
| A8 | 64x Tiny Animals – Free 32x32 | JedimeisterX | https://jedimeisterx.itch.io/64x-tiny-animals-free-32x32-pixel-art-animals | **불명확** | 미확인 | 미확인 | 미확인 | **하(제외)** | 추천 제외 |
| A9 | Sprout Lands / Cozy Farm (무료판) | Cup Nooble / shubibubi | https://cupnooble.itch.io/sprout-lands-asset-pack | 자체(비상업) | **X** | 필수/권장 | O | **하(제외)** | 추천 제외 |

### 후보별 상세

#### A1. Ninja Adventure - Asset Pack — `pixel-boy`
- **URL:** https://pixel-boy.itch.io/ninja-adventure-asset-pack (Name your own price / 무료)
- **라이선스:** **CC0 1.0 Universal**
  - 인용(itch.io More information): `"Creative Commons Zero v1.0 Universal"`
  - 상업적 사용: **가능** / 출처 표기: **불필요** / 수정: **허용** / 재배포 제한: **없음**
- **내용:** 50+ 캐릭터(애니메이션·페이스셋), 30+ 몬스터(귀여운 동물형/요괴 포함), 9 보스, 60+ 아이템, 타일셋, UI, 30+ VFX, SFX 100+, BGM 37, 폰트 2, Godot 4 예제 프로젝트 포함. 16×16 탑다운 4방향.
- **적합도:** **상** — 굵은 1px 어두운 외곽선 + 2등신 꼬마 도트 + 밝은 색감이 목표 화풍과 매우 일치함. 단, 16×16·4방향·닌자 테마라 32×32 스케일 정리, 대각선 4방향 보강, 서부화 리스킨이 필요함.
- **활용 방식:** **수정해서 쓰기**

#### A2. [Free Sample] 16x16 Pixel Forest Animal Pack – Top-down RPG Style — `inkBubi`
- **URL:** https://opengameart.org/content/free-sample-16x16-pixel-forest-animal-pack-%E2%80%93-top-down-rpg-style (무료)
- **라이선스:** **CC0 1.0 Universal**
  - 인용(OGA 라이선스 필드): `"License(s): CC0"`
  - 상업적 사용: **가능** / 출처 표기: **불필요** / 수정: **허용** / 재배포 제한: **없음**
- **내용:** 숲속 동물 5종, 탑다운 4방향 Idle·Run 애니메이션, 스프라이트시트 + 개별 프레임 PNG + 프레임 속도 가이드(`duration.txt`), 16×16.
- **적합도:** **상** — 탑다운 RPG 시점과 4방향 이동 애니메이션이 정석적으로 갖춰져 있음. 16×16 크기이므로 32×32 프레임 기준 확대·외곽선 정리 및 대각선 4방향 보강 필요.
- **활용 방식:** **수정해서 쓰기**

#### A3. Tiny Creatures — `Clint Bellanger`
- **URL:** https://opengameart.org/content/tiny-creatures (무료)
- **라이선스:** **CC0 1.0 Universal**
  - 인용(본문 및 Attribution Notice): `"License: CC0 1.0 Universal."` / `"Tiny Creatures by Clint Bellanger (optional)"`
  - 상업적 사용: **가능** / 출처 표기: **불필요(선택)** / 수정: **허용** / 재배포 제한: **없음**
- **내용:** 총 180개 스프라이트(몬스터 100+, 동물 50+), 16×16, 굵은 외곽선(`thick outlines`), Kenney `Tiny Dungeon`/`Tiny Town` 호환, Tiled 샘플 맵 포함. 애니메이션 프레임은 최소.
- **적합도:** **상** — "굵은 어두운 외곽선 + 꼬마 도트" 화풍에 정확히 부합하며 동물·적 종류가 풍부함. 애니메이션/다방향 부재가 단점.
- **활용 방식:** **수정해서 쓰기** (적 프로토타입 투입 또는 4~8방향 애니메이션 확장 베이스)

#### A4. 2D Pixel Art Fox Sprites & 2D Pixel Art Cat Sprites — `Elthen's Pixel Art Shop`
- **URL:** https://elthen.itch.io/2d-pixel-art-fox-sprites / https://elthen.itch.io/2d-pixel-art-cat-sprites (Name your own price / 무료)
- **라이선스:** 제작자 자체 라이선스 (Patreon 라이선스 안내 연동)
  - 인용(본문): `"Feel free to use the sprites in commercial/non-commercial projects! If you do, please consider tipping, or at least dropping a comment down below."`
  - 상업적 사용: **가능** (단, 제작자 정책상 블록체인·NFT·P2E 프로젝트 금지) / 출처 표기: **선택(권장)** / 수정: **허용** / 재배포 제한: **원본 에셋 재판매·재배포 금지**
- **내용:** 32×32 슬라이스. 여우(Idle×2, movement, catch, damage, sleep, death), 고양이(Idle×2, clean×2, movement×2, sleep, paw, jump, scared). 측면(좌우) 시점 중심.
- **적합도:** **중** — 32×32 규격과 귀여운 픽셀 완성도는 높으나, 탑다운 8방향이 아닌 측면 2방향 시점이라 그대로 쓰기 어려움.
- **활용 방식:** **참고만** (동물 비율·동작 타이밍 레퍼런스)

#### A5. Bunny character spritesheet — `pyranostudios`
- **URL:** https://opengameart.org/content/bunny-character-spritesheet (무료)
- **라이선스:** **OGA-BY 4.0**
  - 인용(OGA 라이선스 및 Attribution Notice): `"License(s): OGA-BY 4.0"` / `"Bunny character used with permission from Prismatic: Nox's Gate"`
  - 상업적 사용: **가능** / 출처 표기: **필수** / 수정: **허용** / 재배포 제한: **출처 유지(OGA-BY 4.0, 기술적 제한 금지 조항 없음)**
- **내용:** 이족보행 꼬마 토끼 캐릭터 1종, 3/4 탑다운 시점, 4프레임 걷기, Endesga 팔레트.
- **적합도:** **중** — 세피리아풍 동물 주인공 컨셉에 잘 맞으나 단일 캐릭터이고 8방향·사격/피격 애니메이션이 없음.
- **활용 방식:** **수정해서 쓰기 / 참고만**

#### A6. [LPC] bears, deer, lions and more — `tapatilorenzo`
- **URL:** https://opengameart.org/content/lpc-bears-deer-lions-and-more (무료)
- **라이선스:** **CC-BY 4.0**
  - 인용(OGA 라이선스 필드): `"License(s): CC-BY 4.0"`
  - 상업적 사용: **가능** / 출처 표기: **필수** / 수정: **허용** / 재배포 제한: **출처 및 변경 표시 유지**
- **내용:** 곰·사슴·사자 등 다종 동물, 탑다운 4방향 걷기·공격·사망·먹기(100ms 타이밍), 통합·개별 시트 제공.
- **적합도:** **중** — 탑다운 4방향과 공격/사망 애니메이션은 유용하나, LPC 계열의 사실적 비율이라 2~2.5등신 굵은 외곽선 꼬마 화풍과는 괴리가 있음.
- **활용 방식:** **참고만**

#### A7. Cats Rework & LPC Chicken Rework — `AntumDeluge` (원작 `bluecarrot16` / `Daniel Eddeland`)
- **URL:** https://opengameart.org/content/cats-rework / https://opengameart.org/content/lpc-chicken-rework (무료)
- **라이선스:** **CC-BY 3.0** (Chicken Rework는 CC-BY 3.0 / GPL 듀얼)
  - 인용(OGA 필드 및 본문): `"License(s): CC-BY 3.0"` / `"Licensing: Creative Commons Attribution (CC BY) version 3.0"`
  - 상업적 사용: **가능** / 출처 표기: **필수(원작자 표기)** / 수정: **허용** / 재배포 제한: **출처 유지**
- **내용:** 32×32(Chicken) 및 32×32·32×48(Cats), 탑다운 4방향(N/E/S/W), 방향당 3프레임 걷기·대기.
- **적합도:** **중** — 32×32 탑다운 4방향 규격은 맞으나 LPC 화풍으로 꼬마 도트 외곽선 스타일과 차이 있음.
- **활용 방식:** **참고만**

#### A8. [추천 제외 — 라이선스 불명확] 64x Tiny Animals – Free 32x32 Pixel Art Pack — `JedimeisterX`
- **URL:** https://jedimeisterx.itch.io/64x-tiny-animals-free-32x32-pixel-art-animals (Name your own price / 무료)
- **라이선스:** **불명확** — 본문에 `"Completely FREE"`, `"This pack is 100% free."`만 기재되어 있고, 본문 및 `More information` 패널 어디에도 상업적 사용·수정·출처·재배포 조건이 명시되지 않음.
- **내용:** 64종 동물, 32×32 정적 PNG·시트(No generative AI).
- **적합도:** **하(추천 제외)** — 라이선스 불명확으로 추천 불가.

#### A9. [추천 제외 — 무료판 비상업용 전용] Sprout Lands (`Cup Nooble`) & Cozy Farm (`shubibubi`)
- **URL:** https://cupnooble.itch.io/sprout-lands-asset-pack / https://shubibubi.itch.io/cozy-farm
- **라이선스:** 무료 버전은 **비상업용 전용** (상업적 사용은 $3.99+ 유료판 필요).
  - Sprout Lands 인용: `"Free version license: This asset pack can be used in any non-commercial project, you may modify the asset as you wish. This asset pack can't be used in any commercial project, resold/redistributed, even if modified"`
  - Cozy Farm 인용: `"Free version license: This asset pack can be used in any non commercial project, you may modify the asset as you wish. This asset pack cant be used in any commercial project, resold/redistributed, even if modified"`
- **적합도:** **하(추천 제외)** — 화풍은 우수하나 무료판 상업적 사용 금지.

---

## 3. 방향 B 전체 후보 (서부 웨스턴 슈팅 로그라이트)

### 후보 요약 표

| # | 이름 | 제작자 | URL | 라이선스 | 상업 | 출처 | 수정 | 적합도 | 활용 방식 |
|---|---|---|---|---|---|---|---|---|---|
| B1 | ma9ici4n's 32x32 Firearm Pack | ma9ici4n | https://ma9ici4n.itch.io/ma9ici4nweaponpack | 자체 허용 | O | 선택 | O | **상** | 그대로/수정 |
| B2 | Top down WESTERN tileset | Jarp.pix | https://jarppix.itch.io/top-down-western-tileset | 자체 허용 | O | 선택 | 미기재 | **상** | 수정해서 쓰기 |
| B3 | Gun Muzzle Flash Effects (Fire/Ion/Melee) | Reactorcore | https://opengameart.org/content/gun-muzzle-flash-effects-fire-and-ion-and-melee | CC0 1.0 | O | 불필요 | O | **상** | 수정해서 쓰기 |
| B4 | 1858 Navy Revolver with Paper Cartridge Animations | pyranostudios | https://opengameart.org/content/1858-navy-revolver-with-paper-cartridge-animations | OGA-BY 4.0 | O | **필수** | O | **상** | 그대로/수정 |
| B5 | UI Pack: Pixel Adventure / Tiny Dungeon / 1-Bit Pack | Kenney | https://kenney.nl/assets/ui-pack-pixel-adventure | CC0 1.0 | O | 불필요 | O | **상** | 수정해서 쓰기 |
| B6 | Desert Tileset | Beast (MrBeast) | https://opengameart.org/content/desert-tileset-0 | CC-BY 3.0 | O | **필수** | O | **중** | 수정해서 쓰기 |
| B7 | Pixel Art Desert Tileset 32x32 | ma9ici4n | https://ma9ici4n.itch.io/pixel-art-deserttileset-32x32 | 자체 허용 | O | 선택 | O | **중** | 참고/소품 추출 |
| B8 | Pixel Cowboys | bellow | https://opengameart.org/content/pixel-cowboys | CC-BY 3.0 | O | **필수** | O | **하** | 참고만 |
| B9 | Wild West Town & Characters (한시 100% 할인, AI) | HappyHustle | https://happyhustle.itch.io/wild-west-town-characters | 자체 허용 | O | 선택 | O | **하(주의)** | 참고만 |
| B10 | 2-D Western HUD & Projectile Sprites | Ho88it | https://ho88it.itch.io/2-d-western-hud-wild-west-character-pack | **불명확** | 미확인 | 미확인 | 미확인 | **하(제외)** | 추천 제외 |

### 후보별 상세

#### B1. ma9ici4n's 32x32 Firearm Pack — `ma9ici4n`
- **URL:** https://ma9ici4n.itch.io/ma9ici4nweaponpack (Name your own price / 무료)
- **라이선스:** 제작자 자체 허용 라이선스
  - 인용(본문): `"You can download and use this pack anywhere you want without crediting me. However credit is still appreciated. Do not redistribute this under your own name."`
  - 상업적 사용: **가능** / 출처 표기: **불필요(권장)** / 수정: **허용(게임 내 사용)** / 재배포 제한: **본인 이름으로 재배포 금지**
- **내용:** 32×32 픽셀 총기 팩. **Colt Revolver, Winchester 1873** 등 서부 실존 총기와 1·2차 대전·현대 총기 포함.
- **적합도:** **상** — 서부 핵심 무기(리볼버·윈체스터)가 32×32 규격으로 바로 존재해 P2 조준 무기 및 무기 아이콘에 즉시 적합.
- **활용 방식:** **그대로 쓰기 / 수정해서 쓰기** (외곽선 두께·크기만 캐릭터 손에 맞춰 미세 조정)

#### B2. Top down WESTERN tileset — `Jarp.pix`
- **URL:** https://jarppix.itch.io/top-down-western-tileset (Name your own price / 무료)
- **라이선스:** 제작자 자체 허용 라이선스
  - 인용(본문): `"This pack can be used in any project and game engine, both commercial and non-commercial."`
  - 상업적 사용: **가능** / 출처 표기: **불필요(명시 없음)** / 수정·재배포 세부 조항: **미기재** (원본 재배포는 금지로 간주 권장). No generative AI.
- **내용:** 탑다운 액션 슈터 스타일 서부 타일셋(모래 지형·서부 환경 오브젝트).
- **적합도:** **상** — 무료 배포처에서 희소한 탑다운 슈터 전용 서부 타일셋. 아트 바이블의 저채도 황야 톤에 맞춰 색 보정 후 사용 권장.
- **활용 방식:** **수정해서 쓰기**

#### B3. Gun Muzzle Flash Effects (Fire and Ion and Melee) — `Reactorcore`
- **URL:** https://opengameart.org/content/gun-muzzle-flash-effects-fire-and-ion-and-melee (무료)
- **라이선스:** **CC0 1.0 Universal**
  - 인용(OGA 라이선스 필드): `"License(s): CC0"`
  - 상업적 사용: **가능** / 출처 표기: **불필요** / 수정: **허용** / 재배포 제한: **없음**
- **내용:** 총 232개 투명 PNG 스프라이트(총구 화염 136개 + 근접 베기 96개), 시트 + 개별 파일, 16×16 ~ 128×128 다양한 크기.
- **적합도:** **상** — P2 총구 화염과 P1 근접 칼 베기를 모두 커버. 아트 바이블의 채널 색 분리(P1 모래/황토, P2 백열+석양)에 맞춰 팔레트 스왑 후 사용하면 완성도가 높음.
- **활용 방식:** **수정해서 쓰기**

#### B4. 1858 Navy Revolver with Paper Cartridge Animations — `pyranostudios`
- **URL:** https://opengameart.org/content/1858-navy-revolver-with-paper-cartridge-animations (무료)
- **라이선스:** **OGA-BY 4.0**
  - 인용(OGA 필드 및 Attribution Notice): `"License(s): OGA-BY 4.0"` / `"revolver by Pyrano Studios"`
  - 상업적 사용: **가능** / 출처 표기: **필수** / 수정: **허용** / 재배포 제한: **출처 유지(OGA-BY 4.0)**
- **내용:** 16×16 서부 리볼버(1858 Navy Revolver), 5종 애니메이션(`idle`, `load paper cartridge`, `cocked`, `post cocked idle`, `fire`).
- **적합도:** **상** — 16×16 크기가 32×32(키 20–22px) 꼬마 캐릭터 손에 들려주거나 장전 HUD 아이콘으로 쓰기에 이상적.
- **활용 방식:** **그대로 쓰기 / 수정해서 쓰기**

#### B5. UI Pack: Pixel Adventure / Tiny Dungeon / 1-Bit Pack — `Kenney`
- **URL:** https://kenney.nl/assets/ui-pack-pixel-adventure · https://kenney.nl/assets/tiny-dungeon · https://kenney.nl/assets/1-bit-pack (무료)
- **라이선스:** **CC0 1.0 Universal**
  - 인용(Kenney 공식 페이지): `"Creative Commons CC0"`
  - 상업적 사용: **가능** / 출처 표기: **불필요** / 수정: **허용** / 재배포 제한: **없음**
- **내용:** 픽셀 UI(패널·버튼·바·아이콘), 16×16 굵은 외곽선 타일/아이템/캐릭터(`Tiny Dungeon`), 1,000+ 모노크롬 스프라이트(`1-Bit Pack`).
- **적합도:** **상(UI·프로토타입)** — 서부 전용은 아니지만 굵은 1px 외곽선 픽셀 UI가 640×360 화면에 깔끔히 맞으며, 갈색/양피지 톤 리컬러로 서부 HUD를 빠르게 구성 가능.
- **활용 방식:** **수정해서 쓰기**

#### B6. Desert Tileset — `Beast (MrBeast)`
- **URL:** https://opengameart.org/content/desert-tileset-0 (무료)
- **라이선스:** **CC-BY 3.0**
  - 인용(OGA 필드 및 Attribution Notice): `"License(s): CC-BY 3.0"` / `"Art by MrBeast. Commissioned by OpenGameArt.org (http://opengameart.org)"`
  - 상업적 사용: **가능** / 출처 표기: **필수** / 수정: **허용** / 재배포 제한: **출처 유지**
- **내용:** 탑다운 사막 지형 타일셋(모래, 절벽, 바위, 선인장 등).
- **적합도:** **중** — 탑다운 지형 구성은 탄탄하나 16비트 RPG풍 질감이라 굵은 외곽선 꼬마 캐릭터와 어울리게 명도/대비 조정 필요.
- **활용 방식:** **수정해서 쓰기**

#### B7. Pixel Art Desert Tileset 32x32 — `ma9ici4n`
- **URL:** https://ma9ici4n.itch.io/pixel-art-deserttileset-32x32 (Name your own price / 무료)
- **라이선스:** 제작자 자체 허용 라이선스
  - 인용(본문): `"You can download and use this pack anywhere you want without crediting me. However credit is still appreciated. Do not redistribute this under your own name."`
  - 상업적 사용: **가능** / 출처 표기: **불필요(권장)** / 수정: **허용** / 재배포 제한: **본인 이름으로 재배포 금지**
- **내용:** 32×32 사막 타일셋 + 선인장 1 + 야자수 2 + 패럴랙스 배경.
- **적합도:** **중** — 32×32 규격과 라이선스는 우수하나 패럴랙스 배경이 포함된 측면/플랫포머 성향이라 탑다운 지형 전체보다는 선인장·사막 소품·색감 참고용.
- **활용 방식:** **참고만 / 소품 일부 수정**

#### B8. Pixel Cowboys — `bellow`
- **URL:** https://opengameart.org/content/pixel-cowboys (무료)
- **라이선스:** **CC-BY 3.0**
  - 인용(OGA 필드 및 Attribution Notice): `"License(s): CC-BY 3.0"` / `"If you want to use this give credits to : http://www.lonegames.net . thank you."`
  - 상업적 사용: **가능** / 출처 표기: **필수** / 수정: **허용** / 재배포 제한: **출처 유지**
- **내용:** Sword & Sorcery 스타일 카우보이(걷기·사격·승마 애니메이션).
- **적합도:** **하** — 측면 시점·가느다란 장신 비율이라 32×32 탑다운 8방향 2~2.5등신 꼬마 규격과 불일치.
- **활용 방식:** **참고만**

#### B9. [주의 — 생성형 AI + 한시 할인] Wild West Town & Characters — `HappyHustle`
- **URL:** https://happyhustle.itch.io/wild-west-town-characters (현재 `On Sale! 100% Off`, 정가 $1.00 — 할인 종료 시 유료 전환 가능)
- **라이선스:** 제작자 자체 허용 라이선스
  - 인용(본문): `"Use and modify the assets in commercial and non-commercial projects. Credit is optional. Standalone redistribution or resale as an asset collection is not permitted."`
  - 상업적 사용: **가능** / 출처 표기: **선택** / 수정: **허용** / 재배포 제한: **에셋 모음 단독 재배포·재판매 금지**
- **내용:** 캐릭터 4종(보안관·무법자·술집주인·광부, 8방향 정지 + 4방향 idle/walk, 48×48 원본 / 80×80 셀), 살롱 가구 16종, 건물 조각 80종, Aseprite 3종.
- **적합도:** **하(주의)** — 페이지에 `"Character designs and environment artwork were made with PixelLab Pro; character motion uses PixelLab skeleton-guided V3 with frame cleanup."`라고 명시된 **생성형 AI 제작물**이며, 48×48/80×80 크기로 우리 32×32 규격과도 맞지 않음. Steam 등 배포 시 AI 공시·저작권 이슈를 피하려면 본 게임 직접 사용은 비권장.
- **활용 방식:** **참고만** (8방향 실루엣 참고)

#### B10. [추천 제외 — 라이선스 불명확] 2-D Western HUD & 2-D Projectile Sprites — `Ho88it`
- **URL:** https://ho88it.itch.io/2-d-western-hud-wild-west-character-pack · https://ho88it.itch.io/2-d-projectile-sprites-wild-west-character-pack (Name your own price / 무료; 참고로 같은 제작자의 캐릭터·사막 타일셋·통합팩은 $1.49~$4.99 유료라 조사 제외)
- **라이선스:** **불명확** — 본문 및 `More information` 패널에 라이선스·상업적 사용 조건이 전혀 명시되지 않음.
- **내용:** 서부 HUD(체력/스태미나 바, 애니메이션 하트, 리볼버 탄창 표시, 조준선) 및 32×32 미만 2프레임 탄환 3종.
- **적합도:** **하(추천 제외)** — 라이선스 불명확으로 추천 불가.

### 제외 사유 메모 (기타 확인 항목)
- **유료 제외:** `Ho88it`의 `Wild West Sprite Pack` ($4.99), `2-D Gunslinger Sprite` ($1.49), `2-D Desert Tile Set` ($1.49), `2-D Western Props` ($1.49), `ansimuz`의 `TinyRPG Collection` (유료), `Sprout Lands`/`Cozy Farm` 상업용 풀버전($3.99+).
- **상용 게임 립(rip) 의심 항목:** 이번 조사 대상 후보 중 상용 게임(세피리아, Kill The Crows, 던던던 등) 리소스를 무단 추출한 것으로 의심되는 팩은 발견되지 않았으며, 전부 원제작자 배포 페이지(itch.io, OpenGameArt, Kenney)만 검증함.
- **CC-BY-SA 주의:** OpenGameArt의 `Pixel Art Comboys + Robot cowboy` (`Brugetsu`) 및 `16x16 Desert Tilesets` (`16Pixel`)는 **CC-BY-SA 4.0(동일조건변경허락)**이므로 수정 시 파생물도 동일 라이선스로 공개해야 하는 부담이 있어 추천에서 제외함.

---

## 4. `Firearms Pixel Art Pack/` 출처 및 라이선스 조사 결과

### 결론: 원래 배포처 확인 완료, **라이선스 불명확(명시 없음)**

- **확인된 원래 배포처:**
  - **에셋명:** `Firearms Pixel Art Pack`
  - **제작자:** `Devs In Exile Studio`
  - **URL:** https://devs-in-exile.itch.io/weapon (배포 파일명: `Firearms Pixel Art Pack.zip`, 101 kB / 가격: Name your own price)
  - **동일성 검증 근거:**
    1. 저장소 루트(메인 워킹트리)의 `Firearms Pixel Art Pack/` 폴더 내 개별 PNG 100장(`Firearms Pixel Art Pack (1).png` ~ `(100).png`, 총 75.9 KB, 해상도 29×22 ~ 54×19)을 직접 확인함.
    2. 배포 페이지 대표 이미지(`og:image`)를 저장소 밖 임시 폴더에 받아 시각 대조한 결과, `(1).png`(회색-검정 권총) 및 `(10).png`(갈색 위장 캐링핸들 소총+소음기)가 페이지 프리뷰 시트의 총기 스프라이트와 **픽셀 단위로 완전히 일치**함. *(페이지 본문에는 "100+ firearm sprites across 4 full sheets"로 소개되어 있으며, 로컬 폴더는 개별 100장 PNG로 분리된 상태임.)*
- **라이선스 확인 결과: 불명확 (명시 없음)**
  - `https://devs-in-exile.itch.io/weapon` 페이지의 **본문 전체**와 **`More information` 패널**(`Status / Category / Author / Genre / Tags / Content: No generative AI was used`) 어디에도 라이선스 유형(CC0, CC-BY 등), 상업적 사용 허용 여부, 출처 표기 의무, 수정·재배포 조건이 **단 한 줄도 기재되어 있지 않음**.
  - 로컬 폴더에도 라이선스/README 파일이 없음.
- **권고 사항:**
  1. 라이선스가 명시되지 않은 에셋은 저작권법상 기본값이 **All Rights Reserved(무단 사용 불가)**이므로, 제작자(`Devs In Exile Studio`)에게 상업적 사용·수정 허락을 서면으로 확인받기 전까지 **본 게임(상용 프로젝트)에 사용하지 않을 것을 권장**함.
  2. 화풍·시대적 측면에서도 현대 군용 화기(글록, M4/M16, P90, 불펍 등) 비중이 높아 서부 웨스턴 톤과 어긋남. 서부 총기 용도라면 라이선스가 명확한 **B1 (`ma9ici4n's 32x32 Firearm Pack`)** 또는 **B4 (`1858 Navy Revolver`, OGA-BY 4.0)**로 대체하는 것이 안전함.
