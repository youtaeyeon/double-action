# 서부극 총기 사운드 조사 및 효과음 개선 처방

- 작성일: 2026-11-30
- 대상 프로젝트: **더블 액션 (Double Action)** — Godot 4.7, 서부 탑다운 서바이벌 슈팅 (인게임 BGM 없음, 레퍼런스 *Kill The Crows*)
- 관련 태스크: `T-20261130-33`

---

## 요약 (5줄)

1. 현재 효과음이 "없어 보이는" 핵심 원인은 프롬프트의 축소·완화 표현(`compact`, `woody pop`, `tiny`, `muted`, `distant`)과 지나치게 짧은 생성 길이(0.5초)가 결합해 **유효 발음 길이가 37~129ms에 불과하고 저역(<250 Hz)과 꼬리(에코)가 완전히 빠졌기 때문**이다.
2. 인게임 BGM이 없는 게임에서는 효과음 자체가 사운드스케이프 전체를 채워야 하므로(*Kill The Crows*와 동일), 건조한 단발 "톡" 소리 대신 **금속성 기계음(철컥) + 날카로운 크랙 + 묵직한 저역 바디 + 짧은 광야 잔향**의 구조가 필수다.
3. 서부극 총소리는 실제 총성(녹음 시 얇은 "딱" 소리)을 그대로 쓰지 않고, **트랜지언트(2~6 kHz 크랙) · 바디(80~250 Hz 펀치) · 기계음(Colt SAA 4클릭 해머/실린더) · 공간 꼬리(협곡 슬랩백 에코)**를 심리음향적으로 과장해 조합한다.
4. ElevenLabs 재생성 시 `woody pop / compact / tiny / muted`를 금지어로 빼고, `sharp metallic crack`, `heavy low-end boom`, `open desert canyon echo` 같은 구체적 음향어를 쓰며, 길이는 0.8~1.5초(또는 Auto), `prompt_influence`는 `0.35~0.45`로 낮추는 것을 권장한다.
5. **"철컥 — 탕"** 감각을 살리기 위해 해머 코킹(`hammer_cock`)과 발사(`revolver_fire`, `charged_fire`)는 **별도 파일로 생성해 게임 로직에서 이어 붙이는 구조**를 권장한다.

### 가장 먼저 다시 만들 소리 5개 (우선순위 추천)

| 순위 | 대상 파일 (이벤트) | 시급한 이유 (실측 근거) | 핵심 개선 방향 |
|---:|---|---|---|
| 1 | `revolver_fire_1.mp3`, `revolver_fire_2.mp3` (리볼버 발사) | 게임에서 가장 많이 듣는 주력음인데 유효 길이 **59ms / 129ms**, 저역(<250 Hz)이 중역보다 **9.2 dB 낮아** 나무 장난감 소리처럼 들림 | `woody pop` 제거 → 날카로운 크랙 + .45 구경 묵직한 저역 펀치 + 짧은 광야 꼬리(0.75~0.9초) |
| 2 | `hammer_cock.mp3` (신규 분리) + `charge_loop.mp3` (충전/코킹) | 사용자가 원한 **"철컥 — 탕"**의 "철컥"이 현재 없음. `charge_loop.mp3`는 피크 **-29.0 dBFS**, RMS **-45.4 dBFS**의 희미한 고역 잡음 | 싱글액션 리볼버의 선명한 금속 해머 코킹 "철컥" 원샷을 별도 제작해 충전 시작·조준 진입 시 즉시 재생 |
| 3 | `charged_fire.mp3` (충전 사격 발사) | 현재 파일 중 유일하게 저역(-26.7 dBFS)과 길이(546ms)가 살아 있으나, 2~6 kHz 크랙(-30.7 dBFS)과 서부극 특유의 협곡 에코가 부족함 | 스파게티 웨스턴 결투의 한 방처럼 **대포급 저역 펀치 + 찢어지는 크랙 + 0.6~0.8초 협곡 잔향**으로 격상 |
| 4 | `sniper_fire.mp3` (저격수 발사) | 유효 길이 **37ms**, 피크 **-26.0 dBFS**, RMS **-49.8 dBFS**, 크랙 대역 **-67.4 dBFS**로 사실상 무음에 가까움. BGM 없는 게임에서 치명적 위협 신호 소실 | `distant / soft` 제거 → 윈체스터/프론티어 소총 특유의 날카로운 고역 채찍 크랙 + 메아리 꼬리(1.0~1.2초) |
| 5 | `dynamite_blast.mp3` (다이너마이트 폭발) | 1.00초 파일 중 유효 구간이 **224ms**뿐이고 고역 크랙(-43.9 dBFS)이 없어 먹먹한 둔탁음("툭")에 그침 | 흑색화약 특유의 날카로운 초동 파열 + 묵직한 저역 폭압 + 자갈/흙 파편 낙하 + 협곡 울림(1.4~1.8초) |

