# T-20261202-44 봇 검증 로그 (--options-test, 창 모드)

run1 1인 → run2 2인 순서. run2의 loaded 값 = run1 마지막 saved 값 (재시작 후 유지). 봇 전용 파일 user://settings_autotest.cfg.
전체 0은 앞선 실행(실제 마우스가 봇 창에 들어가 값이 바뀜, 이후 봇 실행은 실제 입력 무시)에서 남은 값 — 음소거 표시 확인용으로 둠.

## run1-1p
```
OPTIONS loaded path=user://settings_autotest.cfg found=true master=0(-80.0dB,mute) music=40(-8.0dB) sfx=90(-0.9dB)
OPTIONS open from=menu
OPTIONS bot before master=0(-80.0dB,mute) music=40(-8.0dB) sfx=90(-0.9dB)
OPTIONS saved ok=true master=0(-80.0dB,mute) music=40(-8.0dB) sfx=90(-0.9dB)
OPTIONS saved ok=true master=0(-80.0dB,mute) music=35(-9.1dB) sfx=90(-0.9dB)
OPTIONS saved ok=true master=0(-80.0dB,mute) music=35(-9.1dB) sfx=95(-0.4dB)
OPTIONS saved ok=true master=0(-80.0dB,mute) music=40(-8.0dB) sfx=95(-0.4dB)
OPTIONS bot after master=0(-80.0dB,mute) music=40(-8.0dB) sfx=95(-0.4dB)
OPTIONS saved ok=true master=0(-80.0dB,mute) music=40(-8.0dB) sfx=95(-0.4dB)
PAUSE bot presses Esc t=20.001
PAUSE on t=20.001
OPTIONS open from=pause
OPTIONS saved ok=true master=0(-80.0dB,mute) music=40(-8.0dB) sfx=95(-0.4dB)
PAUSE frozen=true run_time 20.001 -> 20.001 enemy0 moved=0.000 (real 1.62s paused)
PAUSE off t=20.001
RUN mode=1p time=181.0 level=31 kills=707
```

## run2-2p
```
OPTIONS loaded path=user://settings_autotest.cfg found=true master=0(-80.0dB,mute) music=40(-8.0dB) sfx=95(-0.4dB)
OPTIONS open from=menu
OPTIONS bot before master=0(-80.0dB,mute) music=40(-8.0dB) sfx=95(-0.4dB)
OPTIONS saved ok=true master=0(-80.0dB,mute) music=40(-8.0dB) sfx=95(-0.4dB)
OPTIONS saved ok=true master=0(-80.0dB,mute) music=35(-9.1dB) sfx=95(-0.4dB)
OPTIONS saved ok=true master=0(-80.0dB,mute) music=35(-9.1dB) sfx=100(0.0dB)
OPTIONS saved ok=true master=0(-80.0dB,mute) music=40(-8.0dB) sfx=100(0.0dB)
OPTIONS bot after master=0(-80.0dB,mute) music=40(-8.0dB) sfx=100(0.0dB)
OPTIONS saved ok=true master=0(-80.0dB,mute) music=40(-8.0dB) sfx=100(0.0dB)
PAUSE bot presses Esc t=20.015
PAUSE on t=20.015
OPTIONS open from=pause
OPTIONS saved ok=true master=0(-80.0dB,mute) music=40(-8.0dB) sfx=100(0.0dB)
PAUSE frozen=true run_time 20.015 -> 20.015 enemy0 moved=0.000 (real 1.61s paused)
PAUSE off t=20.015
RUN mode=2p time=181.0 level=44 kills=1043
```
