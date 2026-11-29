# Godot 2인 협동게임 개발 계획

2026-11-28 · 유태연

## 결정 사항 요약

서부 배경 서바이벌 로그라이크를 Godot 4로 만들고, 한 명이 호스트가 되는 리슨 서버 방식으로 간다. 매칭은 방 코드와 친구 초대부터 시작하고, 픽셀 에셋은 무료 로컬 도구인 pixelfx와 SpriteKiln을 쓴다.

| 항목 | 결정 |
| --- | --- |
| 엔진 | Godot 4 (내장 High-level Multiplayer API) |
| 네트워크 구조 | 호스트-클라이언트(리슨 서버), 호스트 peer id = 1 |
| 매칭 | 방 코드 → 친구 초대 → 유저가 늘면 자동 매칭 |
| 인터넷 연결(NAT) | Steam 출시면 GodotSteam, 아니면 noray, UPnP는 보조 |
| 권한 분담 | 한 캐릭터를 둘이 나눔: 몸통(이동)은 이동 담당, 총(조준)은 조준 담당, 적·명중·레벨업·난수는 호스트 |
| 끊김 대응 | 호스트 마이그레이션 없음, 체크포인트 저장으로 재개 |
| 이펙트 에셋 | pixelfx (MIT, API 키 불필요) |
| 캐릭터 에셋 | SpriteKiln (MIT, 8방향/측면, Godot 내보내기) |

## 매칭 방식

협동게임은 친구끼리 하는 경우가 많아 방 코드가 가장 먼저다. 실력보다 핑, 진행도, 언어가 매칭 기준이다.

| 순서 | 방식 | 동작 | 비고 |
| --- | --- | --- | --- |
| 1 | 방 코드 | 호스트가 방을 만들면 코드 발급, 게스트가 입력 | 구현이 가장 쉽다 |
| 2 | 친구 초대 | 플랫폼 친구 목록에서 바로 초대 | Steam이면 거의 공짜 |
| 3 | 로비(방 목록) | 열린 방을 보고 골라 들어감 | 스테이지·난이도·언어 필터 |
| 4 | 자동 매칭 | 대기열에서 조건이 맞는 2명을 짝지음 | 동접자가 적으면 대기열이 비어 매칭이 안 됨 |

자동 매칭을 만들 때는 오래 기다릴수록 조건을 넓힌다. 예를 들어 지역을 30초 뒤 인접 지역까지 허용한다. 직접 만든다면 WebSocket 서버와 Redis 지역별 대기열로 충분하고, 수락 확인과 중복 매칭 방지가 핵심이다.

## 네트워크 구조

호스트의 게임이 서버 역할까지 하고, 게스트는 거기에 접속한다. 캐릭터 하나를 둘이 나눠 조종하므로, 몸통과 총의 권한을 각 담당자에게 따로 줘서 둘 다 조작 지연이 없게 한다. 누가 이동을 맡을지는 로비에서 고를 수 있다.

![리슨 서버 구조 · 호스트 1, 게스트 1](images/network-structure.png)

| 대상 | 권한(authority) | 이유 |
| --- | --- | --- |
| 캐릭터 몸통 (이동, 위치) | 이동 담당 | 이동 담당이 입력 지연 없이 움직임 |
| 캐릭터 총 (조준 각도, 사격 입력) | 조준 담당 | 조준 담당이 입력 지연 없이 겨눔 |
| 탄환 생성과 명중, 적, 경험치 | 호스트 | 두 화면이 어긋나지 않게 기준을 하나로 |
| 레벨업 결과, 특성 적용, 난수 | 호스트 | 결과가 갈리면 안 되는 것들 |

게스트는 상태를 직접 바꾸지 않고 호스트에게 RPC로 요청한다. 호스트가 판정한 결과를 둘 다에게 반영한다.