> 후속 2차 개선 권장: `empty_click.mp3`(현재 `muted/dull` → 선명한 금속 공이치기 딸깍), `enemy_hit_1/2.mp3`(피크 -20.8/-28.5 dBFS → 또렷한 명중 피드백), `reload.mp3`(저역 -65.5 dBFS의 가벼운 틱 → 묵직한 강철 실린더/로딩 게이트 개폐음).

---

## 1. 현재 효과음 진단 (`SOUND-LOG.md` & 실측 분석)

### 1.1 프롬프트 표현 진단 — 왜 "소리가 없어 보이는가"

[SOUND-LOG.md](../../assets/audio/SOUND-LOG.md)에 기록된 `eleven_text_to_sound_v3` 프롬프트 원문은 전반적으로 **"방해되지 않게 작고 건조하게"** 억제하는 어휘로 채워져 있다. 인게임 BGM이 존재할 때 상정했던 "여백 남기기" 기조가 BGM 제거 이후에도 그대로 남아, 소리 자체가 비어 들리는 역효과를 냈다.

| 문제 표현 (프롬프트 원문 발췌) | 적용된 파일 | ElevenLabs 모델에 미치는 음향적 악영향 |
|---|---|---|
| `compact woody pop`, `hollow pop`, `bursting pop` | `revolver_fire_1/2`, `enemy_blast` | 총성(`gunshot/report/blast`)이 아니라 **코르크 마개·나무 장난감·목탁** 같은 좁은 중역대 "톡" 소리로 생성됨 |
| `tiny dry metal tail`, `short dusty decay`, `fast dry decay`, `brief` | `revolver_fire_1/2`, `charged_fire`, `dynamite_blast`, `enemy_hit_1/2` | 총성의 위압감을 만드는 **공간 반향과 잔향 꼬리를 0.05~0.2초 만에 강제 절단**함 |
| `muted`, `dull`, `padded`, `soft`, `restrained`, `distant` | `empty_click`, `reload`, `enemy_hit_1/2`, `sniper_fire`, `charge_loop` | 트랜지언트(초동 타격감)를 뭉개고 출력 레벨 자체를 **-16 ~ -29 dBFS**까지 떨어뜨림 |
| `duration_seconds=0.5` 하드캡 + `prompt_influence=0.55` | 리볼버·빈 탄창·적 피격 등 다수 | ElevenLabs 공식 가이드는 단발 임팩트에 `Auto` 또는 충분한 꼬리 길이를 권장하며 `prompt_influence` 기본값은 `0.3`이다. `0.5초` 제한과 높은 `0.55`가 합쳐져 `compact/tiny`가 문자 그대로 극단화됨 |

### 1.2 실제 파일 음향 수치 실측 (`assets/audio/sfx/`)

`ffmpeg`로 디코딩한 모노 44.1 kHz 파형 기준, 전체 길이(`Dur`), `-35 dBFS` 이상 **유효 발음 구간 길이(`ActMs`)**, 샘플 피크(`Peak`), 전체 `RMS`, 유효 구간 `ActRMS`, 그리고 4개 주파수 대역별 에너지(저역 `<250 Hz`, 중역 `250~2k Hz`, 크랙 `2~6k Hz`, 고역 `>6k Hz`)를 측정했다.

