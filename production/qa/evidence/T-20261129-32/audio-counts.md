# T-20261129-32 오디오 재생 검증

Godot 4.7.2, 기본 시드 7, 30 FPS 고정, Dummy 오디오 출력. 두 런 모두 메뉴·캐릭터·무기 선택을 거쳐 181초에 종료했다. 표는 동시 재생 상한·최소 간격·거리 제한을 통과해 AudioStreamPlayer.play()를 호출한 횟수다. 루프는 시작 횟수만 센다.

| 음원 | 1인 | 2인 |
|---|---:|---:|
| menu_1 | 1 | 1 |
| bomber_fuse | 10 | 4 |
| card_select | 29 | 39 |
| charge_loop | 80 | 73 |
| charged_fire | 48 | 49 |
| charger_warn | 26 | 19 |
| dash | 16 | 8 |
| dynamite_blast | 54 | 59 |
| dynamite_throw | 64 | 66 |
| empty_click | 42 | 47 |
| enemy_blast | 5 | 1 |
| enemy_down | 135 | 176 |
| enemy_hit_1 | 106 | 136 |
| enemy_hit_2 | 106 | 135 |
| knife_slash | 55 | 68 |
| level_up | 27 | 36 |
| low_heart_loop | 22 | 11 |
| menu_move | 1 | 2 |
| menu_select | 2 | 2 |
| player_hit | 31 | 14 |
| reload | 36 | 43 |
| revolver_fire_1 | 40 | 48 |
| revolver_fire_2 | 39 | 48 |
| sniper_aim | 56 | 63 |
| sniper_fire | 56 | 60 |
| xp_pickup | 141 | 175 |

각 모드 ERROR 0건. 별도 헤드리스 검사에서 Music 버스의 메뉴 반복, 게임 시작 페이드 후 정지, 메뉴 복귀 재생, SFX 버스의 충전·마지막 하트 루프와 레벨업·사망 시 정지를 확인했다. 스피커 청취와 메뉴 음악의 반복 접합부는 미검증이다.