```gdscript
# 역할: 솔로면 둘 다 1(호스트), 2인이면 이동·조준을 나눠 배정
var mover_id := 1
var aimer_id := 1

func host_game():
    var peer = ENetMultiplayerPeer.new()
    peer.create_server(7777, 1)  # 게스트 1명
    multiplayer.multiplayer_peer = peer
    multiplayer.peer_connected.connect(_on_guest_joined)

func join_game(ip: String):
    var peer = ENetMultiplayerPeer.new()
    peer.create_client(ip, 7777)
    multiplayer.multiplayer_peer = peer

func _on_guest_joined(id: int):
    aimer_id = id  # 예: 게스트가 조준 담당 (로비에서 바꿀 수 있음)
    setup_roles.rpc(mover_id, aimer_id)

@rpc("authority", "call_local", "reliable")
func setup_roles(mover: int, aimer: int):
    $Gunslinger.set_multiplayer_authority(mover)  # 몸통 전체를 이동 담당에게
    $Gunslinger/Gun.set_multiplayer_authority(aimer)  # 그다음 총만 조준 담당에게

# Gunslinger.gd (몸통): 이동 담당만 입력 처리
func _physics_process(delta):
    if not is_multiplayer_authority():
        return  # 위치는 MultiplayerSynchronizer가 받아옴
    velocity = Input.get_vector("left", "right", "up", "down") * speed
    move_and_slide()

# Gun.gd (총): 조준 담당만 입력 처리
func _process(delta):
    if not is_multiplayer_authority():
        return  # 조준 각도는 Synchronizer가 받아옴
    look_at(get_global_mouse_position())
    if Input.is_action_pressed("fire"):
        request_fire.rpc_id(1, global_rotation)

@rpc("any_peer", "call_local", "reliable")
func request_fire(angle: float):
    if not multiplayer.is_server():
        return
    # 호스트가 연사 속도를 확인하고 탄환 생성, 명중 판정
```

## 인터넷 연결 (NAT)

같은 와이파이에서는 ENet으로 바로 되지만, 친구 집과 연결하려면 공유기(NAT)를 뚫어야 한다. 출시 플랫폼에 따라 하나를 고른다.

| 방법 | 언제 | 방식 | 비용 |
| --- | --- | --- | --- |
| GodotSteam (`SteamMultiplayerPeer`) | Steam 출시 | ENet만 교체, 로비 ID·친구 초대로 접속, Steam 릴레이가 NAT 처리 | 거의 없음 |
| noray (+ netfox) | Steam 외 | 방 코드 발급 → NAT 펀칭, 실패 시 릴레이 | noray 서버 1대 |
| UPnP (Godot 내장 `UPNP`) | 보조 수단 | 호스트 공유기 포트 자동 개방 | 무료, 공유기에 따라 실패 |

## 연결 끊김과 세이브

호스트가 나가면 게임은 끝나고, 체크포인트에서 다시 이어서 한다. 호스트 마이그레이션은 2인 게임에서 구현 대비 효과가 적어 만들지 않는다.

- **호스트 이탈**: `multiplayer.server_disconnected`에서 안내를 띄우고 메뉴로 보낸다. 체크포인트를 자주 저장해 둔다.
- **게스트 이탈**: 호스트 게임을 일시정지하고 재접속을 기다린다(예: 60초). 다시 들어오면 원래 역할을 돌려주고, 끝내 돌아오지 않으면 호스트가 이동과 조준을 모두 맡아 1인으로 이어간다.
- **세이브 기준**: 진행도는 호스트 세이브를 기준으로 한다.
- **매칭 단계 예외**: 자동 매칭을 넣으면 수락 확인, 대기 중 이탈 시 대기열 제거도 처리한다.

## 픽셀 에셋 도구