| 파일명 | Dur(초) | ActMs(ms) | Peak(dBFS) | RMS(dBFS) | ActRMS(dBFS) | Low `<250` | Mid `250-2k` | Crack `2-6k` | Air `>6k` | 진단 핵심 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `revolver_fire_1.mp3` | 0.48 | **59** | -1.9 | -31.2 | -22.0 | **-43.7** | -34.5 | -35.3 | -41.4 | 59ms 초단발. 저역이 중역보다 9.2 dB 낮아 무게감 전무 |
| `revolver_fire_2.mp3` | 0.48 | **129** | -3.2 | -28.4 | -22.7 | -34.1 | -31.3 | -35.6 | -45.1 | 중역 위주 "톡" 소리. 크랙·고역·꼬리 모두 부족 |
| `charged_fire.mp3` | 0.80 | 546 | -1.1 | -22.4 | -20.8 | -26.7 | -25.9 | -30.7 | -38.3 | 현재 최선. 단, 크랙(2~6k)과 협곡 반향이 약해 답답함 |
| `charge_loop.mp3` | 1.00 | 416 | **-29.0** | **-45.4** | -42.5 | -60.4 | -65.7 | -54.5 | -46.1 | 사실상 들리지 않는 고역 잡음. 기계적 코킹감 부재 |
| `reload.mp3` | 1.20 | 644 | -5.4 | -38.3 | -35.6 | **-65.5** | -51.7 | -42.3 | -40.9 | 저·중역이 텅 비어 가벼운 플라스틱/바늘 소리 느낌 |
| `empty_click.mp3` | 0.48 | 61 | -5.7 | -35.1 | -26.2 | -47.4 | -36.0 | -43.7 | -55.5 | `muted/dull` 프롬프트로 금속성 선명함(2~6k) 결여 |
| `dynamite_throw.mp3` | 0.68 | 561 | **-25.7** | **-43.1** | -42.4 | -61.7 | -55.7 | -51.7 | -44.1 | 극저음량. 투척 풍절음과 심지 지글거림이 묻힘 |
| `dynamite_blast.mp3` | 1.00 | **224** | -2.3 | -27.3 | -20.8 | -28.2 | -35.1 | **-43.9** | -49.6 | 저역 쿵 한 번 후 224ms 만에 소멸. 파열·파편·잔향 없음 |
| `sniper_aim.mp3` | 0.68 | 329 | -16.6 | -36.0 | -33.0 | -52.9 | -38.5 | -40.0 | -53.4 | 음량 부족. 긴장감 있는 강철 공명/코킹 대비 약함 |
| `sniper_fire.mp3` | 0.72 | **37** | **-26.0** | **-49.8** | -38.0 | -52.9 | -52.9 | **-67.4** | -72.1 | 최악의 결함. 37ms 극소음 틱. +12 dB 증폭해도 총성 불가 |
| `bomber_fuse.mp3` | 1.00 | 1000 | -17.0 | -35.6 | -35.6 | -42.0 | -38.4 | -47.7 | -43.1 | 전체 레벨이 낮음(+5 dB 보정 의존) |
| `enemy_blast.mp3` | 0.84 | **45** | -18.2 | -41.6 | -29.7 | -42.6 | -48.9 | **-64.1** | -60.3 | 45ms 빈 팝. 폭발의 체감 위력 전무 |
| `enemy_hit_1.mp3` | 0.48 | 69 | **-20.8** | **-43.4** | -35.3 | -46.6 | -48.4 | -51.2 | -58.4 | 피크 -20.8 dBFS의 먹먹한 저음량. 명중 쾌감 부족 |
| `enemy_hit_2.mp3` | 0.48 | 41 | **-28.5** | **-48.8** | -39.1 | -50.3 | -55.0 | -60.9 | -70.7 | 피크 -28.5 dBFS. 1번과 편차 7.7 dB로 교대 재생 시 이질적 |

> **수치 요약:** `revolver_fire_1.mp3`는 피크(-1.9 dBFS)와 유효 RMS(-22.0 dBFS)의 차이(크레스트 팩터)가 20 dB 이상이고 59ms 만에 끝나버린다. 귀는 피크가 아니라 **초동 200~400ms의 에너지 밀도(RMS)와 저역·고역 균형**으로 "묵직함"을 인지하므로, 피크만 크고 짧게 꺼지는 소리는 필연적으로 "장난감 딱총"처럼 들린다.

---

## 2. 서부극 총소리의 구성 조사

### 2.1 무기·상황별 서부극 음향 구성

1. **리볼버 (Colt Single Action Army / Peacemaker 계열)**
   - **해머 코킹 ("철컥"):** 진품 Colt SAA의 해머를 끝까지 당길 때는 특유의 **4클릭 리듬("C-O-L-T")**이 난다 — ① 안전 노치(Safety) → ② 볼트 후퇴(Bolt Retraction) → ③ 하프콕/장전 노치(Half-Cock) → ④ 풀콕(Full-Cock). 서부극과 게임(*Red Dead Redemption 2*, *Hunt: Showdown*)에서는 이 강철 래칫과 메인스프링 장력음을 클로즈 마이킹으로 강조해, 발사 직전의 살벌한 긴장감을 각인한다.
   - **발사 ("탕"):** 싱글액션 리볼버는 흑색화약(또는 저압 카우보이 탄약)과 실린더-총열 사이 틈(cylinder gap) 때문에 현대 자동권총과 다른 3단 구성을 띤다.
     - **Crack (트랜지언트, 2~6 kHz):** 실린더 갭에서 터져 나오는 날카로운 고역 파열. 채찍질(whip-crack)이나 마른 나무판이 쪼개지는 듯한 즉각적 타격감.
     - **Boom (바디, 80~250 Hz + 중저역):** .45 Colt 구경의 가슴을 치는 묵직한 중저역 폭발. 영화에서는 대포·샷건의 저역이나 무거운 문 닫히는 소리를 압축·새추레이션해 겹친다.
     - **Tail (광야 메아리):** 마른 사막 협곡이나 목조 건물 벽을 때리고 돌아오는 슬랩백 딜레이(slapback delay)와 길게 흐르는 리버브 꼬리.
   - **도탄 (Ricochet "휘잉"):** 실제 도탄은 날카로운 지퍼음/초음속 스냅이지만, 서부극에서는 매달린 톱날·말굽·금속 스프링을 망치로 쳐서 피치를 변조한 금속성 하강/상승 휘파람("pew-zing")을 극적 구두점으로 사용한다.
   - **실린더 회전 · 탄피 배출 · 장전:** 로딩 게이트 딸깍 → 실린더 래칫이 또르르 돌아가는 소리 → 황동 탄피가 마른 흙/나무 바닥에 튕기는 금속음 → 게이트 닫히는 묵직한 강철 클랙.

