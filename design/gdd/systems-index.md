# Systems Index: 더블 액션 (Double Action) *(guessed)*

> **Status**: Draft
> **Created**: 2026-11-28
> **Last Updated**: 2026-11-28
> **Source Concept**: design/gdd/game-concept.md (and design/game-brief.md)

---

## Overview

서부 배경의 탑다운 서바이벌 로그라이크다. 핵심 루프는 이동하며 조준 사격 → 경험치 수집 → 레벨업 특성 선택이다. 2인은 한 캐릭터를 이동 담당과 조준 담당이 나눠 조종하고, 레벨업 때 각자 특성을 골라 2배로 성장한다. 따라서 입력을 역할 단위로 나누는 조작 시스템이 모든 것의 기반이며, 무기와 특성은 아직 설계 전이다. 온라인 2인(Godot 호스트-클라이언트)은 한 화면 2인으로 재미를 확인한 뒤에 붙인다.

---

## Systems Enumeration

| # | System Name | Category | Priority | Status | Design Doc | Depends On |
|---|-------------|----------|----------|--------|------------|------------|
| 1 | 입력과 역할 분담 (1인 겸업 / 2인 이동·조준 분담) | Core | MVP | Not Started | — | — |
| 2 | 플레이어 이동 | Core | MVP | Not Started | — | 입력과 역할 분담 |
| 3 | 조준과 사격 | Gameplay | MVP | Not Started | — | 입력과 역할 분담 |
| 4 | 카메라 (inferred) | Core | MVP | Not Started | — | 플레이어 이동 |
| 5 | 끝없는 맵 생성 | Core | MVP | Not Started | — | 카메라 |
| 6 | 적 AI와 스폰 (시간별 증가, 2인 보정) | Gameplay | MVP | Not Started | — | 끝없는 맵 생성, 플레이어 이동 |
| 7 | 체력, 피격, 게임오버 | Gameplay | MVP | Not Started | — | 적 AI와 스폰 |
| 8 | 경험치와 레벨업 | Progression | MVP | Not Started | — | 적 AI와 스폰 |
| 9 | 특성 (1인 3택1, 2인 각자 선택) | Progression | MVP | Not Started | — | 경험치와 레벨업, 입력과 역할 분담 |
| 10 | 무기 | Gameplay | Vertical Slice | Not Started | — | 조준과 사격 |
| 11 | 스테이지 클리어 (미정) | Gameplay | Vertical Slice | Not Started | — | 적 AI와 스폰, 경험치와 레벨업 |
| 12 | 온라인 2인 (호스트-클라이언트, 방 코드/초대) | Core | Vertical Slice | Not Started | — | 입력과 역할 분담, 적 AI와 스폰, 특성 |
| 13 | HUD (체력, 레벨, 시간, 경험치 바) (inferred) | UI | MVP | Not Started | — | 체력, 경험치와 레벨업 |
| 14 | 레벨업 선택 UI (2인 동시 선택) (inferred) | UI | MVP | Not Started | — | 특성 |
| 15 | 결과 화면 (inferred) | UI | MVP | Not Started | — | 체력, 피격, 게임오버 |
| 16 | 이펙트와 사운드 (inferred) | Audio | Alpha | Not Started | — | 조준과 사격, 적 AI와 스폰 |

---

## Categories

| Category | Systems |
|----------|---------|
| **Core** | 입력과 역할 분담, 플레이어 이동, 카메라, 끝없는 맵 생성, 온라인 2인 |
| **Gameplay** | 조준과 사격, 적 AI와 스폰, 체력·피격·게임오버, 무기, 스테이지 클리어 |
| **Progression** | 경험치와 레벨업, 특성 |
| **UI** | HUD, 레벨업 선택 UI, 결과 화면 |
| **Audio** | 이펙트와 사운드 |

---

## Priority Tiers

| Tier | Definition | Target Milestone | Design Urgency |
|------|------------|------------------|----------------|
| **MVP** | 한 화면 2인까지의 핵심 루프 | First playable prototype | Design FIRST |
| **Vertical Slice** | 무기 여러 종, 스테이지 클리어, 온라인 2인 | Vertical slice / demo | Design SECOND |
| **Alpha** | 모든 기능 거칠게 | Alpha milestone | Design THIRD |
| **Full Vision** | 콘텐츠와 폴리시 | Beta / Release | Design as needed |

---

## Dependency Map

### Foundation Layer (no dependencies)
1. 입력과 역할 분담 — 1인과 2인이 같은 캐릭터를 다르게 조종하는 기반이라 모든 조작이 여기에 기댄다

### Core Layer (depends on foundation)
1. 플레이어 이동 — depends on: 입력과 역할 분담
2. 조준과 사격 — depends on: 입력과 역할 분담
3. 카메라 — depends on: 플레이어 이동
4. 끝없는 맵 생성 — depends on: 카메라

### Feature Layer (depends on core)
1. 적 AI와 스폰 — depends on: 끝없는 맵 생성, 플레이어 이동
2. 체력, 피격, 게임오버 — depends on: 적 AI와 스폰
3. 경험치와 레벨업 — depends on: 적 AI와 스폰
4. 특성 — depends on: 경험치와 레벨업, 입력과 역할 분담
5. 무기 — depends on: 조준과 사격
6. 스테이지 클리어 — depends on: 적 AI와 스폰, 경험치와 레벨업
7. 온라인 2인 — depends on: 입력과 역할 분담, 적 AI와 스폰, 특성

### Presentation Layer (depends on features)
1. HUD — depends on: 체력, 경험치와 레벨업
2. 레벨업 선택 UI — depends on: 특성
3. 결과 화면 — depends on: 체력, 피격, 게임오버

### Polish Layer (depends on everything)
1. 이펙트와 사운드 — depends on: 조준과 사격, 적 AI와 스폰

---

## Recommended Design Order

| Order | System | Priority | Layer | Agent(s) | Est. Effort |
|-------|--------|----------|-------|----------|-------------|
| 1 | 입력과 역할 분담 | MVP | Foundation | game-designer | S |
| 2 | 조준과 사격 | MVP | Core | game-designer | S |
| 3 | 적 AI와 스폰 | MVP | Feature | game-designer, ai-programmer | M |
| 4 | 경험치와 레벨업 | MVP | Feature | systems-designer | S |
| 5 | 특성 | MVP | Feature | systems-designer, economy-designer | L |
| 6 | 무기 | Vertical Slice | Feature | systems-designer | L |
| 7 | 스테이지 클리어 | Vertical Slice | Feature | game-designer, level-designer | M |
| 8 | 온라인 2인 | Vertical Slice | Feature | network-programmer, godot-specialist | M |

---

## Circular Dependencies

- None found

---

## High-Risk Systems

- **입력과 역할 분담**: 2인 분담이 재미있는지가 게임 전체의 가설이다. 가장 먼저 프로토타입한다.
- **특성 (2인 각자 선택)**: 2배 성장이 난이도를 무너뜨릴 수 있다. 적 스폰의 2인 보정과 함께 조정한다.
- **온라인 2인**: 한 캐릭터의 이동과 조준이 서로 다른 기기에서 온다. 몸통은 이동 담당, 총은 조준 담당, 판정은 호스트에 권한을 두는 구조를 먼저 검증한다.
- **스테이지 클리어**: 규칙이 미정이다. 무한 생존과 시간 생존+보스를 비교하는 프로토타입이 필요하다.
