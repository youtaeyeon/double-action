# T-20261130-38 입력 잠금·효과음 검증

Godot 4.7.2, 메뉴 통과, 기본 시드 7, 고정 30 FPS, Dummy 오디오 출력. 시간은 카드가 열린 뒤 경과한 초다. 1인의 chosen 두 번째 슬롯 99는 사용하지 않는 슬롯이며, -1은 미선택이다.

| 모드 | 전체 승인 수 | 0.6초 미만 승인 | 적 피격 재생 | 적 사망 재생 | 피격·사망 재생 시각 중복 | ERROR |
|---|---:|---:|---:|---:|---:|---:|
| 1p | 29 | 0 | 103 | 135 | 0 | 0 |
| 2p | 80 | 0 | 126 | 181 | 0 | 0 |

두 번째 레벨업에서는 공격 버튼을 누른 상태로 진입한 뒤, 잠금 중 카드 위에서 좌클릭을 뗐다 다시 누르고 숫자키도 입력했다. 0.70초 이후의 check는 그 좌클릭을 계속 누른 상태다. 이후 봇이 버튼을 떼고 새로 클릭했다. 2인에서는 P1 숫자키 승인이 먼저, P2 클릭 승인이 다음이다. 효과음 재생 시각은 로그 정밀도 0.01초로 비교했다.

## 1p 두 번째 레벨업

~~~text
LEVELUP_LOCK open n=2 left=true right=true
LEVELUP_LOCK blocked_click age=0.233 chosen=[-1, 99]
LEVELUP_LOCK blocked_digit age=0.233 chosen=[-1, 99]
LEVELUP_LOCK check n=2 left_held=true chosen=[-1, 99]
LEVELUP_LOCK accepted n=2 player=1 age=1.033
~~~

## 2p 두 번째 레벨업

~~~text
LEVELUP_LOCK open n=2 left=true right=false
LEVELUP_LOCK blocked_click age=0.233 chosen=[-1, -1]
LEVELUP_LOCK blocked_digit age=0.233 chosen=[-1, -1]
LEVELUP_LOCK check n=2 left_held=true chosen=[-1, -1]
LEVELUP_LOCK accepted n=2 player=1 age=1.033
LEVELUP_LOCK accepted n=2 player=2 age=1.100
~~~