2. **레버액션 소총 (Winchester 1873)**
   - **기계음:** 손가락 고리(레버)를 앞으로 밀고 다시 당겨 닫을 때 나는 선명한 2박자 강철음("철컥-착" / *clack-schnit*) + 황동 탄피가 약실에 물리는 슬라이드음.
   - **발사음:** 리볼버보다 총열이 길어 **초동 크랙이 훨씬 날카롭고 건조하며 직진성이 강함**. 이어서 먼 산과 협곡을 가로지르는 길고 얇은 울림 꼬리가 붙어 "원거리 저격"의 위협을 즉각 전달한다.

3. **더블배럴 산탄총 (Coach Gun)**
   - **기계음:** 총열이 경첩을 축으로 꺾이는 묵직한 브레이크오픈 스냅 → 탄피가 튀어 나가는 *zing/pop* → 총열을 세게 닫는 육중한 금속 충돌음(*heavy steel thunk*).
   - **발사음:** 리볼버보다 압도적으로 두터운 초저역(60~150 Hz) 폭압과 넓은 흑색화약 노이즈 블래스트, 그리고 굴러가는 듯한 묵직한 야외 반향.

4. **다이너마이트 폭발**
   - **투척·심지:** 왁스지 바스락거림 + 가까이서 녹음한 불꽃 심지(스파클러·연소 로프)의 거칠고 빠른 치이익(*sizzling crackle*).
   - **폭발:** 현대 SF·밀리터리식의 합성 서브베이스(sub-drop)가 아니라, **흑색화약의 날카로운 초동 파열(crack) + 묵직한 저역 폭압(boom) + 돌·자갈·흙·나무 파편이 쏟아지는 디브리(debris) + 협곡 반향**으로 구성한다.

### 2.2 사운드 디자인 레이어링 · 공간감 · 과장 기법

- **업계 표준 5층 레이어 구조:** 프로 게임/영화 사운드 디자인에서는 단일 원본 녹음을 그대로 쓰지 않고 **① Transient(초동 크랙) · ② Body(중저역 본체) · ③ Sub/LFE(초저역 펀치) · ④ Mechanical(해머·볼트·실린더 기계음) · ⑤ Tail(환경 반향·에코)**의 5개 층을 분리 가공해 합친다.
- **왜 영화·게임 총소리는 실제보다 크게 과장되는가 (심리음향적 거짓말):**
  - 실제 총성은 근거리에서 **140~160 dB**로 고통 역치(120~130 dB)를 넘지만, 극장/가정용 스피커의 안전 상한은 약 **105 dB**이다.
  - 게다가 실제 총을 야외에서 생녹음하면 마이크 클리핑이 생기거나 오히려 **얇고 맥없는 "딱(pop)" 소리**로 들린다.
  - 따라서 사운드 디자이너는 **수 ms의 마이크로 타이밍 오프셋**(모든 레이어를 0ms에 겹치면 위상 상쇄로 펀치가 죽음), **패럴렐 컴프레션**(꼬리와 바디의 RMS 밀도 상승), **테이프/튜브 새추레이션**(배음 추가로 체감 음량 극대화), **인위적 저역 펀치와 협곡 꼬리**를 더해 청자가 "위험하고 묵직하다"고 느끼는 **그럴듯한 과장(plausible lie)**을 만든다.

### 2.3 영화·게임 레퍼런스 및 출처