이펙트는 [pixelfx](https://github.com/patch-gg/pixelfx), 캐릭터는 [SpriteKiln](https://github.com/LucasJRamos/spritekiln)으로 만든다. 둘 다 MIT 라이선스에 API 키 없이 로컬에서 돌아가고, 같은 결과가 다시 나와 두 캐릭터의 그림체를 맞추기 쉽다.

- **pixelfx**: 불·폭발·마법·피격·UI·아이템 등 이펙트 244종과 새 이펙트를 만드는 Claude Code 스킬. 스프라이트시트로 내보낸다.
- **SpriteKiln**: YAML로 정의한 3D 모델을 8방향(쿼터뷰) 또는 측면 픽셀 스프라이트로 렌더링한다. Claude가 YAML을 작성하고, 노멀맵·이벤트 프레임까지 Godot으로 내보낸다. Python만 있으면 된다.

아래는 조사한 전체 Top 10이다. 스타 수는 2026-11-28 기준이고, Claude용 스킬이나 플러그인이 실제로 들어 있는 것만 넣었다.

| # | 저장소 | 스타 | 하는 일 | 필요한 것 |
| --- | --- | --- | --- | --- |
| 1 | [patch-gg/pixelfx](https://github.com/patch-gg/pixelfx) | 9,687 | 픽셀 이펙트 244종 + 제작 스킬 | 없음 |
| 2 | [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 6,046 | 그림 한 장 → 동작별 스프라이트·맵 | 이미지·영상 모델 |
| 3 | [aldegad/sprite-gen](https://github.com/aldegad/sprite-gen) | 4,348 | 일관성 유지 아틀라스·루프 생성 | 이미지·영상 모델, ffmpeg |
| 4 | [danielwh2/sprite-stacking](https://github.com/danielwh2/sprite-stacking) | 1,106 | 4방향 그림 → 회전형 가짜 3D 스프라이트 | Python |
| 5 | [with-pebbly/aseprite-ai-artist](https://github.com/with-pebbly/aseprite-ai-artist) | 756 | Aseprite 창에서 직접 드로잉 | Aseprite (유료) |
| 6 | [willibrandon/pixel-plugin](https://github.com/willibrandon/pixel-plugin) | 435 | 자연어로 Aseprite 픽셀아트·애니 | Aseprite |
| 7 | [mankidev/codixel](https://github.com/mankidev/codixel) | 279 | 참고 이미지 픽셀화 + 뼈대 애니 작업법 | 참고 이미지 |
| 8 | [LucasJRamos/spritekiln](https://github.com/LucasJRamos/spritekiln) | 184 | 3D 모델 → 8방향/측면 스프라이트 | Python |
| 9 | [gary149/h3-game-sprites](https://github.com/gary149/h3-game-sprites) | 153 | AI 영상 → 스프라이트시트 | 영상 모델 API (유료) |
| 10 | [skulitom/Pixelbolt](https://github.com/skulitom/Pixelbolt) | 149 | JSON 레시피 → 스프라이트·타일·이펙트 | Node.js |

외부 모델로 그림을 생성하는 2·3·9위를 출시작에 쓸 때는 해당 모델의 상업적 이용 약관을 따로 확인한다.

## 진행 순서

같은 와이파이에서 둘이 동기화되는 것까지 먼저 완성하고, 연결·매칭은 그 뒤에 교체한다.

1. 로컬 ENet으로 한 캐릭터의 이동(P1)과 조준(P2) 동기화 (MultiplayerSpawner/Synchronizer)
2. 권한 분담 적용: 탄환 명중·적·레벨업을 호스트가 처리, 게스트는 RPC 요청
3. SpriteKiln으로 총잡이 스프라이트, pixelfx로 핵심 이펙트 제작
4. 끊김 처리와 체크포인트 저장
5. 출시 플랫폼에 맞춰 GodotSteam 또는 noray로 연결 교체
6. 방 코드 → 친구 초대 → (유저가 늘면) 자동 매칭

**아직 정할 것**

- [ ] 출시 플랫폼: Steam인가, 그 외인가 (GodotSteam과 noray 중 선택이 여기서 갈림)
- [ ] 시점: 쿼터뷰 8방향인가, 측면인가 (SpriteKiln 렌더 모드)
- [ ] 게스트도 자기 진행도(해금 요소 등)를 저장할지