| 작품 / 자료 | 인상적인 장면 · 핵심 설계 포인트 | 출처 URL 및 핵심 인용 |
|---|---|---|
| **석양의 무법자 (1966) · 옛날 옛적 서부에서 (1968)** — 세르조 레오네 | 현장 무음 촬영 후 100% 후시 폴리로 제작. 3인 결투(Mexican standoff)와 기차역 오프닝에서 권총 소리를 대포처럼 압축·증폭하고, 사막 개활지에서도 도탄음("휘잉")을 극적 구두점으로 넣어 긴장감을 극대화함. 엔니오 모리코네의 음악과 총성·채찍·박차 소리가 타악기처럼 결합. | `https://theminiaturespage.com/boards/msg.asp?id=184346` · `https://en.wikipedia.org/wiki/Gonzalo_Gavira` — 스파게티 웨스턴의 극단적 후시 폴리·리버브 과장 및 도탄음 구두점 기법 분석 |
| **용서받지 못한 자 (1992)** & **오픈 레인지 (2003)** | 고전 할리우드의 가벼운 "팝콘 총성"에서 벗어나 현대 서부극 총성의 기준을 세움. *용서받지 못한 자*의 마지막 비 오는 살룬 총격전은 귀청을 찢는 크랙과 동굴 같은 실내 반향으로, *오픈 레인지*의 후반 30분 시가전은 묵직한 저역 충격파와 목조 건물 사이를 울리는 현실적 에코로 찬사받음. | `https://www.avsforum.com/threads/the-best-gun-sounds-ever-in-a-movie.1438207/page-2` — *Open Range* 후반 총격전의 저역 펀치와 야외 반향을 영화 사상 최고 총성 사례로 평가 |
| **Kill The Crows (2023, 5minlab)** | **본 게임의 직접 레퍼런스.** BGM보다 총성·리볼버 패닝·탄피 배출음·빈 탄창 딸깍 소리가 게임의 리듬을 지배함. | `https://blog.krafton.com/en/2023/08/21/diving-into-the-allure-of-revolver-an-interview-with-the-producer-of-kill-the-crows/` — 프로듀서 엄태윤 인터뷰: FPS 사운드 플레이처럼 오디오 큐가 생존과 직결되어 *"헤드셋 없이 플레이 테스트를 하면 훨씬 빨리 죽는다"*고 설명 |
| **Pro Sound Effects — FPS 총성 사운드 디자인 (Mark Kilborn)** | *Call of Duty* 사운드 디자이너 마크 킬본이 Reaper 템플릿에서 총성을 **Body · Transient · Sub · Mechanical · Tail**로 분리해 라우팅·EQ·새추레이션하는 표준 워크플로우 시연. | `https://blog.prosoundeffects.com/how-to-sound-design-first-person-shooter-gunshot-sound-effects-with-mark-kilborn` — *"Mark walks us through his weapons template in Reaper, where he goes through the several layers which make up gunshots; Body layer, Transient layer..."* |
| **A Sound Effect — 무기 사운드 구조 가이드** | 거의 모든 총기 사운드의 핵심 3축(본체·기계음·저역 펀치) 정의. | `https://www.asoundeffect.com/sci-fi-weapon-sound-design/` — *"The structure for designing almost any real gun can be summed up in the following main parts: Body – actual gunshot · Mechanics layer — magazine, safety switch, scope, trigger and bolt action sounds · Bass (Punch) — low-frequency layer to enhance a weapon."* |
| **ElevenLabs 공식 Sound Effects 프롬프팅 가이드** | `[광원/무기] + [재질/무게] + [동작/순서] + [공간/환경]` 구조, `impact / one-shot / foley` 같은 전문 용어 사용, 복잡한 사운드는 **개별 스템으로 나눠 생성 후 조합** 권장, 기본 `prompt_influence ≈ 0.3`. | `https://elevenlabs.io/docs/overview/capabilities/sound-effects` · `https://elevenlabs.io/docs/help-center/product/core-capabilities/sound-effects/how-do-i-prompt-for-sound-effects` |

---

## 3. 게임용 사운드 처방 및 ElevenLabs 프롬프트 초안

### 3.1 공통 ElevenLabs 생성 · Godot 재생 원칙

1. **금지어:** `compact`, `tiny`, `woody pop`, `hollow pop`, `muted`, `padded`, `soft`, `restrained`, `distant`(적 저격수에도 사용 금지 — 대신 고역 크랙이 선명한 야외 총성으로 생성 후 게임에서 볼륨/필터로 거리감 조절).
2. **생성 파라미터 권장:**
   - 모델: `eleven_text_to_sound_v3`
   - `prompt_influence`: **`0.35 ~ 0.45`** (기존 `0.55`에서 낮춰 자연스러운 어택과 배음 확보)
   - `duration_seconds`: 단발 0.5초 하드캡 금지 → 아래 표의 권장 길이(0.75~1.8초) 또는 `Auto` 사용
   - 후보 생성 후 피크가 `-6 dBFS` 미만이면 채택하지 않고 재생성, 최종 채택 파일은 `-1 ~ -2 dBFS` 기준으로 정규화(또는 Godot 버스/재생기에서 일관 관리)
3. **반복 피로 방지(BGM 없는 게임 기준):**
   - 연사되는 소리(`revolver_fire`, `enemy_hit`)는 **3~4종 변형 라운드 로빈 + 매 재생 시 피치 ±3~4%(0.96~1.04) 미세 랜덤화**.
   - **꼬리(Tail) 전략:** 파일 자체에 2초짜리 긴 리버브를 구우면 연사 시 소리가 뭉개져 피로해진다. 파일에는 **0.35~0.55초의 선명한 짧은 슬랩백/야외 꼬리**만 담고, Godot의 `SFX` 버스에 아주 옅은 `AudioEffectReverb`(wet 0.08~0.14)를 걸거나, 동시 발음 시 이전 리볼버 채널을 부드럽게 감쇠(voice stealing / polyphony 3~4 제한)한다.

### 3.2 이벤트별 상세 처방 표

| 게임 이벤트 | 들려야 할 구성 요소 (시간축) | 권장 길이 · 반복 피로 방지 | ElevenLabs 영어 프롬프트 초안 (2종) | 단일 vs 분리 조합 권장 |
|---|---|---|---|---|
| **1. 리볼버 발사** (`revolver_fire_1~3`) | `0.00s` 날카로운 금속·화약 **Crack**(2~6 kHz) + `0.01s` 묵직한 .45 구경 **Boom**(100~250 Hz) → `0.15~0.75s` 마른 사막 협곡 슬랩백 에코 꼬리 | **0.80~0.95초** (실제 발음 0.5~0.7초). 3~4종 변형 + 피치 ±4% 랜덤 + 동시 발음 3~4 제한으로 꼬리 겹침 방지 | **A:** `Loud close-miked .45 caliber Western single-action revolver gunshot, sharp whip-like muzzle crack layered over a punchy low-end boom, followed by a crisp open desert canyon slapback echo, cinematic western foley one-shot.`<br>**B:** `Heavy cowboy revolver firearm report fired outdoors in a dusty frontier town, aggressive high-frequency snap and weighty chest-thumping black powder blast decaying into a short dry canyon tail, raw punchy gunshot.` | **분리 조합 권장:** 발사음은 순수 "탕"만 만들고, 코킹("철컥")은 별도 파일로 분리. (추후 탄피/도탄 레이어도 선택적 얹기 가능) |
| **2. 충전 사격 발사** (`charged_fire`) | `0.00s` 초강력 채찍 **Crack** + `0.01s` 대포급 **Sub-Boom**(60~200 Hz) + 미세한 강철 총신 울림 → `0.25~1.30s` 웅장한 서부 협곡 메아리 꼬리 | **1.30~1.50초**. 발사 빈도가 낮아 피로도가 적으므로 꼬리를 넉넉히 두어 "결투의 한 방" 쾌감 극대화 | **A:** `Massive cinematic spaghetti western heavy revolver blast, thunderous deep low-end cannon punch and razor-sharp explosive crack, rolling open canyon reverb echo tail, dramatic duel finisher gunshot one-shot.`<br>**B:** `Powerful overcharged .44 magnum frontier revolver shot outdoors, deafening high-energy muzzle snap with deep sub-bass body thump and a long gritty desert valley echo fading naturally.` | **분리 조합 권장:** `hammer_cock` → `charged_fire` 순서로 이어 붙이기. 명중 시 짧은 금속 도탄/피격음 겹침 가능 |
| **3. 해머 코킹 / 충전 시작** (`hammer_cock` 신규 + `charge_loop` 개편) | **[코킹 원샷]** `0.00~0.22s` Colt SAA 특유의 뚜렷한 강철 **4클릭("철-컥")** + 스프링 잠금음<br>**[충전 유지 루프]** 아주 절제된 팽팽한 강철 장력음/건조한 바람 긴장음(발사를 방해하지 않는 수준) | **코킹: 0.35~0.45초** (유효 0.15~0.25초) / **루프: 1.0~1.5초**. 코킹은 피치 ±2% 미세 변형, 루프는 -16 dBFS 이하로 낮춰 귀 피로 차단 | **A (코킹 원샷):** `Crisp close-up mechanical sound of cocking a heavy steel single-action Western revolver hammer, four distinct sharp metallic clicks locking tightly into place, clean dry foley one-shot.`<br>**B (코킹 원샷):** `Heavy iron cowboy revolver hammer pulled back to full cock, taut metallic ratchet click-clack with solid steel spring snap, close studio foley recording.` | **반드시 분리 권장:** 충전 버튼 누르는 즉시 `hammer_cock` 재생 → 유지 중 옅은 `charge_loop` → 발사 시 루프 즉시 컷 + `charged_fire` 재생 (**"철컥 — 탕"** 완성) |
| **4. 재장전** (`reload`) | `0.00s` 로딩 게이트 열림("딸깍") → `0.15~0.65s` 묵직한 강철 실린더 래칫 회전 + 황동 탄약 삽입("찰칵·찰칵") → `0.85~1.15s` 실린더/게이트 닫히는 단단한 금속 "철컥" | **1.10~1.30초**. 리볼버 재장전 애니메이션 길이에 맞춰 1회 완결. 중저역 금속 몸통을 살려 가볍지 않게 구성 | **A:** `Tactile close-up Western revolver reload foley, metallic loading gate flip open, crisp steel cylinder ratchet spin with brass cartridges clicking into chambers, finishing with a heavy solid steel latch snap shut.`<br>**B:** `Heavy antique single-action revolver reload sequence, crisp metallic clicks of spinning steel cylinder and seating brass shells, ending in a decisive loud iron lock clack, clean close foley.` | **단일 파일 권장** (현재 1.2초 단일 장전 구조 유지). 단, 추후 한 발씩 장전하는 기믹이 생기면 `shell_insert` + `cylinder_close` 분리 |
| **5. 탄 없음 딸깍** (`empty_click`) | `0.00s` 강철 해머가 빈 약실을 때리는 날카롭고 차가운 금속 **Click-Clack** (2~6 kHz 또렷, 0.12초 내 깔끔한 종료) | **0.35~0.45초** (유효 80~120ms). 탄이 비어 연타할 수 있으므로 고역 치찰음(>8 kHz)은 과하지 않게, 대신 중·고역 금속 타격음은 선명하게 | **A:** `Sharp close-up dry fire click of an empty Western steel revolver, crisp metallic hammer strike against an empty chamber with a cold resonant iron clack, clean one-shot foley.`<br>**B:** `Loud unmistakable empty revolver trigger pull, hard metallic hammer snap and brief hollow steel ring, close dry foley sound effect.` | **단일 파일 권장** (피치 ±3% 랜덤으로 연타 시 기계감 완화) |
| **6. 다이너마이트 투척 · 폭발** (`dynamite_throw`, `dynamite_blast`) | **[투척]** `0.00~0.55s` 묵직한 투척 풍절음(whoosh) + 거칠게 타오르는 심지 치이익(sizzle)<br>**[폭발]** `0.00s` 날카로운 흑색화약 초동 **Crack** + `0.02s` 묵직한 **Boom** → `0.20~1.40s` 흙·자갈 파편 낙하 + 협곡 메아리 | **투척: 0.65~0.80초** / **폭발: 1.50~1.80초**. 사용 빈도가 낮은 특수 무기이므로 폭발의 다이내믹과 파편 꼬리를 충분히 확보 | **A (투척):** `Fast heavy arm throw whoosh passing close by with a loud gritty burning dynamite fuse sizzle and crackling sparks, crisp western action foley.`<br>**B (투척):** `Lit stick of dynamite hurled through dusty air, brisk cloth-and-air whoosh paired with sharp hissing black powder fuse sparks.`<br>**A (폭발):** `Massive Western dynamite black powder explosion outdoors, sharp concussive crack and deep earth-shaking boom, followed by showering rocks, dirt debris and a rolling canyon echo.`<br>**B (폭발):** `Heavy frontier dynamite stick detonation in a dry desert gully, explosive high-energy blast with punchy low-end shockwave, scattering gravel rubble and a wide open-air reverb tail.` | **투척 / 폭발 2파일 분리 유지** (현재 구조 동일). 폭발 시 심지 루프가 있다면 즉시 정지 |
| **7. 저격수 발사** (`sniper_fire`) | `0.00s` 윈체스터/프론티어 장총 특유의 찢어지는 듯한 **고역 채찍 Crack**(3~7 kHz) + `0.01s` 단단한 중저역 소총 **Report** → `0.20~1.15s` 협곡을 울리는 길고 날카로운 반향 | **1.10~1.30초**. 플레이어 리볼버와 음색이 확실히 구분되어야 하므로(더 얇고 날카로운 고역 크랙 + 긴 꼬리) 피로보다 **위협 인지력** 최우선 | **A:** `Sharp loud frontier lever-action rifle gunshot fired across an open canyon, piercing supersonic whip-crack transient and tight powerful rifle report followed by a long echoing valley tail.`<br>**B:** `High-powered Western Winchester rifle shot outdoors, crisp biting high-frequency crack and resonant gun blast echoing sharply off distant rocky cliffs, clean cinematic gunshot.` | **분리 조합 권장:** 기존 `sniper_aim`(조준 경고 — 레버 코킹/금속 긴장음) → `sniper_fire` 연계 |
| **8. 적 폭발** (`enemy_blast`) | `0.00s` 화약 주머니가 터지는 날카로운 **Burst Crack** + 중간 체급의 **Thump/Boom** → `0.15~0.85s` 건조한 파편 흩어짐 + 짧은 야외 꼬리 (플레이어 다이너마이트보다 한 체급 작고 고역이 거칠게) | **0.90~1.10초**. 다수 폭탄병이 연쇄 폭발할 수 있으므로 플레이어 다이너마이트보다 저역 꼬리를 짧게(0.6초 이내) 정리 | **A:** `Punchy medium black powder satchel explosion outdoors, sharp explosive crack with solid low-mid blast thump and a quick burst of dry dirt and debris scatter, brief open-air tail.`<br>**B:** `Sharp volatile frontier bomb detonation, loud concussive powder burst with gritty shrapnel spray and short dry desert echo, one-shot game explosion.` | **분리 유지:** `bomber_fuse` → `enemy_blast` 연계 |
| **9. 적 피격** (`enemy_hit_1~2`) | `0.00s` 탄환이 두꺼운 코트·가죽·육체에 박히는 선명한 **Impact Snap + 저중역 Thud**(150~800 Hz + 2~4 kHz 어택) → `0.08~0.18s` 깔끔한 종료 | **0.30~0.40초** (유효 80~150ms). 가장 자주 재생되므로 꼬리 없이 짧고 단단하게, 2~3종 변형 + 피치 ±5% 랜덤 적용 | **A:** `Crisp punchy bullet impact hitting heavy leather coat and flesh, sharp kinetic smack transient with a solid low-mid thud, tight clean decay, western gunfight foley one-shot.`<br>**B:** `Hard western gunshot hit impact on a rugged target, decisive dry crack and weighty body thwack with immediate clean cutoff, tactile game hit feedback.` | **단일 파일(2~3종 변형) 권장.** 치명타/사망 시 `enemy_down`과 자연스럽게 겹치도록 저역 꼬리 배제 |

---

## 4. 참고용 무료 총기 효과음 라이브러리 목록 (CC0 및 상업 무료)

> 본 목록은 참고용 URL과 라이선스만 정리했으며 파일을 다운로드하지 않았다. ElevenLabs 생성 음원의 레퍼런스 청취 또는 기계음(코킹·실린더·탄피) 보강 소재로 검토할 수 있다.

| 라이브러리 / 플랫폼 | URL | 라이선스 | 특징 및 활용 참고 |
|---|---|---|---|
| **Free Firearm Sound Library** (Still North Media / Ben Jaszczak, GitHub 미러) | `https://github.com/buddingmonkey/FreeFirearmsSFXLibrary` | **CC0 1.0** (퍼블릭 도메인, 저작자 표시 불필요) | 2014년 킥스타터로 제작된 무료 총기 라이브러리. 무가공 마스터 트랙(레이어링용)과 즉시 사용 가능한 가공본, 장전·드라이파이어·기계음 및 메타데이터 시트 포함 |
| **Freesound.org** (CC0 필터 검색) | `https://freesound.org` | **CC0 1.0** (검색 시 반드시 `Creative Commons 0` 필터 적용) | 권총 발사, 샷건, 해머 코킹, 탄피 낙하 등 개별 폴리 녹음이 방대함. 파일별 라이선스(CC0 vs CC-BY) 개별 확인 필수 |
| **OpenGameArt.org** (CC0 필터 검색) | `https://opengameart.org` | **CC0** / CC-BY (항목별 표기 확인) | 인디 게임용으로 컷 편집된 총기·폭발·재장전 팩 다수. 검색 시 라이선스 `CC0` 필터 적용 |
| **Sonniss Game Audio GDC Bundles** | `https://sonniss.com/gameaudiogdc` | **상업적 로열티 프리** (저작자 표시 불필요, **CC0 아님** — 재배포·AI 학습 금지) | 매년 GDC 기념으로 배포되는 수십 GB 규모 상용 프로 라이브러리 일부. 고품질 야외 총성·폭발·금속 폴리가 포함되나 오픈소스 라이선스 재배포 불가 조건 유의 |
