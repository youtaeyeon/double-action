# PROTOTYPE - NOT FOR PRODUCTION
# Question: 총잡이 하나를 P1(이동)·P2(조준·사격)가 나눠 조종하고 레벨업마다 각자 특성을 고르면 혼자보다 재미있는가?
# Date: 2026-11-28 (1차 플레이테스트 반영 2026-11-29, T-20261129-1)
extends Node2D

# --- placeholder palette (sand / sunset / dark silhouettes) ---
# art bible Section 4 (2026-11-29)
const C_SAND := Color("D4924E")          # floor
const C_SAND_LATE := Color("A87080")     # floor at DUSK_FULL_SEC (dusk shift applies to floor/terrain only)
const C_ENEMY_SHOT_RIM := Color("C9A2FF") # enemy bullet rim
const C_ENEMY_SHOT_CORE := Color("2B1D2E")
const C_FAST_BODY := Color("A0283C")
const C_FAST_LINE := Color("4A0E1C")
const C_GEM_LINE := Color("2A1E17")
const C_FRAME_MOVE := Color("FFD98A")    # 2P level-up frame, P1 (move)
const C_FRAME_AIM := Color("FF3A5C")     # 2P level-up frame, P2 (aim)
const DUSK_FULL_SEC := 300.0
# fast enemies reuse the raider sheet: per-channel multiply that maps raider body #4A2A5C → #A0283C
# (outline #1E1224 lands at ~#41111B, close to #4A0E1C). Values > 1 work because CanvasItem modulate is not clamped.
const FAST_MODULATE := Color(0xA0 / float(0x4A), 0x28 / float(0x2A), 0x3C / float(0x5C))
const C_PLAYER := Color("f4e4c1")
const C_BULLET := Color("fff2a8")
const C_GEM := Color("3DE0D0")
const C_HP := Color("c0392b")
const C_GOLD := Color("f1c40f")
const C_FOCUS := Color("ffb347")

const UI_TILE_DIR := "third_party/kenney-ui-pixel-adventure/Tiles/Large tiles/Thick outline/"
const PANEL_FILES := {"wood": "tile_0014.png", "paper": "tile_0013.png"}
const PAPER_INK := Color("382214")
const PANEL_MARGIN := 7
const VIEW := Vector2(1280, 720)

# --- sprites: read at runtime from the repo's assets/ (two levels above this project) ---
const PIXEL_SCALE := 2                 # integer pixel scale for all sprites and VFX (reference res 640x360)
const ASSET_DIR := "../../assets"      # relative to res:// on disk; prototype is never exported
const FEET_OFFSET := 9.0               # sprite px from the collision centre (p_pos / enemy pos) down to the feet pivot
const COLT_PATH := "third_party/ma9ici4n-firearms/ColtSingleActionArmy.png"
const COLT_GRIP := Vector2(10, 18)
const COLT_MUZZLE := Vector2(23, 14)
const RECOIL_PIXELS := 1.5
const RECOIL_TIME := 0.10
const FLASH_TIME := 0.055
const DIRS8 = ["e", "se", "s", "sw", "w", "nw", "n", "ne"]
const SNIPER_SHEET := "characters/enemy/enemy-sniper-chibi.json"
const BOMBER_SHEET := "characters/enemy/enemy-bomber-chibi.json"
const CHARGER_SHEET := "characters/enemy/enemy-charger-chibi.json"
const SNIPER_START := 45.0
const HEAVY_START := 90.0
const SPECIAL_START_SHARE := 0.15
const SPECIAL_END_SHARE := 0.33
const SPECIAL_LIMIT := {"sniper": 7, "bomber": 7, "charger": 6}
const NORMAL_XP := 2
const SPECIAL_XP := 4
const WARN_TIME := {"sniper": 0.8, "bomber": 1.0, "charger": 0.5}
const ATTACK_RANGE := {"sniper": 300.0, "bomber": 76.0, "charger": 190.0}
const WARN_TAG := {"sniper": "aim", "bomber": "throw", "charger": "windup"}
const WARN_FX := {"sniper": "sniper-telegraph", "bomber": "bomb-telegraph", "charger": "charge-telegraph"}
const BOMB_RING_ART_RADIUS := 27.0
const EXPLOSION_ART_RADIUS := 29.0
const BULLET_ART_RADIUS := 5.0
const SPECIAL_COOLDOWN := 2.4
const SHOT_SPEED := 320.0
const SHOT_LIFE := 2.0
const SHOT_RADIUS := 5.0
const BLAST_RADIUS := 95.0
const RUSH_SPEED := 480.0
const RUSH_TIME := 0.45
const HIT_IFRAME := 1.0
const HITSTOP := 0.04
const SHAKE_TIME := 0.22
const SHAKE_PX := 7.0
const SHAKE_RATE := Vector2(103.0, 79.0)
const BOT_HOLD_POSITION_SEC := 100.0
const BLINK_PERIOD := 0.12
const PULSE_PERIOD := 0.85
const EDGE_WIDTH := 12.0
const REGEN_INTERVAL := 18.0
const CHARACTERS := {
	"raccoon": {"name": "너구리", "body": "characters/player/animal-raccoon-body.json"},
	"fox": {"name": "사막여우", "body": "characters/player/animal-fox-body.json"},
	"squirrel": {"name": "다람쥐", "body": "characters/player/animal-squirrel-body.json"},
	"hamster": {"name": "햄스터", "body": "characters/player/animal-hamster-body.json"},
}
const GROUND := ["sand_01", "sand_02", "sand_03", "cracked_earth", "wagon_tracks"]
const PROPS := ["cactus_large", "cactus_small", "rock_large", "rock_small", "dry_bush", "wood_fence", "cow_skull", "wood_crate", "wood_barrel"]
const PROP_CELL := Vector2(256, 272)
const PROP_JITTER := Vector2(80, 80)
const CRACK_PERCENT := 3
const TRACK_PERCENT := 1
const SHEETS = {
	"sniper-telegraph": "vfx/enemy/sniper-telegraph.json",
	"bomb-telegraph": "vfx/enemy/bomb-telegraph.json",
	"charge-telegraph": "vfx/enemy/charge-telegraph.json",
	"enemy-bullet": "vfx/enemy/enemy-bullet.json",
	"enemy-explosion": "vfx/enemy/enemy-explosion.json",
	"sniper": SNIPER_SHEET,
	"bomber": BOMBER_SHEET,
	"charger": CHARGER_SHEET,
	"enemy-raider": "characters/enemy/enemy-raider-chibi-b.json",
	"knife-slash": "vfx/move/knife-slash.json",
	"dynamite-trail": "vfx/move/dynamite-trail.json",
	"dynamite-explosion": "vfx/move/dynamite-explosion.json",
	"dash-dust": "vfx/move/dash-dust.json",
	"reload-indicator": "vfx/aim/reload-indicator.json",
	"aim-charge": "vfx/aim/aim-charge.json",
	"aim-charge-max": "vfx/aim/aim-charge-max.json",
}
const AIM_CHARGE_LAST_FRAME := 29      # aim-charge frame 30 is blank: hold 29, then switch to aim-charge-max
const RELOAD_LAST_FRAME := 22          # reload-indicator 23-24 fade out / blank
const TILE := 64.0
const CELL := 40.0
const PLAYER_R := 12.0
const ENEMY_R := 12.0
const RECYCLE_SCREEN_MARGIN := 120.0
const SPAWN_SCREEN_MARGIN := 36.0
const DENSITY_MINUTE := 60.0
const DENSITY_END := 180.0
const INITIAL_CAP := 15
const MINUTE_CAP := 35
const MAX_ENEMIES := 65
const SPAWN_INTERVAL_INITIAL := 0.75
const SPAWN_INTERVAL_MINUTE := 0.46
const SPAWN_INTERVAL_FINAL := 0.135
const TWO_PLAYER_RATE := 1.5
const REFILL_THRESHOLD := 5.0
const MAX_REFILL_RATE := 2.0
const LATE_REFILL_START := 150.0
const LATE_MAX_REFILL_RATE := 4.0
const DENSITY_LOG_INTERVAL := 10.0

# --- difficulty: grows linearly with run time t (seconds) ---
const ENEMY_HP_BASE := 16.0
const ENEMY_HP_GROWTH_SEC := 60.0      # enemy hp = 16 × (1 + t/60): 1:00 → 32, 5:00 → 96
const FAST_HP_MULT := 0.6
const ENEMY_SPEED_BASE := 45.0         # enemy speed = min(115, 45 + 0.26 t): 1:05 → 62, 4:29 → 115
const ENEMY_SPEED_PER_SEC := 0.26
const ENEMY_SPEED_MAX := 115.0
const FAST_SPEED_MULT := 1.7

# --- P1: body / movement ---
const BASE_HP := 5
const BASE_MOVE_SPEED := 170.0
const BASE_PICKUP_R := 110.0
const DASH_DIST := 140.0      # px travelled
const DASH_TIME := 0.14       # s
const DASH_COOLDOWN := 1.6    # s
const DASH_IFRAME := 0.3      # s of contact immunity from dash start
const DASH_CD_MIN := 0.5

# --- P1: auto attacks (level 0 = not owned; each extra level adds the *_per_lv values) ---
const BLADE = {"interval": 1.0, "radius": 72.0, "damage": 14.0,
	"dmg_per_lv": 7.0, "radius_per_lv": 10.0, "interval_mult_per_lv": 0.9}
const DYNAMITE = {"interval": 2.4, "range": 240.0, "flight": 0.55, "radius": 64.0, "damage": 28.0,
	"dmg_per_lv": 6.0, "sticks_per_lv": 1}

# --- P2: weapons. focus_max_mult and focus_time are independent per weapon. ---
const WEAPONS = {
	"revolver": {
		"name": "리볼버",
		"mag": 8,
		"interval": 0.32,          # s between shots while LMB held
		"reload": 1.2,             # s, auto-starts when the mag is empty
		"damage": 10.0,
		"bullet_speed": 560.0,
		"bullet_life": 0.9,
		"spread": 0.14,            # rad between pellets when "산탄" adds shots
		"focus_max_mult": 1.5,     # damage multiplier at full focus
		"focus_time": 1.5,         # s of RMB hold to reach full focus
		"focus_min_aim_speed": 0.3, # crosshair speed ratio at full focus
	},
}
const START_WEAPON := "revolver"
const AIM_STICK_TURN := 14.0   # pad aim turn rate while focusing (scaled by aim speed ratio)
const BOT_AIM_SPEED := 1500.0  # autotest crosshair px/s (scaled by aim speed ratio)
const BOT_FORCED_DEATH_SEC := DENSITY_END + 1.0
const BOT_CHARGE_PERIOD := 7.0
const BOT_CHARGE_HOLDS = [[3.5, 5.1], [5.25, 5.75], [5.9, 7.0]]  # RMB hold windows: full, ~0.5 s, ~1.1 s
const CLICKTEST_FRAMES := 20           # frames the bot keeps LMB held after picking a card with it
const MODE_NAMES = ["1인", "2인"]
const MODE_DESCS = ["혼자서 이동(WASD)과 조준·사격(마우스)을 모두", "P1 키보드 이동 · P2 마우스 조준·사격"]

# pool 0 = P1 (move / auto attacks), pool 1 = P2 (shooting)
const TRAITS = [
	{"id": "blade", "pool": 0, "name": "칼 베기", "desc": "주변 적을 주기적으로 벤다", "value": 1.0},
	{"id": "dynamite", "pool": 0, "name": "다이너마이트", "desc": "근처 적에게 던진다 (+1개씩)", "value": 1.0},
	{"id": "boots", "pool": 0, "name": "박차 장화", "desc": "이동 속도 +12%", "value": 1.12},
	{"id": "dash", "pool": 0, "name": "가벼운 발놀림", "desc": "대시 쿨다운 -20%", "value": 0.8},
	{"id": "magnet", "pool": 0, "name": "금속 탐지기", "desc": "경험치 줍는 범위 +40%", "value": 1.4},
	{"id": "heart", "pool": 0, "name": "강철 심장", "desc": "최대 하트 +1, 즉시 1칸 회복", "value": 1},
	{"id": "regen", "pool": 0, "name": "위스키", "desc": "18초마다 하트 1칸 회복 (중첩 시 주기 단축)", "value": 1.0},
	{"id": "rate", "pool": 1, "name": "속사", "desc": "연사 간격 -20%", "value": 0.8},
	{"id": "dmg", "pool": 1, "name": "대구경 탄", "desc": "총 피해 +30%", "value": 1.3},
	{"id": "pierce", "pool": 1, "name": "관통탄", "desc": "탄이 적 1명을 더 관통", "value": 1.0},
	{"id": "multi", "pool": 1, "name": "산탄", "desc": "한 번에 탄 +1발", "value": 1.0},
	{"id": "barrel", "pool": 1, "name": "긴 총열", "desc": "탄속 +25%, 사거리 +10%", "value": 1.25, "value2": 1.1},
	{"id": "reload", "pool": 1, "name": "빠른 장전", "desc": "재장전 시간 -20%", "value": 0.8},
]
const OFFERS_2P := 3
const OFFERS_1P_PER_POOL := 2
const BOT_PICK_ORDER = ["dynamite", "blade", "reload", "multi", "rate", "dash", "heart", "dmg", "boots", "regen", "magnet", "pierce", "barrel"]

var two_player := false
var autotest := false
var shot_dir := ""
var font: SystemFont

# P1 body
var p_pos := Vector2.ZERO
var p_hp := BASE_HP
var p_max_hp := BASE_HP
var move_speed := 170.0
var pickup_r := 110.0
var bot_encounters := {}
var hostile_shots: Array[Dictionary] = []
var hitstop := 0.0
var regen_clock := 0.0
var regen := 0.0
var last_move := Vector2.RIGHT
var dash_t := 0.0
var dash_dir := Vector2.RIGHT
var dash_cd := 0.0
var dash_cd_max := DASH_COOLDOWN
var invuln := 0.0
var blade_lv := 0
var blade_cd := 0.0
var dyn_lv := 0
var dyn_cd := 0.0

# P2 gun
var weapon_id := START_WEAPON
var ammo := 0
var reload_t := 0.0
var reload_len := 1.0  # total time of the reload in progress (fixed at start)
var fire_block := false  # LMB used to pick a card: ignored for firing until released
var focus_logged_full := false
var fire_cd := 0.0
var focus_t := 0.0
var fire_interval_mult := 1.0
var damage_mult := 1.0
var reload_mult := 1.0
var bullet_speed_mult := 1.0
var bullet_life_mult := 1.0
var pierce := 0
var shots := 1
var aim_dir := Vector2.RIGHT
var aim_with_stick := false
var crosshair := VIEW / 2.0 + Vector2(120, 0)
var last_warp := Vector2.ZERO

# run state
var run_time := 0.0
var level := 1
var xp := 0
var xp_need := 3
var kills := 0
var enemies: Array = []
var bullets: Array = []
var gems: Array = []
var dynamites: Array = []
var fx: Array = []
var next_id := 0
var spawn_cd := 0.0
var dead := false
var picking := false
var offers: Array = [[], []]
var chosen: Array = [-1, -1]
var pending_levels := 0
var traits_taken: Array = [[], []]  # trait indices, by pool (0 = P1, 1 = P2)
var history: Array = []
var hurt_flash := 0.0

var panel_styles := {}
var terrain := {}
var character_sel := 0
var sound := preload("res://game_audio.gd").new()
var empty_attempt := false
var selected_character := "raccoon"
var body_layer := Node2D.new()
var colt := Sprite2D.new()
var sheets := {}
var anim_t := 0.0
var death_t := 0.0
var gun_shoot_t := 10.0
var moving := false

var screen := "menu"          # menu → weapon → game
var menu_sel := 0
var weapon_sel := 0
var selected_weapon := START_WEAPON
var skip_menu := false
var charging := false         # RMB charge in progress
var rmb_prev := false
var pending_charge := -1.0    # mult of a released charge shot waiting for fire_cd; < 0 = none
var pending_ratio := 0.0
var density_log_next := DENSITY_LOG_INTERVAL
var level_benchmark_logged := false
var speed_log_next := 0.0
var menu_timer := 0.0
var menu_step := 0
var bot_btn := {}
var clicktest_frames := 0

var cam: Camera2D
var ui: Node2D

# autotest
const LEVELUP_INPUT_LOCK_SEC := 0.6
const LEVELUP_READY_FLASH_SEC := 0.18
var pick_age := 0.0
var held_mouse := {}
var held_digits := {}
var bot_pick_number := 0
var bot_probe_sent := false
var bot_hold_checked := false
var hit_sound_distance := INF
var down_sound_distance := INF
var auto_pick_timer := 0.0
var shots_taken := {}

# --- options / pause (T-20261202-44) ---
const SETTINGS_PATH := "user://settings.cfg"
const SETTINGS_PATH_BOT := "user://settings_autotest.cfg"  # the bot never touches the player's file
const VOLUME_BUSES := ["Master", "Music", "SFX"]
const VOLUME_DEFAULTS := {"Master": 80, "Music": 70, "SFX": 80}
const VOLUME_LABELS := {"Master": "전체", "Music": "음악", "SFX": "효과음"}
const VOLUME_STEP := 5
const SFX_PREVIEW_MS := 120
const PAUSE_ITEMS := ["계속하기", "옵션", "메인 화면"]
var volumes := VOLUME_DEFAULTS.duplicate()
var options_open := false
var opt_sel := 0
var opt_drag := -1
var sfx_preview_at := -10000
var paused := false
var pause_sel := 0
var options_test := false
var opt_bot_step := 0
var opt_bot_done := false
var pause_bot_step := -1
var pause_bot_t := 0.0
var pause_run_time := 0.0
var pause_enemy := Vector2.ZERO
const OVERLAY_CLICK_LOCK := 0.25  # s: a firing click held while pressing Esc must not pick a pause item
const BOT_DEVICE := 77            # device id on bot-injected events; autotest overlays ignore real input
var overlay_age := 0.0
var bot_near_death_logged := false

# --perf: 10 s frame-time log (T-20261201-43)
const PERF_INTERVAL := 10.0
var perf := false
var perf_next := PERF_INTERVAL
var perf_frames := 0
var perf_sum_ms := 0.0
var perf_max_ms := 0.0
var perf_last_us := 0
var perf_us := {}
var perf_frame_us := {}
var perf_worst := ""


func _perf_add(key: String, since_us: int) -> void:
	if perf:
		var us := Time.get_ticks_usec() - since_us
		perf_us[key] = int(perf_us.get(key, 0)) + us
		perf_frame_us[key] = int(perf_frame_us.get(key, 0)) + us


func _perf_frame() -> void:
	var now := Time.get_ticks_usec()
	if perf_last_us > 0:
		var ms := (now - perf_last_us) / 1000.0
		perf_frames += 1
		perf_sum_ms += ms
		if ms > 25.0:
			print("PERF_SPIKE screen=%s t=%.2f ms=%.1f picking=%s enemies=%d fx=%d" % [screen, run_time, ms, picking, enemies.size(), fx.size()])
		if ms > perf_max_ms:
			perf_max_ms = ms
			var w: Array = []
			for k in perf_frame_us:
				w.append("%s=%.2f" % [k, perf_frame_us[k] / 1000.0])
			perf_worst = " ".join(w)
	perf_frame_us.clear()
	perf_last_us = now
	if screen != "game" or run_time < perf_next or perf_frames == 0:
		return
	var voices := 0
	for c in sound.get_children():
		if c is AudioStreamPlayer and c.playing:
			voices += 1
	var parts: Array = []
	for k in perf_us:
		parts.append("%s=%.2f" % [k, perf_us[k] / 1000.0 / perf_frames])
	print("PERF t=%.0f avg_ms=%.2f max_ms=%.2f fps=%.1f enemies=%d bullets=%d shots=%d fx=%d gems=%d voices=%d draw_calls=%d objects=%d proc_ms=%.2f | %s" % [
		perf_next, perf_sum_ms / perf_frames, perf_max_ms, Performance.get_monitor(Performance.TIME_FPS),
		enemies.size(), bullets.size(), hostile_shots.size(), fx.size(), gems.size(), voices,
		Performance.get_monitor(Performance.RENDER_TOTAL_DRAW_CALLS_IN_FRAME), Performance.get_monitor(Performance.OBJECT_COUNT),
		Performance.get_monitor(Performance.TIME_PROCESS) * 1000.0, " ".join(parts)])
	print("PERF_WORST t=%.0f max_ms=%.2f prev_frame: %s" % [perf_next, perf_max_ms, perf_worst])
	perf_next += PERF_INTERVAL
	perf_frames = 0
	perf_sum_ms = 0.0
	perf_max_ms = 0.0
	perf_us.clear()


func _ready() -> void:
	font = SystemFont.new()
	font.font_names = PackedStringArray(["Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans CJK KR", "sans-serif"])
	for a in OS.get_cmdline_user_args():
		if a == "--autotest":
			autotest = true
		elif a == "--two":
			two_player = true
		elif a == "--skip-menu":
			skip_menu = true
		elif a.begins_with("--character=") and CHARACTERS.has(a.substr(12)):
			selected_character = a.substr(12)
			character_sel = CHARACTERS.keys().find(selected_character)
		elif a == "--options-test":
			options_test = true
		elif a == "--perf":
			perf = true
		elif a == "--no-vsync":
			DisplayServer.window_set_vsync_mode(DisplayServer.VSYNC_DISABLED)
		elif a.begins_with("--shot-dir="):
			shot_dir = a.substr(11)
	if autotest:
		seed(7)
	texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
	add_child(sound)
	sound.setup(ProjectSettings.globalize_path("res://").path_join(ASSET_DIR).path_join("audio"), autotest)
	_load_settings()
	_load_sheets()
	_load_terrain()
	_load_panels()
	var colt_path := ProjectSettings.globalize_path("res://").path_join(ASSET_DIR).path_join(COLT_PATH)
	colt.texture = ImageTexture.create_from_image(Image.load_from_file(colt_path))
	colt.centered = false
	colt.scale = Vector2.ONE * PIXEL_SCALE
	colt.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
	add_child(colt)
	colt.draw.connect(_draw_muzzle_flash)
	body_layer.z_index = 2
	add_child(body_layer)
	body_layer.draw.connect(_draw_player)
	cam = Camera2D.new()
	add_child(cam)
	cam.make_current()
	var layer := CanvasLayer.new()
	add_child(layer)
	ui = Node2D.new()
	ui.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
	layer.add_child(ui)
	ui.draw.connect(_draw_ui)
	reset_run()
	screen = "game" if skip_menu else "menu"
	sound.menu_music(not skip_menu, run_time)
	if autotest:
		var table: Array = []
		for t in [0.0, 30.0, 60.0, 65.0, 120.0, 180.0, 240.0, 269.0, 300.0]:
			table.append("t=%d new=%.1f old=%.1f" % [t, _enemy_speed(t), minf(115.0, 62.0 + t * 0.2)])
		_log("ENEMY speed table: " + " | ".join(table))


func reset_run() -> void:
	p_pos = Vector2.ZERO
	p_max_hp = BASE_HP
	p_hp = p_max_hp
	move_speed = BASE_MOVE_SPEED
	pickup_r = BASE_PICKUP_R
	hostile_shots.clear()
	bot_encounters.clear()
	hitstop = 0.0
	regen_clock = 0.0
	hurt_flash = 0.0
	regen = 0.0
	last_move = Vector2.RIGHT
	dash_t = 0.0
	dash_cd = 0.0
	dash_cd_max = DASH_COOLDOWN
	invuln = 0.0
	blade_lv = 0
	blade_cd = 0.0
	dyn_lv = 0
	dyn_cd = 0.0
	weapon_id = selected_weapon
	ammo = int(_wpn()["mag"])
	reload_t = 0.0
	reload_len = _reload_total()
	fire_block = false
	fire_cd = 0.0
	focus_t = 0.0
	charging = false
	rmb_prev = false
	pending_charge = -1.0
	density_log_next = DENSITY_LOG_INTERVAL
	level_benchmark_logged = false
	speed_log_next = 0.0
	fire_interval_mult = 1.0
	damage_mult = 1.0
	reload_mult = 1.0
	bullet_speed_mult = 1.0
	bullet_life_mult = 1.0
	pierce = 0
	shots = 1
	run_time = 0.0
	level = 1
	xp = 0
	xp_need = 3
	kills = 0
	enemies = []
	bullets = []
	gems = []
	dynamites = []
	fx = []
	death_t = 0.0
	gun_shoot_t = 10.0
	spawn_cd = 0.5
	dead = false
	picking = false
	chosen = [-1, -1]
	pending_levels = 0
	traits_taken = [[], []]


func _process(delta: float) -> void:
	if perf:
		_perf_frame()
	if picking:
		pick_age += delta
	delta = minf(delta, 0.05)
	body_layer.visible = screen == "game"
	colt.visible = body_layer.visible and not dead
	if paused and screen == "game":
		if Input.mouse_mode != Input.MOUSE_MODE_VISIBLE:
			Input.mouse_mode = Input.MOUSE_MODE_VISIBLE
		sound.set_loop("charge_loop", false, run_time)
		sound.set_loop("low_heart_loop", false, run_time)
		overlay_age += delta
		if autotest:
			_autotest_pause(delta)
		ui.queue_redraw()
		return
	if screen != "game":
		if Input.mouse_mode != Input.MOUSE_MODE_VISIBLE:
			Input.mouse_mode = Input.MOUSE_MODE_VISIBLE
		overlay_age += delta
		menu_timer += delta
		if autotest:
			_autotest_menu()
		queue_redraw()
		ui.queue_redraw()
		return
	if dead:
		death_t += delta
	if not dead and not picking:
		var paused := minf(hitstop, delta)
		hitstop -= paused
		if delta > paused:
			_simulate(delta - paused)
	else:
		if not autotest:
			crosshair = get_viewport().get_mouse_position()
			last_warp = crosshair
		if picking and autotest:
			_autotest_pick(delta)
	var want := Input.MOUSE_MODE_HIDDEN if not dead and not picking else Input.MOUSE_MODE_VISIBLE
	if Input.mouse_mode != want:
		Input.mouse_mode = want
	if autotest:
		var t_bot := Time.get_ticks_usec()
		_autotest_tick()
		_perf_add("bot_tick", t_bot)
	var combat := not dead and not picking
	sound.set_loop("charge_loop", combat and charging, run_time)
	sound.set_loop("low_heart_loop", combat and p_hp == 1, run_time)
	_update_colt()
	body_layer.queue_redraw()
	cam.position = p_pos
	cam.offset = Vector2(sin(anim_t * SHAKE_RATE.x), cos(anim_t * SHAKE_RATE.y)) * SHAKE_PX * hurt_flash / SHAKE_TIME
	queue_redraw()
	ui.queue_redraw()


func _simulate(delta: float) -> void:
	run_time += delta
	anim_t += delta
	if run_time >= speed_log_next:
		_log("ENEMY speed t=%.1f spawn_speed=%.1f (old %.1f)" % [run_time, _enemy_speed(run_time), minf(115.0, 62.0 + run_time * 0.2)])
		speed_log_next += 10.0
	gun_shoot_t += delta
	hurt_flash = maxf(0.0, hurt_flash - delta)
	var t_update_body := Time.get_ticks_usec()
	_update_body(delta)
	_perf_add("update_body", t_update_body)
	var t_update_gun := Time.get_ticks_usec()
	_update_gun(delta)
	_perf_add("update_gun", t_update_gun)
	var t_update_p1_attacks := Time.get_ticks_usec()
	_update_p1_attacks(delta)
	_perf_add("update_p1_attacks", t_update_p1_attacks)
	if regen > 0.0:
		regen_clock += delta * regen
		if regen_clock >= REGEN_INTERVAL:
			regen_clock -= REGEN_INTERVAL
			p_hp = mini(p_max_hp, p_hp + 1)
	var t_spawn := Time.get_ticks_usec()
	_spawn(delta)
	_perf_add("spawn", t_spawn)
	var t_update_enemies := Time.get_ticks_usec()
	_update_enemies(delta)
	_perf_add("update_enemies", t_update_enemies)
	var t_update_bullets := Time.get_ticks_usec()
	_update_bullets(delta)
	_perf_add("update_bullets", t_update_bullets)
	var t_update_dynamite := Time.get_ticks_usec()
	_update_dynamite(delta)
	_perf_add("update_dynamite", t_update_dynamite)
	var t_collect_dead := Time.get_ticks_usec()
	_collect_dead()
	_perf_add("collect_dead", t_collect_dead)
	var t_snd := Time.get_ticks_usec()
	if down_sound_distance < INF:
		sound.play_cue("enemy_down", run_time, down_sound_distance)
	elif hit_sound_distance < INF:
		sound.play_cue("enemy_hit", run_time, hit_sound_distance)
	down_sound_distance = INF
	hit_sound_distance = INF
	_perf_add("hit_sound", t_snd)
	var t_update_gems := Time.get_ticks_usec()
	_update_gems(delta)
	_perf_add("update_gems", t_update_gems)
	if autotest and run_time >= density_log_next:
		var special := 0
		var visible_count := 0
		var visible_special := 0
		for e in enemies:
			var is_special := WARN_TIME.has(e["kind"])
			special += int(is_special)
			if Rect2(Vector2.ZERO, VIEW).has_point(_to_screen(e["pos"])):
				visible_count += 1
				visible_special += int(is_special)
		_log("DENSITY t=%.0f alive=%d special=%d ratio=%.3f visible=%d visible_special=%d level=%d" % [density_log_next, enemies.size(), special, float(special) / maxi(1, enemies.size()), visible_count, visible_special, level])
		density_log_next += DENSITY_LOG_INTERVAL
	if autotest and run_time >= 125.0 and not level_benchmark_logged:
		level_benchmark_logged = true
		_log("BENCHMARK t=125 level=%d kills=%d" % [level, kills])
	var t_fx := Time.get_ticks_usec()
	for f in fx:
		f["age"] += delta
	_perf_add("fx_age", t_fx)
	fx = fx.filter(func(x): return x["age"] < _fx_len(x))
	if autotest and p_hp <= 0.0 and run_time < BOT_FORCED_DEATH_SEC:
		# the bot must reach every evidence shot; log the would-be death and keep it alive
		if not bot_near_death_logged:
			bot_near_death_logged = true
			_log("BOT would have died t=%.2f level=%d" % [run_time, level])
		p_hp = 1
	if p_hp <= 0.0:
		_die()


# ---------------- weapon helpers ----------------

func _wpn() -> Dictionary:
	return WEAPONS[weapon_id]


func _focus_ratio() -> float:
	return clampf(focus_t / float(_wpn()["focus_time"]), 0.0, 1.0)


func _focus_mult() -> float:
	return 1.0 + (float(_wpn()["focus_max_mult"]) - 1.0) * _focus_ratio()


func _aim_speed_factor() -> float:
	return lerpf(1.0, float(_wpn()["focus_min_aim_speed"]), _focus_ratio())


func _reload_total() -> float:
	return float(_wpn()["reload"]) * reload_mult


func _enemy_speed(t: float) -> float:
	return minf(ENEMY_SPEED_MAX, ENEMY_SPEED_BASE + t * ENEMY_SPEED_PER_SEC)


func _to_world(screen: Vector2) -> Vector2:
	return get_canvas_transform().affine_inverse() * screen


func _to_screen(world: Vector2) -> Vector2:
	return get_canvas_transform() * world


# ---------------- input ----------------

func _read_move() -> Vector2:
	if autotest:
		return _bot_move()
	var v := Vector2.ZERO
	if Input.is_physical_key_pressed(KEY_W):
		v.y -= 1.0
	if Input.is_physical_key_pressed(KEY_S):
		v.y += 1.0
	if Input.is_physical_key_pressed(KEY_A):
		v.x -= 1.0
	if Input.is_physical_key_pressed(KEY_D):
		v.x += 1.0
	var pads := Input.get_connected_joypads()
	if pads.size() > 0:
		var s := Vector2(Input.get_joy_axis(pads[0], JOY_AXIS_LEFT_X), Input.get_joy_axis(pads[0], JOY_AXIS_LEFT_Y))
		if s.length() > 0.2:
			v += s
	return v.limit_length(1.0)


## Updates aim_dir / crosshair and returns {"fire": bool, "focus": bool}.
func _read_gun_input(delta: float) -> Dictionary:
	var factor := _aim_speed_factor()
	if autotest:
		return _bot_gun(factor, delta)
	var pads := Input.get_connected_joypads()
	if pads.size() > 0:
		var pad: int = pads[pads.size() - 1]
		var s := Vector2(Input.get_joy_axis(pad, JOY_AXIS_RIGHT_X), Input.get_joy_axis(pad, JOY_AXIS_RIGHT_Y))
		var lt := Input.get_joy_axis(pad, JOY_AXIS_TRIGGER_LEFT) > 0.3
		if s.length() > 0.35:
			aim_with_stick = true
			var target := s.normalized()
			if lt:
				aim_dir = aim_dir.slerp(target, clampf(AIM_STICK_TURN * factor * delta, 0.0, 1.0)).normalized()
			else:
				aim_dir = target
			crosshair = _to_screen(p_pos + aim_dir * 160.0)
			return {"fire": true, "focus": lt}
		if aim_with_stick:
			crosshair = _to_screen(p_pos + aim_dir * 160.0)
			return {"fire": Input.get_joy_axis(pad, JOY_AXIS_TRIGGER_RIGHT) > 0.3, "focus": lt}
	var vp := get_viewport()
	var focus := Input.is_mouse_button_pressed(MOUSE_BUTTON_RIGHT)
	var real := vp.get_mouse_position()
	if focus:
		# virtual crosshair moves at `factor` of the mouse; the OS cursor is pinned to it
		crosshair = (crosshair + (real - last_warp) * factor).clamp(Vector2.ZERO, VIEW)
		last_warp = crosshair.round()
		if real != last_warp:
			vp.warp_mouse(last_warp)
	else:
		crosshair = real
		last_warp = real
	var m := _to_world(crosshair) - p_pos
	if m.length() > 4.0:
		aim_dir = m.normalized()
	var lmb := Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT)
	if fire_block and not lmb:
		fire_block = false
	return {"fire": lmb and not fire_block, "focus": focus}


func _input(event: InputEvent) -> void:
	if (options_open or paused) and _ignored_overlay_event(event):
		return
	if options_open:
		_options_input(event)
		return
	if screen == "game" and paused:
		_pause_input(event)
		return
	if screen == "game" and not picking and not dead:
		var esc: bool = event is InputEventKey and event.pressed and not event.echo and event.physical_keycode == KEY_ESCAPE
		var start: bool = event is InputEventJoypadButton and event.pressed and event.button_index == JOY_BUTTON_START
		if esc or start:
			_set_paused(true)
			return
	if screen != "game":
		_menu_input(event)
		return
	if event is InputEventMouseMotion:
		aim_with_stick = false
	if event is InputEventJoypadButton and event.pressed and event.button_index == JOY_BUTTON_A:
		var pads := Input.get_connected_joypads()
		if pads.size() > 0 and event.device == pads[0]:
			_try_dash()
	if picking and event is InputEventKey and not event.pressed:
		held_digits.erase(event.physical_keycode)
	if event is InputEventKey and event.pressed and not event.echo:
		var k: int = event.physical_keycode
		if k == KEY_R and dead:
			reset_run()
		elif k == KEY_M and dead:
			_go_menu()
		elif k == KEY_SPACE:
			_try_dash()
		elif picking and k >= KEY_1 and k < KEY_1 + offers[0].size():
			if pick_age < LEVELUP_INPUT_LOCK_SEC:
				held_digits[k] = true
			if held_digits.has(k):
				_log("LEVELUP_LOCK blocked_digit age=%.3f chosen=%s" % [pick_age, chosen])
			else:
				_pick(0, k - KEY_1)
	if event is InputEventMouseButton and not event.pressed:
		held_mouse.erase(event.button_index)
		if event.button_index == MOUSE_BUTTON_LEFT:
			fire_block = false
		elif event.button_index == MOUSE_BUTTON_RIGHT and (picking or dead):
			_reset_focus("release-in-menu")  # charge is cancelled, not fired
	if picking and event is InputEventMouseButton and event.pressed and event.button_index in [MOUSE_BUTTON_LEFT, MOUSE_BUTTON_RIGHT]:
		if pick_age < LEVELUP_INPUT_LOCK_SEC:
			held_mouse[event.button_index] = true
		if not held_mouse.is_empty() or event.button_index != MOUSE_BUTTON_LEFT:
			if event.button_index == MOUSE_BUTTON_LEFT:
				_log("LEVELUP_LOCK blocked_click age=%.3f chosen=%s" % [pick_age, chosen])
			return
		var p := 1 if two_player else 0
		for i in offers[p].size():
			if _card_rect(p, i).has_point(event.position):
				fire_block = true
				_pick(p, i)


# ---------------- menus ----------------

func _go_menu() -> void:
	sound.menu_music(true, run_time)
	screen = "menu"
	menu_timer = 0.0
	menu_step = 0


func _menu_count() -> int:
	if screen == "character":
		return CHARACTERS.size()
	return MODE_NAMES.size() + 1 if screen == "menu" else WEAPONS.size()  # menu: modes + 옵션


func _menu_rect(i: int) -> Rect2:
	if screen == "character":
		return Rect2(400, 248 + i * 94, 480, 84)
	if screen == "menu":
		return Rect2(400, 252 + i * 110, 480, 96)
	return Rect2(400.0, 280.0 + i * 120.0, 480.0, 100.0)


func _menu_input(event: InputEvent) -> void:
	var count := _menu_count()
	var sel := menu_sel if screen == "menu" else (character_sel if screen == "character" else weapon_sel)
	var previous := sel
	if event is InputEventKey and event.pressed and not event.echo:
		var k: int = event.physical_keycode
		if k in [KEY_UP, KEY_W, KEY_LEFT, KEY_A]:
			sel = posmod(sel - 1, count)
		elif k in [KEY_DOWN, KEY_S, KEY_RIGHT, KEY_D]:
			sel = posmod(sel + 1, count)
		elif k in [KEY_ENTER, KEY_KP_ENTER, KEY_SPACE]:
			_menu_confirm(sel)
			return
		elif k >= KEY_1 and k < KEY_1 + count:
			_menu_confirm(k - KEY_1)
			return
		elif k in [KEY_ESCAPE, KEY_BACKSPACE] and screen != "menu":
			if screen == "weapon":
				screen = "character"
				menu_step = 0
				menu_timer = 0.0
			else:
				_go_menu()
			return
	if event is InputEventMouseMotion:
		for i in count:
			if _menu_rect(i).has_point(event.position):
				sel = i
	if event is InputEventMouseButton and event.pressed and event.button_index == MOUSE_BUTTON_LEFT:
		for i in count:
			if _menu_rect(i).has_point(event.position):
				_menu_confirm(i)
				return
	if previous != sel:
		sound.play_cue("menu_move", run_time)
	if screen == "menu":
		menu_sel = sel
	elif screen == "character":
		character_sel = sel
	else:
		weapon_sel = sel


func _menu_confirm(i: int) -> void:
	sound.play_cue("menu_select", run_time)
	if screen == "menu" and i >= MODE_NAMES.size():
		menu_sel = i
		_open_options()
		return
	if screen == "menu":
		menu_sel = i
		two_player = i == 1
		screen = "character"
	elif screen == "character":
		character_sel = i
		selected_character = CHARACTERS.keys()[i]
		screen = "weapon"
		weapon_sel = 0
	else:
		weapon_sel = i
		selected_weapon = WEAPONS.keys()[i]
		sound.menu_music(false, run_time)
		screen = "game"
		reset_run()
		fire_block = true  # a click that picked the weapon must not fire; cleared on LMB release
	menu_timer = 0.0
	menu_step = 0


# ---------------- simulation: P1 ----------------

func _update_body(delta: float) -> void:
	var mv := _read_move()
	moving = mv.length() > 0.1
	if moving:
		last_move = mv.normalized()
	dash_cd = maxf(0.0, dash_cd - delta)
	invuln = maxf(0.0, invuln - delta)
	if autotest and _bot_wants_dash():
		_try_dash()
	var dash_step := minf(dash_t, delta) if dash_t > 0.0 else 0.0
	p_pos += dash_dir * (DASH_DIST / DASH_TIME) * dash_step
	p_pos += mv * move_speed * (delta - dash_step)
	dash_t = maxf(0.0, dash_t - delta)


func _try_dash() -> void:
	if dead or picking or dash_cd > 0.0 or dash_t > 0.0:
		return
	dash_dir = last_move
	sound.play_cue("dash", run_time)
	dash_t = DASH_TIME
	dash_cd = dash_cd_max
	invuln = maxf(invuln, DASH_IFRAME)
	fx.append({"sheet": "dash-dust", "pos": _feet(p_pos), "rot": dash_dir.angle(), "age": 0.0})


func _update_p1_attacks(delta: float) -> void:
	if blade_lv > 0:
		blade_cd -= delta
		if blade_cd <= 0.0:
			var extra := blade_lv - 1
			var r: float = BLADE["radius"] + BLADE["radius_per_lv"] * extra
			var dmg: float = BLADE["damage"] + BLADE["dmg_per_lv"] * extra
			var reach2 := (r + ENEMY_R) * (r + ENEMY_R)
			var hit := false
			var aim_at := last_move
			var best := INF
			for e in enemies:
				var d2 := p_pos.distance_squared_to(e["pos"])
				if e["hp"] > 0.0 and d2 < reach2:
					e["hp"] -= dmg
					hitstop = HITSTOP
					hit_sound_distance = minf(hit_sound_distance, p_pos.distance_to(e["pos"]))
					e["flash"] = 0.08
					hit = true
					if d2 < best:
						best = d2
						aim_at = e["pos"] - p_pos
			if hit:
				sound.play_cue("knife_slash", run_time)
				blade_cd = float(BLADE["interval"]) * pow(float(BLADE["interval_mult_per_lv"]), extra)
				fx.append({"sheet": "knife-slash", "pos": p_pos, "rot": aim_at.angle(), "age": 0.0})
	if dyn_lv > 0:
		dyn_cd -= delta
		if dyn_cd <= 0.0:
			var rng: float = DYNAMITE["range"]
			var cands: Array = []
			for e in enemies:
				if p_pos.distance_squared_to(e["pos"]) < rng * rng:
					cands.append(e["pos"])
			if cands.size() > 0:
				sound.play_cue("dynamite_throw", run_time)
				dyn_cd = DYNAMITE["interval"]
				var sticks: int = 1 + int(DYNAMITE["sticks_per_lv"]) * (dyn_lv - 1)
				for k in sticks:
					var target: Vector2 = cands[randi() % cands.size()]
					dynamites.append({"from": p_pos, "to": target, "t": 0.0})


func _update_dynamite(delta: float) -> void:
	var flight: float = DYNAMITE["flight"]
	var radius: float = DYNAMITE["radius"]
	var dmg: float = DYNAMITE["damage"] + DYNAMITE["dmg_per_lv"] * (dyn_lv - 1)
	var keep: Array = []
	for d in dynamites:
		d["t"] += delta
		if d["t"] < flight:
			keep.append(d)
			continue
		var at: Vector2 = d["to"]
		sound.play_cue("dynamite_blast", run_time, p_pos.distance_to(at))
		var reach2 := (radius + ENEMY_R) * (radius + ENEMY_R)
		for e in enemies:
			if at.distance_squared_to(e["pos"]) < reach2:
				e["hp"] -= dmg
				hitstop = HITSTOP
				hit_sound_distance = minf(hit_sound_distance, p_pos.distance_to(e["pos"]))
				e["flash"] = 0.08
		fx.append({"sheet": "dynamite-explosion", "pos": at, "rot": 0.0, "age": 0.0})
	dynamites = keep


# ---------------- simulation: P2 ----------------

## P2 gun. LMB = normal fire. RMB hold = charge (slows the crosshair), RMB release = one charged shot
## at the multiplier reached. LMB is blocked while RMB is held. No charge during reload.
func _update_gun(delta: float) -> void:
	var inp := _read_gun_input(delta)
	var held: bool = inp["focus"]
	var pressed_edge := held and not rmb_prev
	var released_edge := rmb_prev and not held
	rmb_prev = held
	fire_cd -= delta
	if clicktest_frames > 0:
		_log("CLICKTEST frame=%d lmb=%s fire_block=%s ammo=%d fire_cd=%.2f" % [CLICKTEST_FRAMES - clicktest_frames + 1, Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT), fire_block, ammo, fire_cd])
	if reload_t > 0.0:
		if not inp["fire"]:
			empty_attempt = false
		elif not held and not empty_attempt and ammo == 0:
			sound.play_cue("empty_click", run_time)
			empty_attempt = true
		if released_edge:
			_log("CHARGE release during reload t=%.2f -> no shot" % run_time)
		reload_t -= delta
		if reload_t <= 0.0:
			reload_t = 0.0
			ammo = int(_wpn()["mag"])
			_log("RELOAD done t=%.2f len=%.2f" % [run_time, reload_len])
		return
	if held and not charging and ammo > 0 and pending_charge < 0.0:
		charging = true
		sound.charge_event("hammer_cock", run_time)
		sound.set_loop("charge_loop", true, run_time)
		focus_t = 0.0
		_log("CHARGE start t=%.2f%s" % [run_time, "" if pressed_edge else " (RMB held through reload)"])
	if charging and held:
		focus_t += delta
		if _focus_ratio() >= 1.0 and not focus_logged_full:
			focus_logged_full = true
			_log("CHARGE full t=%.2f held=%.2fs mult=%.2f" % [run_time, focus_t, _focus_mult()])
	if released_edge and charging:
		sound.set_loop("charge_loop", false, run_time)
		sound.charge_event("charged_fire", run_time)
		pending_charge = _focus_mult()
		pending_ratio = _focus_ratio()
		_log("CHARGE release t=%.2f held=%.2fs mult=%.2f" % [run_time, focus_t, pending_charge])
		charging = false
		focus_t = 0.0
		focus_logged_full = false
	if pending_charge > 0.0:
		if fire_cd <= 0.0 and ammo > 0:
			_fire(pending_charge, pending_ratio, "charge")
			pending_charge = -1.0
	elif inp["fire"] and not held and fire_cd <= 0.0 and ammo > 0:
		_fire(1.0, 0.0, "normal")
	if clicktest_frames > 0:
		clicktest_frames -= 1
		if clicktest_frames == 0:
			_log("CLICKTEST end t=%.2f" % run_time)
			_bot_button(MOUSE_BUTTON_LEFT, false, crosshair)


func _fire(mult: float, ratio: float, kind: String) -> void:
	fire_cd = float(_wpn()["interval"]) * fire_interval_mult
	_log("SHOT t=%.2f kind=%s ammo=%d mult=%.2f" % [run_time, kind, ammo, mult])
	if kind == "normal":
		sound.play_cue("revolver_fire", run_time)
	_shoot(mult, ratio)
	ammo -= 1
	if ammo <= 0:
		_start_reload()


func _start_reload() -> void:
	sound.play_cue("reload", run_time)
	empty_attempt = false
	_reset_focus("reload")
	reload_len = _reload_total()
	reload_t = reload_len
	_log("RELOAD start t=%.2f len=%.2f" % [run_time, reload_len])


func _reset_focus(reason: String) -> void:
	if charging or focus_t > 0.0:
		_log("CHARGE cancel reason=%s t=%.2f held=%.2fs mult_before=%.2f -> no shot" % [reason, run_time, focus_t, _focus_mult()])
	charging = false
	focus_t = 0.0
	focus_logged_full = false


## Autotest-only console log for evidence (focus / reload / shot timing).
func _log(msg: String) -> void:
	if autotest:
		var t0 := Time.get_ticks_usec()
		print(msg)
		_perf_add("print", t0)


func _shoot(mult: float, fr: float) -> void:
	var w := _wpn()
	gun_shoot_t = 0.0
	var muzzle := _muzzle_position()
	var spread: float = w["spread"]
	var dmg: float = float(w["damage"]) * damage_mult * mult
	var spd: float = float(w["bullet_speed"]) * bullet_speed_mult
	var life: float = float(w["bullet_life"]) * bullet_life_mult
	for i in shots:
		var ang := aim_dir.angle() + (i - (shots - 1) / 2.0) * spread
		var d := Vector2.from_angle(ang)
		bullets.append({"pos": muzzle, "vel": d * spd, "life": life, "hit": [], "dmg": dmg, "focus": fr})


# ---------------- simulation: world ----------------

func _density_cap() -> int:
	if run_time <= DENSITY_MINUTE:
		return roundi(lerpf(INITIAL_CAP, MINUTE_CAP, run_time / DENSITY_MINUTE))
	return roundi(lerpf(MINUTE_CAP, MAX_ENEMIES, clampf(inverse_lerp(DENSITY_MINUTE, DENSITY_END, run_time), 0.0, 1.0)))


func _special_counts() -> Dictionary:
	var counts := {"sniper": 0, "bomber": 0, "charger": 0}
	for e in enemies:
		if counts.has(e["kind"]):
			counts[e["kind"]] += 1
	return counts


func _spawn_position(axis: Vector2) -> Vector2:
	var half_view := VIEW * 0.5 + Vector2.ONE * SPAWN_SCREEN_MARGIN
	var edge_distance := 1.0 / maxf(absf(axis.x) / half_view.x, absf(axis.y) / half_view.y)
	return p_pos + axis * edge_distance


func _spawn(delta: float) -> void:
	spawn_cd -= delta
	var capacity := _density_cap()
	if spawn_cd > 0.0 or enemies.size() >= capacity:
		return
	var interval := lerpf(SPAWN_INTERVAL_INITIAL, SPAWN_INTERVAL_MINUTE, minf(run_time / DENSITY_MINUTE, 1.0))
	if run_time > DENSITY_MINUTE:
		interval = lerpf(SPAWN_INTERVAL_MINUTE, SPAWN_INTERVAL_FINAL, minf(inverse_lerp(DENSITY_MINUTE, DENSITY_END, run_time), 1.0))
	var vacancies := capacity - enemies.size()
	var late_progress := clampf(inverse_lerp(LATE_REFILL_START, DENSITY_END, run_time), 0.0, 1.0)
	var refill_limit := lerpf(MAX_REFILL_RATE, LATE_MAX_REFILL_RATE, late_progress)
	interval /= clampf(vacancies / REFILL_THRESHOLD, 1.0, refill_limit)
	spawn_cd = interval / TWO_PLAYER_RATE if two_player else interval
	var pos := _spawn_position(Vector2.from_angle(randf() * TAU))
	var kind := "enemy-raider"
	var counts := _special_counts()
	if run_time >= SNIPER_START:
		var share := lerpf(SPECIAL_START_SHARE, SPECIAL_END_SHARE, minf(inverse_lerp(SNIPER_START, DENSITY_END, run_time), 1.0))
		var total: int = counts["sniper"] + counts["bomber"] + counts["charger"]
		if total < roundi((enemies.size() + 1) * share):
			var candidates: Array[String] = []
			for k in SPECIAL_LIMIT:
				if (k == "sniper" or run_time >= HEAVY_START) and counts[k] < SPECIAL_LIMIT[k]:
					candidates.append(k)
			if not candidates.is_empty():
				kind = candidates.pick_random()
	if autotest:
		for sample in WARN_TIME:
			var unlock := SNIPER_START if sample == "sniper" else HEAVY_START
			if run_time >= unlock and not bot_encounters.has(sample) and counts[sample] < SPECIAL_LIMIT[sample]:
				bot_encounters[sample] = true
				kind = sample
				pos = p_pos + Vector2.from_angle(TAU * bot_encounters.size() / WARN_TIME.size()) * float(ATTACK_RANGE[kind]) * 0.9
				break
	var fast := kind == "enemy-raider" and run_time > 60.0 and randf() < 0.25
	var hp := ENEMY_HP_BASE * (1.0 + run_time / ENEMY_HP_GROWTH_SEC) * (FAST_HP_MULT if fast else 1.0)
	var spd := _enemy_speed(run_time) * (FAST_SPEED_MULT if fast else 1.0)
	enemies.append({"kind": kind, "phase": "walk", "timer": 0.0, "axis": Vector2.RIGHT, "id": next_id, "pos": pos, "hp": hp, "speed": spd, "fast": fast, "flash": 0.0})
	next_id += 1


func _hurt() -> void:
	if invuln > 0.0:
		return
	sound.play_cue("player_hit", run_time)
	p_hp -= 1
	invuln = HIT_IFRAME
	hurt_flash = SHAKE_TIME


func _special_motion(e: Dictionary, walk: Vector2, delta: float) -> Vector2:
	var kind: String = e["kind"]
	if kind == "enemy-raider":
		return walk
	var pos: Vector2 = e["pos"]
	e["timer"] -= delta
	match e["phase"]:
		"warn":
			if e["timer"] <= 0.0:
				e["phase"] = "walk"
				e["timer"] = SPECIAL_COOLDOWN
				match kind:
					"sniper":
						sound.play_cue("sniper_fire", run_time, pos.distance_to(p_pos))
						e["fired_at"] = anim_t
						hostile_shots.append({"pos": pos, "vel": e["axis"] * SHOT_SPEED, "life": SHOT_LIFE})
					"bomber":
						sound.play_cue("enemy_blast", run_time, pos.distance_to(p_pos))
						fx.append({"sheet": "enemy-explosion", "pos": pos, "rot": 0.0, "age": 0.0})
						if pos.distance_to(p_pos) <= BLAST_RADIUS + PLAYER_R:
							_hurt()
					"charger":
						e["phase"] = "rush"
						e["timer"] = RUSH_TIME
			return Vector2.ZERO
		"rush":
			if e["timer"] > 0.0:
				return e["axis"] * RUSH_SPEED
			e["phase"] = "walk"
			e["timer"] = SPECIAL_COOLDOWN
	if e["timer"] <= 0.0 and pos.distance_to(p_pos) <= float(ATTACK_RANGE[kind]):
		e["axis"] = pos.direction_to(p_pos)
		sound.play_cue({"sniper": "sniper_aim", "bomber": "bomber_fuse", "charger": "charger_warn"}[kind], run_time, pos.distance_to(p_pos))
		e["phase"] = "warn"
		e["timer"] = WARN_TIME[kind]
		return Vector2.ZERO
	return walk


func _update_hostile_shots(delta: float) -> void:
	for i in range(hostile_shots.size() - 1, -1, -1):
		var shot := hostile_shots[i]
		shot["pos"] += shot["vel"] * delta
		shot["life"] -= delta
		if p_pos.distance_to(shot["pos"]) <= PLAYER_R + SHOT_RADIUS:
			_hurt()
			hostile_shots.remove_at(i)
		elif shot["life"] <= 0.0:
			hostile_shots.remove_at(i)


func _cell(pos: Vector2) -> Vector2i:
	return Vector2i(floori(pos.x / CELL), floori(pos.y / CELL))


func _update_enemies(delta: float) -> void:
	var grid := {}
	for i in enemies.size():
		if enemies[i]["hp"] <= 0.0:
			continue  # killed this frame: no push, no contact; reward is paid in _collect_dead
		var key := _cell(enemies[i]["pos"])
		if grid.has(key):
			grid[key].append(i)
		else:
			grid[key] = [i]
	var touching := 0
	var min_d := ENEMY_R * 2.0
	for i in enemies.size():
		var e: Dictionary = enemies[i]
		if e["hp"] <= 0.0:
			continue
		var epos: Vector2 = e["pos"]
		var to_p := p_pos - epos
		var dist := to_p.length()
		var vel := Vector2.ZERO
		if dist > 0.01:
			vel = to_p / dist * float(e["speed"])
		var push := Vector2.ZERO
		var key := _cell(epos)
		for ox in range(-1, 2):
			for oy in range(-1, 2):
				var k := key + Vector2i(ox, oy)
				if not grid.has(k):
					continue
				for j in grid[k]:
					if j == i:
						continue
					var d: Vector2 = epos - enemies[j]["pos"]
					var l := d.length()
					if l < min_d and l > 0.01:
						push += d / l * (min_d - l)
		epos += _special_motion(e, vel + push * 6.0, delta) * delta
		if e["phase"] == "walk" and not Rect2(p_pos - VIEW * 0.5, VIEW).grow(RECYCLE_SCREEN_MARGIN).has_point(epos):
			epos = _spawn_position(to_p.normalized())
		e["pos"] = epos
		e["flash"] = maxf(0.0, float(e["flash"]) - delta)
		e["dir"] = _dir8(to_p)
		e["touch"] = epos.distance_to(p_pos) < ENEMY_R + PLAYER_R
		if e["touch"]:
			touching += 1
	if touching > 0:
		_hurt()
	_update_hostile_shots(delta)


func _update_bullets(delta: float) -> void:
	var hit_r2 := (ENEMY_R + 4.0) * (ENEMY_R + 4.0)
	var grid := {}
	if not bullets.is_empty():
		for i in enemies.size():
			var key := _cell(enemies[i]["pos"])
			if grid.has(key):
				grid[key].append(i)
			else:
				grid[key] = [i]
	for b in bullets:
		b["pos"] += b["vel"] * delta
		b["life"] -= delta
		var bpos: Vector2 = b["pos"]
		# hit radius (16) < CELL (40): only the 3x3 cells around the bullet can hold a hit
		var cand: Array = []
		var bc := _cell(bpos)
		for ox in range(-1, 2):
			for oy in range(-1, 2):
				var k := bc + Vector2i(ox, oy)
				if grid.has(k):
					cand.append_array(grid[k])
		if cand.is_empty():
			continue
		cand.sort()
		for ci in cand:
			var e: Dictionary = enemies[ci]
			if e["hp"] <= 0.0 or b["hit"].has(e["id"]):
				continue
			if bpos.distance_squared_to(e["pos"]) < hit_r2:
				e["hp"] -= b["dmg"]
				hitstop = HITSTOP
				hit_sound_distance = minf(hit_sound_distance, p_pos.distance_to(e["pos"]))
				e["flash"] = 0.08
				b["hit"].append(e["id"])
				if b["hit"].size() > pierce:
					b["life"] = 0.0
					break
	bullets = bullets.filter(func(x): return x["life"] > 0.0)


func _collect_dead() -> void:
	var keep: Array = []
	for e in enemies:
		if e["hp"] <= 0.0:
			down_sound_distance = minf(down_sound_distance, p_pos.distance_to(e["pos"]))
			gems.append({"pos": e["pos"], "pull": false, "xp": SPECIAL_XP if WARN_TIME.has(e["kind"]) else NORMAL_XP})
			fx.append({"sheet": e["kind"], "tag": "death", "pos": _feet(e["pos"]), "rot": 0.0, "age": 0.0})
			kills += 1
		else:
			keep.append(e)
	if keep.size() != enemies.size():
		enemies = keep


func _update_gems(delta: float) -> void:
	var keep: Array = []
	var gained := 0
	for g in gems:
		var d: Vector2 = p_pos - g["pos"]
		var l := d.length()
		if l < pickup_r:
			g["pull"] = true
		if g["pull"]:
			g["pos"] += d.normalized() * 420.0 * delta
		if l < 16.0:
			gained += int(g["xp"])
		elif l < 1600.0:
			keep.append(g)
	gems = keep
	if gained > 0:
		sound.play_cue("xp_pickup", run_time)
		_gain_xp(gained)


func _gain_xp(n: int) -> void:
	xp += n
	while xp >= xp_need:
		xp -= xp_need
		level += 1
		xp_need = 2 + level * 2
		pending_levels += 1
	if pending_levels > 0 and not picking:
		_start_pick()


# ---------------- level up ----------------

func _draw_from_pool(pool: int, n: int) -> Array:
	var ids: Array = []
	for i in TRAITS.size():
		if TRAITS[i]["pool"] == pool:
			ids.append(i)
	ids.shuffle()
	return ids.slice(0, n)


func _start_pick() -> void:
	sound.play_cue("level_up", run_time)
	picking = true
	pick_age = 0.0
	held_mouse.clear()
	held_digits.clear()
	for button in [MOUSE_BUTTON_LEFT, MOUSE_BUTTON_RIGHT]:
		if Input.is_mouse_button_pressed(button):
			held_mouse[button] = true
	for key in range(KEY_1, KEY_1 + 4):
		if Input.is_physical_key_pressed(key):
			held_digits[key] = true
	if autotest:
		bot_pick_number += 1
		bot_probe_sent = false
		bot_hold_checked = false
		_log("LEVELUP_LOCK open n=%d left=%s right=%s" % [bot_pick_number, held_mouse.has(MOUSE_BUTTON_LEFT), held_mouse.has(MOUSE_BUTTON_RIGHT)])
	auto_pick_timer = 0.0
	if two_player:
		offers = [_draw_from_pool(0, OFFERS_2P), _draw_from_pool(1, OFFERS_2P)]
		chosen = [-1, -1]
	else:
		offers = [_draw_from_pool(0, OFFERS_1P_PER_POOL) + _draw_from_pool(1, OFFERS_1P_PER_POOL), []]
		chosen = [-1, 99]


func _pick(p: int, i: int) -> void:
	if not picking or pick_age < LEVELUP_INPUT_LOCK_SEC or chosen[p] != -1 or i < 0 or i >= offers[p].size():
		return
	_log("LEVELUP_LOCK accepted n=%d player=%d age=%.3f" % [bot_pick_number, p + 1, pick_age])
	sound.play_cue("card_select", run_time)
	chosen[p] = i
	var idx: int = offers[p][i]
	_apply_perk(idx)
	traits_taken[int(TRAITS[idx]["pool"])].append(idx)
	if chosen[0] != -1 and chosen[1] != -1:
		pending_levels -= 1
		if pending_levels > 0:
			_start_pick()
		else:
			picking = false


func _apply_perk(idx: int) -> void:
	var perk: Dictionary = TRAITS[idx]
	var v: float = perk["value"]
	match perk["id"]:
		"blade":
			blade_lv += 1
		"dynamite":
			dyn_lv += 1
		"boots":
			move_speed *= v
		"dash":
			dash_cd_max = maxf(DASH_CD_MIN, dash_cd_max * v)
		"magnet":
			pickup_r *= v
		"heart":
			p_max_hp += int(v)
			p_hp = mini(p_max_hp, p_hp + int(v))
		"regen":
			regen += v
		"rate":
			fire_interval_mult *= v
		"dmg":
			damage_mult *= v
		"pierce":
			pierce += int(v)
		"multi":
			shots += int(v)
		"barrel":
			bullet_speed_mult *= v
			bullet_life_mult *= float(perk["value2"])
		"reload":
			reload_mult *= v


## Trait names for one pool, grouped in pick order: ["산탄 ×3", "속사"].
func _grouped_traits(pool: int) -> Array:
	var order: Array = []
	var counts := {}
	for idx in traits_taken[pool]:
		if counts.has(idx):
			counts[idx] += 1
		else:
			counts[idx] = 1
			order.append(idx)
	var out: Array = []
	for idx in order:
		var s: String = TRAITS[idx]["name"]
		if counts[idx] > 1:
			s += " ×%d" % counts[idx]
		out.append(s)
	return out


func _die() -> void:
	dead = true
	p_hp = 0
	history.push_front({"mode": "2인" if two_player else "1인", "time": run_time, "level": level, "kills": kills})
	if history.size() > 6:
		history.resize(6)
	print("RUN mode=%s time=%.1f level=%d kills=%d" % ["2p" if two_player else "1p", run_time, level, kills])


func _nearest_enemy() -> int:
	var best := -1
	var bd := INF
	for i in enemies.size():
		var d := p_pos.distance_squared_to(enemies[i]["pos"])
		if d < bd:
			bd = d
			best = i
	return best


# ---------------- drawing: world ----------------

func _draw() -> void:
	var t_draw := Time.get_ticks_usec()
	_draw_terrain()
	_perf_add("terrain", t_draw)
	t_draw = Time.get_ticks_usec()
	_draw_gems()
	for f in fx:
		if f.has("tag"):  # enemy death frames lie under the living
			var fallen: Dictionary = sheets[f["sheet"]]
			_blit(self, fallen, _tag_frame(fallen, f["tag"], f["age"], false), f["pos"], f["rot"])
	for e in enemies:
		var kind: String = e["kind"]
		var sheet: Dictionary = sheets[kind]
		var tag := "walk_" + str(e.get("dir", "s"))
		var age := anim_t + int(e["id"]) * 0.137
		var loop := true
		if e["phase"] == "warn":
			age = float(WARN_TIME[kind]) - float(e["timer"])
			tag = WARN_TAG[kind]
			loop = kind != "bomber"
			_draw_enemy_warning(e, age)
		elif e["phase"] == "rush":
			tag = "charge"
			age = RUSH_TIME - float(e["timer"])
		elif e.has("fired_at") and anim_t - float(e["fired_at"]) < _fx_len({"sheet": kind, "tag": "shoot"}):
			tag = "shoot"
			age = anim_t - float(e["fired_at"])
			loop = false
		elif e["flash"] > 0.0:
			tag = "hurt"
		elif e.get("touch", false) and sheet["tags"].has("attack"):
			tag = "attack"
		_blit(self, sheet, _tag_frame(sheet, tag, age, loop), _feet(e["pos"]), 0.0, FAST_MODULATE if e["fast"] else Color.WHITE)
	for f in fx:
		var sh: Dictionary = sheets.get(f["sheet"], {})
		if f.has("tag") or sh.is_empty():
			continue
		var fr := mini(sh["frames"].size() - 1, int(f["age"] * float(sh["fps"])))
		var scale := Vector2.ONE * (BLAST_RADIUS / EXPLOSION_ART_RADIUS if f["sheet"] == "enemy-explosion" else float(PIXEL_SCALE))
		_blit(self, sh, fr, f["pos"], f["rot"], Color.WHITE, scale)
	for shot in hostile_shots:
		var sh: Dictionary = sheets["enemy-bullet"]
		var fr := _tag_frame(sh, "enemy-bullet", SHOT_LIFE - float(shot["life"]), sh["loop"])
		_blit(self, sh, fr, shot["pos"], shot["vel"].angle(), Color.WHITE, Vector2.ONE * SHOT_RADIUS / BULLET_ART_RADIUS)
	var flight: float = DYNAMITE["flight"]
	var trail: Dictionary = sheets.get("dynamite-trail", {})
	for d in dynamites:
		var k: float = d["t"] / flight
		var dp := _dyn_pos(d, k)
		var ahead := _dyn_pos(d, minf(1.0, k + 0.05))
		var rot := (ahead - dp).angle()
		_blit(self, trail, _tag_frame(trail, "dynamite-trail", d["t"]), dp, rot)
	for b in bullets:
		var bp: Vector2 = b["pos"]
		var bv: Vector2 = b["vel"]
		var fr2: float = b["focus"]
		draw_line(bp - bv.normalized() * (8.0 + fr2 * 8.0), bp, C_BULLET.lerp(C_FOCUS, fr2), 3.0 + fr2 * 3.0)
	_perf_add("world_draw", t_draw)


## Gems as one triangle array (fill + outline per gem, in the original order), skipping off-screen
## gems. Outline triangles reproduce draw_polyline's strip, so pixels match.
func _draw_gems() -> void:
	var view := Rect2(_to_world(Vector2.ZERO), VIEW).grow(48.0)
	var pts := PackedVector2Array()
	var cols := PackedColorArray()
	var idx := PackedInt32Array()
	for g in gems:
		var gp: Vector2 = g["pos"]
		if not view.has_point(gp):
			continue
		var base := pts.size()
		pts.append_array([gp + Vector2(0, -8), gp + Vector2(6, 0), gp + Vector2(0, 8), gp + Vector2(-6, 0)])
		for c in 4:
			cols.append(C_GEM)
		idx.append_array([base, base + 1, base + 2, base, base + 2, base + 3])
		var ring := PackedVector2Array([pts[base], pts[base + 1], pts[base + 2], pts[base + 3], pts[base]])
		_strip_polyline(ring, 1.5, C_GEM_LINE, pts, cols, idx)
	if not idx.is_empty():
		RenderingServer.canvas_item_add_triangle_array(get_canvas_item(), idx, pts, cols)


## Appends the triangle strip draw_polyline(line, col, width) emits for a closed line (first point
## == last, width > 1, no antialias): mitred joins, the seam joined like any corner. Pixel-checked
## against draw_polyline (0 differing pixels, T-20261201-43).
func _strip_polyline(line: PackedVector2Array, width: float, col: Color, pts: PackedVector2Array, cols: PackedColorArray, idx: PackedInt32Array) -> void:
	var pc := line.size()
	var base := pts.size()
	for i in pc:
		var tin := (line[i] - line[i - 1]).normalized().orthogonal() if i > 0 else (line[pc - 1] - line[pc - 2]).normalized().orthogonal()
		var tout := (line[i + 1] - line[i]).normalized().orthogonal() if i < pc - 1 else (line[1] - line[0]).normalized().orthogonal()
		var avg := (tin + tout).normalized()
		var tangent := avg * width * 0.5 / maxf(0.1, avg.dot(tout))
		pts.append(line[i] + tangent)
		pts.append(line[i] - tangent)
		cols.append(col)
		cols.append(col)
	for i in pc - 1:
		var a := base + i * 2
		idx.append_array([a, a + 1, a + 2, a + 1, a + 3, a + 2])


func _draw_enemy_warning(e: Dictionary, age: float) -> void:
	var kind: String = e["kind"]
	var key: String = WARN_FX[kind]
	var sh: Dictionary = sheets[key]
	var frame := _tag_frame(sh, key, age, sh["loop"])
	var pos: Vector2 = e["pos"]
	var axis: Vector2 = e["axis"]
	match kind:
		"sniper":
			var region: Rect2 = sh["frames"][frame]
			var scale := Vector2(SHOT_SPEED * SHOT_LIFE / region.size.x, PIXEL_SCALE)
			_blit(self, sh, frame, pos, axis.angle(), Color.WHITE, scale)
		"bomber":
			_blit(self, sh, frame, pos, 0.0, Color.WHITE, Vector2.ONE * BLAST_RADIUS / BOMB_RING_ART_RADIUS)
		"charger":
			# The upright warning marks both the charging enemy and its locked destination.
			_blit(self, sh, frame, pos - Vector2.DOWN * FEET_OFFSET * PIXEL_SCALE)
			_blit(self, sh, frame, pos + axis * RUSH_SPEED * RUSH_TIME)


func _dyn_pos(d: Dictionary, k: float) -> Vector2:
	var from: Vector2 = d["from"]
	return from.lerp(d["to"], k) + Vector2(0, -sin(k * PI) * 50.0)


func _load_terrain() -> void:
	var root := ProjectSettings.globalize_path("res://").path_join(ASSET_DIR).path_join("environment")
	for group in {"tiles": GROUND, "props": PROPS}:
		var names: Array = GROUND if group == "tiles" else PROPS
		for key in names:
			var path := root.path_join(group).path_join(str(key) + ".png")
			terrain[key] = ImageTexture.create_from_image(Image.load_from_file(path))


func _draw_terrain() -> void:
	var half := VIEW * 0.5 + Vector2.ONE * TILE
	var lo := p_pos - half
	var hi := p_pos + half
	var dusk := clampf(run_time / DUSK_FULL_SEC, 0.0, 1.0)
	var tint := Color.WHITE.lerp(C_SAND_LATE / C_SAND, dusk)
	var tile_rects: Array = []
	for i in GROUND.size():
		tile_rects.append([])
	for y in range(floori(lo.y / TILE), floori(hi.y / TILE) + 1):
		for x in range(floori(lo.x / TILE), floori(hi.x / TILE) + 1):
			var h := hash(Vector2i(x, y))
			var roll := posmod(h, 100)
			var index := posmod(h >> 8, 3)
			if roll < TRACK_PERCENT:
				index = 4
			elif roll < TRACK_PERCENT + CRACK_PERCENT:
				index = 3
			tile_rects[index].append(Rect2(x * TILE, y * TILE, TILE, TILE))
	# tiles never overlap, so drawing them grouped by texture is pixel-identical and lets them batch
	for index in GROUND.size():
		var tex: Texture2D = terrain[GROUND[index]]
		for r in tile_rects[index]:
			draw_texture_rect(tex, r, false, tint)
	var props: Array[Dictionary] = []
	for y in range(floori(lo.y / PROP_CELL.y), floori(hi.y / PROP_CELL.y) + 1):
		for x in range(floori(lo.x / PROP_CELL.x), floori(hi.x / PROP_CELL.x) + 1):
			var h := hash(Vector2i(x, y))
			var jitter := Vector2(posmod(h >> 8, 161), posmod(h >> 16, 161)) - PROP_JITTER
			var foot := ((Vector2(x, y) + Vector2.ONE * 0.5) * PROP_CELL + jitter).snapped(Vector2.ONE * PIXEL_SCALE)
			props.append({"foot": foot, "texture": terrain[PROPS[posmod(h, PROPS.size())]]})
	props.sort_custom(func(a, b): return a.foot.y < b.foot.y)
	for prop in props:
		var size: Vector2 = prop.texture.get_size() * PIXEL_SCALE
		draw_texture_rect(prop.texture, Rect2(prop.foot - Vector2(size.x * 0.5, size.y), size), false, tint)


func _draw_player() -> void:
	var body: Dictionary = sheets[selected_character + "/body"]
	var feet := _feet(p_pos)
	var bdir := _dir8(last_move)
	var btag := ("walk_" if moving else "idle_") + bdir
	var bframe := _tag_frame(body, btag, anim_t)
	if dead:
		bframe = _tag_frame(body, "death", death_t, false)
	elif hurt_flash > 0.0:
		bframe = _tag_frame(body, "hurt", anim_t)
	if dash_t > 0.0:
		for i in 3:
			_blit(body_layer, body, bframe, feet - dash_dir * (i + 1) * 14.0, 0.0, Color(1, 1, 1, 0.35 - i * 0.1))
	_blit(body_layer, body, bframe, feet, 0.0, colt.modulate if not dead else Color.WHITE)
	if focus_t > 0.0 and not dead:
		var fr := _focus_ratio()
		var tip := _muzzle_position()
		body_layer.draw_line(tip, tip + aim_dir * 320.0, Color(C_FOCUS, 0.2 + 0.5 * fr), 1.0 + fr)


func _grip_position() -> Vector2:
	var body: Dictionary = sheets[selected_character + "/body"]
	var hand: Array = body["hand"][_dir8(last_move)]
	var recoil := RECOIL_PIXELS * maxf(0.0, 1.0 - gun_shoot_t / RECOIL_TIME)
	return _feet(p_pos) + (Vector2(hand[0], hand[1]) - Vector2(body["pivot"]) - aim_dir * recoil) * PIXEL_SCALE


func _local_muzzle() -> Vector2:
	var delta_px := COLT_MUZZLE - COLT_GRIP
	if aim_dir.x < 0.0:
		delta_px.y = -delta_px.y
	return delta_px


func _muzzle_position() -> Vector2:
	return _grip_position() + _local_muzzle().rotated(aim_dir.angle()) * PIXEL_SCALE


func _update_colt() -> void:
	var body: Dictionary = sheets[selected_character + "/body"]
	colt.visible = not dead
	colt.position = _grip_position()
	colt.rotation = aim_dir.angle()
	colt.flip_v = aim_dir.x < 0.0
	colt.offset = -COLT_GRIP
	if colt.flip_v:
		colt.offset.y = COLT_GRIP.y - colt.texture.get_height()
	colt.z_index = 1 if _dir8(aim_dir) in body["behind"] else 3
	colt.modulate = Color(1, 1, 1, 0.32) if invuln > 0.0 and fmod(invuln, BLINK_PERIOD) < BLINK_PERIOD * 0.5 else Color.WHITE
	colt.queue_redraw()


func _draw_muzzle_flash() -> void:
	if gun_shoot_t < FLASH_TIME:
		var tip := _local_muzzle()
		colt.draw_rect(Rect2(tip + Vector2(0, -1), Vector2(5, 3)), C_FRAME_AIM)
		colt.draw_rect(Rect2(tip, Vector2(7, 1)), Color("FFF6B0"))


# ---------------- sprites ----------------

func _feet(center: Vector2) -> Vector2:
	return center + Vector2(0, FEET_OFFSET * PIXEL_SCALE)


func _dir8(v: Vector2) -> String:
	return DIRS8[posmod(roundi(v.angle() / (PI / 4.0)), 8)]


## Loads every SHEETS entry (pixelfx JSON + PNG) from the repo assets folder into `sheets`.
func _load_sheets() -> void:
	var root := ProjectSettings.globalize_path("res://").path_join(ASSET_DIR).simplify_path()
	var paths := SHEETS.duplicate()
	for id in CHARACTERS:
		paths[id + "/body"] = CHARACTERS[id]["body"]
	for key in paths:
		var path: String = root.path_join(paths[key])
		var txt := FileAccess.get_file_as_string(path)
		if txt == "":
			push_error("asset missing: " + path)
			continue
		var d: Dictionary = JSON.parse_string(txt)
		var meta: Dictionary = d["meta"]
		var px: Dictionary = meta["pixelfx"]
		var img := Image.load_from_file(path.get_base_dir().path_join(meta["image"]))
		var frames: Array = []
		var durations: Array[float] = []
		var tag_lengths := {}
		for f in d["frames"]:
			durations.append(float(f.get("duration", 1000.0 / float(px["fps"]))) / 1000.0)
			var r: Dictionary = f["frame"]
			frames.append(Rect2(r["x"], r["y"], r["w"], r["h"]))
		var tags := {}
		for t in meta.get("frameTags", []):
			tags[t["name"]] = [int(t["from"]), int(t["to"])]
			var rate := float(px.get(str(t["name"]).get_slice("_", 0) + "Fps", 0))
			var length := 0.0
			for i in range(int(t["from"]), int(t["to"]) + 1):
				if rate > 0.0:
					durations[i] = 1.0 / rate
				length += durations[i]
			tag_lengths[t["name"]] = length
		sheets[key] = {"tex": ImageTexture.create_from_image(img), "frames": frames,
			"pivot": Vector2(px["pivot"][0], px["pivot"][1]), "fps": float(px["fps"]),
			"hand": px.get("hand", {}), "behind": px.get("gunBehindAimDirs", []),
			"loop": bool(px["loop"]), "tags": tags, "durations": durations, "tag_lengths": tag_lengths}


## Frame index for `tag` after `t` seconds at the sheet's fps (loops unless `loop` is false).
func _tag_frame(sh: Dictionary, tag: String, t: float, loop := true) -> int:
	if sh.is_empty() or not sh["tags"].has(tag):
		return 0
	var r: Array = sh["tags"][tag]
	var elapsed := fposmod(t, float(sh["tag_lengths"][tag])) if loop else t
	for i in range(int(r[0]), int(r[1])):
		elapsed -= float(sh["durations"][i])
		if elapsed < 0.0:
			return i
	return r[1]


func _fx_len(f: Dictionary) -> float:
	var sh: Dictionary = sheets.get(f["sheet"], {})
	if sh.is_empty():
		return 0.0
	var n: int = sh["frames"].size()
	if f.has("tag") and sh["tags"].has(f["tag"]):
		return sh["tag_lengths"][f["tag"]]
	return n / float(sh["fps"])


## Draws one frame with its pivot at `pos`, rotated by `rot`, at PIXEL_SCALE.
func _blit(ci: CanvasItem, sh: Dictionary, frame: int, pos: Vector2, rot := 0.0, col := Color.WHITE, scale := Vector2.ONE * PIXEL_SCALE) -> void:
	if sh.is_empty():
		return
	var region: Rect2 = sh["frames"][clampi(frame, 0, sh["frames"].size() - 1)]
	var pivot: Vector2 = sh["pivot"]
	ci.draw_set_transform(pos, rot, scale)
	ci.draw_texture_rect_region(sh["tex"], Rect2(-pivot, region.size), region, col)
	ci.draw_set_transform(Vector2.ZERO)


# ---------------- drawing: UI ----------------

func _text(pos: Vector2, s: String, size: int, col := Color.WHITE, align := HORIZONTAL_ALIGNMENT_LEFT, width := -1.0) -> void:
	ui.draw_string_outline(font, pos, s, align, width, size, 6, Color(0, 0, 0, 0.85))
	ui.draw_string(font, pos, s, align, width, size, col)


func _fmt_time(t: float) -> String:
	return "%d:%02d" % [int(t) / 60, int(t) % 60]


func _card_rect(p: int, i: int) -> Rect2:
	if two_player:
		return Rect2(260.0 if p == 0 else 680.0, 220.0 + i * 112.0, 340.0, 96.0)
	return Rect2(460.0, 196.0 + i * 104.0, 360.0, 92.0)


func _load_panels() -> void:
	var root := ProjectSettings.globalize_path("res://").path_join(ASSET_DIR).path_join(UI_TILE_DIR)
	for material in PANEL_FILES:
		var img := Image.load_from_file(root.path_join(PANEL_FILES[material]))
		var style := StyleBoxTexture.new()
		style.texture = ImageTexture.create_from_image(img)
		for side in [SIDE_LEFT, SIDE_TOP, SIDE_RIGHT, SIDE_BOTTOM]:
			style.set_texture_margin(side, PANEL_MARGIN)
		panel_styles[material] = style


func _panel(rect: Rect2, material: String) -> void:
	ui.draw_set_transform(rect.position, 0.0, Vector2.ONE * PIXEL_SCALE)
	ui.draw_style_box(panel_styles[material], Rect2(Vector2.ZERO, rect.size / PIXEL_SCALE))
	ui.draw_set_transform(Vector2.ZERO)


func _ink(pos: Vector2, label: String, size: int, align := HORIZONTAL_ALIGNMENT_LEFT, width := -1.0) -> void:
	ui.draw_string(font, pos, label, align, width, size, PAPER_INK)


func _draw_ui() -> void:
	var t_ui := Time.get_ticks_usec()
	_draw_ui_inner()
	if paused and screen == "game":
		_draw_pause()
	if options_open:
		_draw_options()
	_perf_add("ui_draw", t_ui)


func _draw_ui_inner() -> void:
	if screen != "game":
		_draw_menu()
		return
	ui.draw_rect(Rect2(0, 0, 1280, 10), Color(0, 0, 0, 0.5))
	ui.draw_rect(Rect2(0, 0, 1280.0 * xp / xp_need, 10), C_GEM)
	if p_hp == 1 and not dead and not picking:
		var pulse := 0.55 + 0.25 * sin(anim_t * TAU / PULSE_PERIOD)
		ui.draw_rect(Rect2(Vector2.ONE * EDGE_WIDTH / 2, VIEW - Vector2.ONE * EDGE_WIDTH), Color(C_HP, pulse), false, EDGE_WIDTH)
	_panel(Rect2(8, 12, maxf(236, 24 + p_max_hp * 22), 86), "wood")
	for i in p_max_hp:
		_text(Vector2(20 + i * 22, 42), "♥", 24, C_HP if i < p_hp else C_ENEMY_SHOT_CORE)
	# dash cooldown
	var dash_ready := 1.0 - dash_cd / dash_cd_max
	ui.draw_rect(Rect2(20, 48, 120, 8), Color(0, 0, 0, 0.5))
	ui.draw_rect(Rect2(20, 48, 120.0 * dash_ready, 8), C_PLAYER if dash_cd <= 0.0 else Color(0.6, 0.55, 0.45))
	_text(Vector2(148, 58), "대시 [Space]" if dash_cd <= 0.0 else "대시 %.1f" % dash_cd, 13)
	_text(Vector2(20, 84), "레벨 %d    처치 %d" % [level, kills], 20)
	_text(Vector2(0, 50), _fmt_time(run_time), 30, Color.WHITE, HORIZONTAL_ALIGNMENT_CENTER, 1280.0)
	_text(Vector2(0, 40), "적 체력 ×%.2f" % (1.0 + run_time / ENEMY_HP_GROWTH_SEC), 14, Color(1, 1, 1, 0.8), HORIZONTAL_ALIGNMENT_RIGHT, 1260.0)
	var mode := "2인 — P1 이동 WASD·대시 Space · P2 좌클릭 사격 · 우클릭 유지=충전, 떼면 발사" if two_player else "1인 — WASD 이동·Space 대시 · 좌클릭 사격 · 우클릭 유지=충전, 떼면 발사"
	_text(Vector2(20, 704), mode, 16)
	_draw_ammo()
	if not picking and not dead and not paused:
		_draw_crosshair()
	if picking:
		_draw_pick()
	if dead:
		_draw_dead()


func _draw_ammo() -> void:
	var w := _wpn()
	var mag: int = w["mag"]
	var x0 := 1260.0 - mag * 14.0
	_panel(Rect2(x0 - 76, 634, 1268 - (x0 - 76), 74), "wood")
	_text(Vector2(0, 662), w["name"], 16, Color.WHITE, HORIZONTAL_ALIGNMENT_RIGHT, 1260.0)
	for i in mag:
		var full := reload_t <= 0.0 and i < ammo
		ui.draw_rect(Rect2(x0 + i * 14.0, 670, 10, 18), C_BULLET if full else Color(0, 0, 0, 0.45))
		ui.draw_rect(Rect2(x0 + i * 14.0, 670, 10, 18), Color(0, 0, 0, 0.8), false, 1.0)
	if reload_t > 0.0:
		var k := 1.0 - reload_t / reload_len
		ui.draw_rect(Rect2(x0, 692, mag * 14.0 - 4.0, 5), Color(0, 0, 0, 0.5))
		ui.draw_rect(Rect2(x0, 692, (mag * 14.0 - 4.0) * k, 5), Color.WHITE)
		_text(Vector2(0, 686), "재장전", 15, Color.WHITE, HORIZONTAL_ALIGNMENT_RIGHT, x0 - 8.0)


func _draw_crosshair() -> void:
	var c := crosshair
	if reload_t > 0.0:
		var k := 1.0 - reload_t / reload_len
		var rl: Dictionary = sheets.get("reload-indicator", {})
		_blit(ui, rl, mini(RELOAD_LAST_FRAME, int(k * (RELOAD_LAST_FRAME + 1))), c)
		_text(c + Vector2(-24, 64), "재장전", 14)
		return
	var fr := _focus_ratio()
	if fr >= 1.0:
		var mx: Dictionary = sheets.get("aim-charge-max", {})
		_blit(ui, mx, _tag_frame(mx, "aim-charge-max", anim_t), c)
	else:
		var ac: Dictionary = sheets.get("aim-charge", {})
		_blit(ui, ac, mini(AIM_CHARGE_LAST_FRAME, int(fr * (AIM_CHARGE_LAST_FRAME + 1))), c)
	_text(c + Vector2(30, 44), str(ammo), 14, Color(1, 1, 1, 0.9))
	if focus_t > 0.0:
		_text(c + Vector2(40, -30), "×%.2f" % _focus_mult(), 15, C_FOCUS)


func _draw_menu() -> void:
	ui.draw_rect(Rect2(0, 0, 1280, 720), Color(0.08, 0.05, 0.04, 0.72))
	_panel(Rect2(364, 66, 552, 612), "wood")
	_text(Vector2(0, 150), "더블 액션", 60, C_GOLD, HORIZONTAL_ALIGNMENT_CENTER, 1280.0)
	var sel := menu_sel
	var keys: Array = WEAPONS.keys()
	if screen == "menu":
		_text(Vector2(0, 220), "모드를 고르세요", 24, Color.WHITE, HORIZONTAL_ALIGNMENT_CENTER, 1280.0)
	elif screen == "character":
		sel = character_sel
		_text(Vector2(0, 220), "함께 조종할 총잡이를 고르세요" if two_player else "총잡이를 고르세요", 24, Color.WHITE, HORIZONTAL_ALIGNMENT_CENTER, VIEW.x)
	else:
		sel = weapon_sel
		_text(Vector2(0, 220), "%s — 무기를 고르세요" % MODE_NAMES[1 if two_player else 0], 24, Color.WHITE, HORIZONTAL_ALIGNMENT_CENTER, 1280.0)
	for i in _menu_count():
		var r := _menu_rect(i)
		var on := i == sel
		_panel(r, "paper")
		if on:
			ui.draw_rect(r.grow(-5.0), C_GOLD, false, 3.0)
		_ink(r.position + Vector2(0, 40), str(i + 1), 20, HORIZONTAL_ALIGNMENT_RIGHT, r.size.x - 16.0)
		if screen == "menu" and i >= MODE_NAMES.size():
			_ink(r.position + Vector2(20, 44), "옵션", 30)
			_ink(r.position + Vector2(20, 80), "소리 크기 (전체 · 음악 · 효과음)", 17)
		elif screen == "menu":
			_ink(r.position + Vector2(20, 44), MODE_NAMES[i], 30)
			_ink(r.position + Vector2(20, 80), MODE_DESCS[i], 17)
		elif screen == "character":
			var id: String = CHARACTERS.keys()[i]
			var sh: Dictionary = sheets[id + "/body"]
			_blit(ui, sh, _tag_frame(sh, "idle_s", menu_timer), r.position + Vector2(52, 70))
			_ink(r.position + Vector2(96, 52), CHARACTERS[id]["name"], 28)
		else:
			var w: Dictionary = WEAPONS[keys[i]]
			ui.draw_texture_rect(colt.texture, Rect2(r.position + Vector2(12, 0), Vector2(64, 64)), false)
			_ink(r.position + Vector2(86, 44), w["name"], 30)
			_ink(r.position + Vector2(20, 80), "탄창 %d · 연사 %.2f초 · 재장전 %.1f초 · 충전 최대 ×%.1f (%.1f초)" % [w["mag"], w["interval"], w["reload"], w["focus_max_mult"], w["focus_time"]], 16)
	var hint := "↑↓ / W·S 고르기 · Enter 또는 숫자키 · 마우스 클릭"
	if screen != "menu":
		hint += " · Esc 뒤로"
	_text(Vector2(0, 660), hint, 18, Color(1, 1, 1, 0.8), HORIZONTAL_ALIGNMENT_CENTER, 1280.0)


func _draw_trait_list(pool: int, rect: Rect2, header: String) -> void:
	_panel(rect, "wood")
	var frame := Color(0.85, 0.7, 0.5, 0.6)
	if two_player:
		frame = C_FRAME_MOVE if pool == 0 else C_FRAME_AIM
	ui.draw_rect(rect.grow(-5.0), frame, false, 3.0 if two_player else 2.0)
	_text(rect.position + Vector2(14, 28), header, 18, C_GOLD)
	var names := _grouped_traits(pool)
	if names.is_empty():
		_text(rect.position + Vector2(14, 60), "(아직 없음)", 16, Color(1, 1, 1, 0.5))
	for i in names.size():
		_text(rect.position + Vector2(14, 60 + i * 26), names[i], 17)


func _draw_pick() -> void:
	ui.draw_rect(Rect2(0, 0, 1280, 720), Color(0, 0, 0, 0.45))
	var title := "레벨 업! 각자 하나씩 고르세요" if two_player else "레벨 업! 특성을 하나 고르세요"
	_text(Vector2(0, 130), title, 34, C_GOLD, HORIZONTAL_ALIGNMENT_CENTER, 1280.0)
	if pending_levels > 1:
		_text(Vector2(0, 170), "남은 레벨업 %d" % (pending_levels - 1), 18, Color.WHITE, HORIZONTAL_ALIGNMENT_CENTER, 1280.0)
	_draw_trait_list(0, Rect2(20, 200, 220, 420), "P1 획득 특성" if two_player else "이동 특성")
	_draw_trait_list(1, Rect2(1040, 200, 220, 420), "P2 획득 특성" if two_player else "조준 특성")
	var n := 2 if two_player else 1
	var mp := ui.get_local_mouse_position()
	for p in n:
		var r0 := _card_rect(p, 0)
		if two_player:
			var header := "P1 (이동) — 숫자키 1 · 2 · 3" if p == 0 else "P2 (조준) — 마우스 클릭"
			_text(Vector2(r0.position.x, r0.position.y - 16), header, 20)
		var count: int = offers[p].size()
		for i in count:
			var r := _card_rect(p, i)
			var lock_ratio := clampf(1.0 - pick_age / LEVELUP_INPUT_LOCK_SEC, 0.0, 1.0)
			r.position.y += roundf(12.0 * lock_ratio)
			var perk: Dictionary = TRAITS[offers[p][i]]
			var material := "paper"
			var border := Color(0.85, 0.7, 0.5)
			if two_player:
				border = C_FRAME_MOVE if p == 0 else C_FRAME_AIM
			if chosen[p] == i:
				border = C_GOLD
				material = "paper"
			elif chosen[p] != -1:
				material = "wood"
				border = Color(0.4, 0.35, 0.3)
			elif (p == 1 or not two_player) and r.has_point(mp):
				border = Color.WHITE
			_panel(r, material)
			ui.draw_rect(r.grow(-5.0), border, false, 3.0)
			var key_hint := str(i + 1) if p == 0 else "클릭"
			_ink(r.position + Vector2(16, 38), perk["name"], 24)
			_ink(r.position + Vector2(16, 72), perk["desc"], 16)
			_ink(r.position + Vector2(0, 38), key_hint, 18, HORIZONTAL_ALIGNMENT_RIGHT, r.size.x - 14.0)
			if not two_player:
				var tag := "이동" if int(perk["pool"]) == 0 else "조준"
				_text(r.position + Vector2(0, 38), tag, 14, C_GEM if int(perk["pool"]) == 0 else C_FOCUS, HORIZONTAL_ALIGNMENT_RIGHT, r.size.x - 52.0)
			if pick_age < LEVELUP_INPUT_LOCK_SEC:
				ui.draw_rect(r, Color(0.12, 0.08, 0.04, 0.40))
			elif pick_age < LEVELUP_INPUT_LOCK_SEC + LEVELUP_READY_FLASH_SEC:
				var glow := 1.0 - (pick_age - LEVELUP_INPUT_LOCK_SEC) / LEVELUP_READY_FLASH_SEC
				ui.draw_rect(r.grow(-5), Color(C_GOLD, glow), false, 4.0)
		if chosen[p] != -1 and two_player:
			_text(Vector2(r0.position.x, r0.position.y + 3 * 112 + 10), "선택 완료 — 상대를 기다리는 중", 18, C_GEM)


func _draw_dead() -> void:
	ui.draw_rect(Rect2(Vector2.ZERO, VIEW), Color(0, 0, 0, 0.32))
	_panel(Rect2(332, 38, 616, 202), "wood")
	_panel(Rect2(420, 454, 440, 90 + maxi(0, history.size() - 1) * 26), "wood")
	_text(Vector2(0, 120), "쓰러졌다", 56, C_HP, HORIZONTAL_ALIGNMENT_CENTER, 1280.0)
	_text(Vector2(0, 175), "생존 %s  ·  레벨 %d  ·  처치 %d" % [_fmt_time(run_time), level, kills], 26, Color.WHITE, HORIZONTAL_ALIGNMENT_CENTER, 1280.0)
	_text(Vector2(0, 218), "[R] 같은 모드·무기로 다시     [M] 메인 화면", 20, C_GOLD, HORIZONTAL_ALIGNMENT_CENTER, 1280.0)
	_text(Vector2(0, 492), "이번 세션 기록", 20, Color.WHITE, HORIZONTAL_ALIGNMENT_CENTER, 1280.0)
	for i in history.size():
		var h: Dictionary = history[i]
		var s := "%s   %s   레벨 %d   처치 %d" % [h["mode"], _fmt_time(h["time"]), h["level"], h["kills"]]
		_text(Vector2(0, 524 + i * 26), s, 18, Color(1, 1, 1, 0.85), HORIZONTAL_ALIGNMENT_CENTER, 1280.0)


# ---------------- autotest (evidence capture) ----------------

func _bot_move() -> Vector2:
	if run_time >= BOT_HOLD_POSITION_SEC and not shots_taken.has("last-heart"):
		return Vector2.ZERO
	var away := Vector2.ZERO
	for e in enemies:
		var d: Vector2 = p_pos - e["pos"]
		var l := d.length()
		if l < 260.0 and l > 0.1:
			away += d / l * (260.0 - l)
	var seek := Vector2.from_angle(run_time * 0.6)
	var best := INF
	for g in gems:
		var gd: Vector2 = g["pos"] - p_pos
		if gd.length_squared() < best:
			best = gd.length_squared()
			seek = gd.normalized()
	return (away.normalized() * 0.8 + seek * 0.6).limit_length(1.0)


func _bot_wants_dash() -> bool:
	if dash_cd > 0.0 or run_time < 5.0 or run_time >= BOT_HOLD_POSITION_SEC:
		return false
	if not shots_taken.has("06-dash"):
		return true
	var t := _nearest_enemy()
	return t >= 0 and p_pos.distance_to(enemies[t]["pos"]) < 60.0


## Bot P2: crosshair chases the nearest enemy at a speed scaled by focus; focuses 3.5 s of every 7 s.
func _bot_gun(factor: float, delta: float) -> Dictionary:
	var t := _nearest_enemy()
	if t >= 0:
		var target := _to_screen(enemies[t]["pos"]).clamp(Vector2(80, 80), VIEW - Vector2(80, 110))  # keep crosshair VFX on screen for evidence
		crosshair = crosshair.move_toward(target, BOT_AIM_SPEED * factor * delta)
	var m := _to_world(crosshair) - p_pos
	if m.length() > 4.0:
		aim_dir = m.normalized()
	var ph := fmod(run_time, BOT_CHARGE_PERIOD)
	var want_rmb := false
	for w in BOT_CHARGE_HOLDS:
		if ph >= w[0] and ph < w[1]:
			want_rmb = true
	if clicktest_frames > 0:
		want_rmb = false
	else:
		_bot_button(MOUSE_BUTTON_LEFT, t >= 0, crosshair)
	_bot_button(MOUSE_BUTTON_RIGHT, want_rmb, crosshair)
	# buttons go through Input like a real mouse; read them back the same way the mouse path does
	var lmb := Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT)
	if fire_block and not lmb:
		fire_block = false
	return {"fire": lmb and not fire_block, "focus": Input.is_mouse_button_pressed(MOUSE_BUTTON_RIGHT)}


## Injects a mouse button event (autotest) so it reaches _input and Input state like a real click.
func _bot_button(btn: MouseButton, down: bool, pos: Vector2) -> void:
	if bool(bot_btn.get(btn, false)) == down:
		return
	bot_btn[btn] = down
	var ev := InputEventMouseButton.new()
	ev.device = BOT_DEVICE
	ev.button_index = btn
	ev.pressed = down
	ev.position = pos
	ev.global_position = pos
	Input.parse_input_event(ev)


func _bot_key(k: int) -> void:
	for down in [true, false]:
		var ev := InputEventKey.new()
		ev.device = BOT_DEVICE
		ev.keycode = k as Key
		ev.physical_keycode = k as Key
		ev.pressed = down
		Input.parse_input_event(ev)


## Autotest: menu → weapon select via injected keys / clicks, with screenshots.
func _autotest_menu() -> void:
	if _autotest_options_menu():
		return
	if screen == "menu":
		if menu_step == 0 and menu_timer > 0.3:
			menu_step = 1
			_bot_key(KEY_DOWN)
			if not two_player:
				_bot_key(KEY_UP)
		elif menu_step == 1 and menu_timer > 0.7:
			menu_step = 2
			_snap("00a-menu")
		elif menu_step == 2 and menu_timer > 1.2:
			menu_step = 3
			_bot_key(KEY_ENTER)
	elif screen in ["character", "weapon"]:
		if menu_step == 0 and menu_timer > 0.5:
			menu_step = 1
			_snap("00-character" if screen == "character" else "00b-weapon")
		elif menu_step == 1 and menu_timer > 1.0:
			menu_step = 2
			var c := _menu_rect(character_sel if screen == "character" else 0).get_center()
			_bot_button(MOUSE_BUTTON_LEFT, true, c)
			_bot_button(MOUSE_BUTTON_LEFT, false, c)


func _bot_choice(p: int) -> int:
	var best := 0
	var best_score := INF
	for i in offers[p].size():
		var idx: int = offers[p][i]
		var rank := BOT_PICK_ORDER.find(TRAITS[idx]["id"])
		var pool: int = TRAITS[idx]["pool"]
		var have: int = traits_taken[pool].count(idx)
		var score: float = float(rank) + have * 3.0 + traits_taken[pool].size() * 2.0
		if have == 1 and not _has_stacked_trait():
			score -= 100.0  # take one trait twice so the ×N grouping gets captured
		if score < best_score:
			best_score = score
			best = i
	return best


## Oldest age of a live fx using `sheet`, or -1 when none is playing.
func _fx_age(sheet: String) -> float:
	var best := -1.0
	for f in fx:
		if f["sheet"] == sheet:
			best = maxf(best, f["age"])
	return best


func _has_stacked_trait() -> bool:
	for pool in 2:
		for idx in traits_taken[pool]:
			if traits_taken[pool].count(idx) > 1:
				return true
	return false


func _traits_total() -> int:
	return traits_taken[0].size() + traits_taken[1].size()


func _autotest_pick(delta: float) -> void:
	auto_pick_timer += delta
	var mouse_player := 1 if two_player else 0
	if bot_pick_number == 2 and not bot_probe_sent and pick_age >= 0.2:
		bot_probe_sent = true
		var target := _card_rect(mouse_player, _bot_choice(mouse_player)).get_center()
		_bot_button(MOUSE_BUTTON_LEFT, false, target)
		_bot_button(MOUSE_BUTTON_LEFT, true, target)
		_bot_key(KEY_1)
		_snap("levelup-lock")
	if not bot_hold_checked and pick_age >= 0.70:
		bot_hold_checked = true
		_log("LEVELUP_LOCK check n=%d left_held=%s chosen=%s" % [bot_pick_number, Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT), chosen])
	if auto_pick_timer < 1.0 or not shots_taken.has("02-levelup"):
		return
	if _traits_total() >= 3 and not shots_taken.has("03-levelup-traits"):
		return
	if _has_stacked_trait() and not shots_taken.has("03b-levelup-stacked"):
		return
	if two_player and chosen[0] == -1:
		_bot_key(KEY_1 + _bot_choice(0))
		return
	var p := 1 if two_player else 0
	if chosen[p] != -1:
		return
	# release RMB inside the menu (charge must cancel), then click the card and keep LMB held
	_bot_button(MOUSE_BUTTON_RIGHT, false, crosshair)
	_bot_button(MOUSE_BUTTON_LEFT, false, crosshair)
	var c := _card_rect(p, _bot_choice(p)).get_center()
	_bot_button(MOUSE_BUTTON_LEFT, true, c)
	clicktest_frames = CLICKTEST_FRAMES
	auto_pick_timer = -1000.0  # one click per pick screen; _start_pick resets the timer
	_log("CLICKTEST card click t=%.2f ammo=%d fire_cd=%.2f (LMB stays held %d frames)" % [run_time, ammo, fire_cd, CLICKTEST_FRAMES])


func _autotest_tick() -> void:
	if screen != "game":
		return
	if options_test and pause_bot_step < 0 and run_time >= 20.0 and not picking and not dead:
		pause_bot_step = 0
		pause_bot_t = 0.0
		pause_run_time = run_time
		pause_enemy = enemies[0]["pos"] if not enemies.is_empty() else Vector2.ZERO
		_log("PAUSE bot presses Esc t=%.3f" % run_time)
		_bot_key(KEY_ESCAPE)
	if run_time >= 8.0 and not picking and not dead and invuln <= 0.0 and moving:
		if not shots_taken.has("animal-split") and last_move.normalized().dot(aim_dir) < 0.25 and _dir8(aim_dir) in ["e", "w", "se", "sw"]:
			_snap("animal-split")
		if not shots_taken.has("animal-north") and _dir8(aim_dir) == "n" and last_move.normalized().dot(aim_dir) < 0.0:
			_snap("animal-north")
	if run_time >= 8.0 and not shots_taken.has("01-early"):
		_snap("01-early")
	if picking and auto_pick_timer > 0.4 and not shots_taken.has("02-levelup"):
		_snap("02-levelup")
	if picking and auto_pick_timer > 0.4 and _traits_total() >= 3 and not shots_taken.has("03-levelup-traits"):
		_snap("03-levelup-traits")
	if picking and auto_pick_timer > 0.4 and _has_stacked_trait() and not shots_taken.has("03b-levelup-stacked"):
		_snap("03b-levelup-stacked")
	if not picking and not dead:
		if reload_t > 0.0 and reload_t < reload_len * 0.6 and run_time > 2.0 and not shots_taken.has("04-reload"):
			_snap("04-reload")
		if _focus_ratio() >= 1.0 and not shots_taken.has("05-focus"):
			_snap("05-focus")
		if not shots_taken.has("06-dash") and _fx_age("dash-dust") >= 0.09:
			_snap("06-dash")
		if not shots_taken.has("07a-explosion") and _fx_age("dynamite-explosion") >= 0.12:
			_snap("07a-explosion")
		if not shots_taken.has("07b-dynamite-trail") and dynamites.size() > 0 and float(dynamites[0]["t"]) > 0.2:
			_snap("07b-dynamite-trail")
		if not shots_taken.has("07c-knife-slash") and _fx_age("knife-slash") >= 0.06:
			_snap("07c-knife-slash")
	if not picking and not dead:
		var visible_area := Rect2(Vector2(100, 100), VIEW - Vector2(200, 200))
		if not shots_taken.has("enemy-bullet"):
			for shot in hostile_shots:
				if SHOT_LIFE - float(shot["life"]) > 0.15 and visible_area.has_point(_to_screen(shot["pos"])):
					_snap("enemy-bullet")
					break
		if not shots_taken.has("enemy-explosion"):
			for effect in fx:
				if effect["sheet"] == "enemy-explosion" and effect["age"] >= 0.12 and visible_area.has_point(_to_screen(effect["pos"])):
					_snap("enemy-explosion")
					break
		if hurt_flash > 0.0 and not shots_taken.has("hearts-hit"):
			_snap("hearts-hit")
		if p_hp == 1 and not shots_taken.has("last-heart"):
			_snap("last-heart")
		for e in enemies:
			var kind: String = e["kind"]
			if e["phase"] == "warn" and float(WARN_TIME[kind]) - float(e["timer"]) >= 0.20 and not shots_taken.has(kind) and Rect2(Vector2(130, 100), VIEW - Vector2(260, 200)).has_point(_to_screen(e["pos"])):
				_snap(kind)
	if not picking and not dead:
		for minute in [1, 2, 3]:
			var label := "density-%dm" % minute
			if run_time >= minute * DENSITY_MINUTE and not shots_taken.has(label):
				_snap(label)
	if run_time >= 66.0 and not picking and not dead and not shots_taken.has("10-fast-enemies"):
		for e in enemies:
			if e["fast"] and Rect2(Vector2(160, 120), VIEW - Vector2(320, 240)).has_point(_to_screen(e["pos"])):
				_snap("10-fast-enemies")
				break
	if run_time >= 30.0 and not shots_taken.has("08-mid"):
		_snap("08-mid")
	if run_time >= BOT_FORCED_DEATH_SEC and not dead and not picking:
		_die()  # direct: regen would refill hp before the next death check
	if dead and death_t > 0.6 and not shots_taken.has("09-dead"):
		_snap("09-dead", true)


func _snap(label: String, quit_after := false) -> void:
	shots_taken[label] = true
	if shot_dir != "":
		await RenderingServer.frame_post_draw
		var img := get_viewport().get_texture().get_image()
		img.save_png(shot_dir.path_join("%s-%s.png" % [label, "2p" if two_player else "1p"]))
	if quit_after:
		sound.stop_all()
		# Let the audio mixer release active MP3 voices even in accelerated bot runs.
		var deadline := Time.get_ticks_msec() + 200
		while Time.get_ticks_msec() < deadline:
			await get_tree().process_frame
		get_tree().quit()


# ---------------- options / pause (T-20261202-44) ----------------

func _settings_path() -> String:
	return SETTINGS_PATH_BOT if autotest else SETTINGS_PATH


func _load_settings() -> void:
	var cfg := ConfigFile.new()
	var err := cfg.load(_settings_path())
	for bus in VOLUME_BUSES:
		volumes[bus] = clampi(int(cfg.get_value("audio", bus.to_lower(), VOLUME_DEFAULTS[bus])), 0, 100)
		_apply_volume(bus)
	_log("OPTIONS loaded path=%s found=%s %s" % [_settings_path(), err == OK, _volume_summary()])


func _save_settings() -> void:
	var cfg := ConfigFile.new()
	for bus in VOLUME_BUSES:
		cfg.set_value("audio", bus.to_lower(), volumes[bus])
	var err := cfg.save(_settings_path())
	_log("OPTIONS saved ok=%s %s" % [err == OK, _volume_summary()])


func _volume_summary() -> String:
	var parts: Array = []
	for bus in VOLUME_BUSES:
		var idx := AudioServer.get_bus_index(bus)
		parts.append("%s=%d(%.1fdB%s)" % [bus.to_lower(), volumes[bus], AudioServer.get_bus_volume_db(idx), ",mute" if AudioServer.is_bus_mute(idx) else ""])
	return " ".join(parts)


## Bus gain from a 0-100 slider: linear_to_db so equal slider steps sound even; 0 mutes.
func _apply_volume(bus: String) -> void:
	var idx := AudioServer.get_bus_index(bus)
	if idx < 0:
		return
	var v: float = volumes[bus] / 100.0
	AudioServer.set_bus_mute(idx, v <= 0.0)
	AudioServer.set_bus_volume_db(idx, linear_to_db(maxf(v, 0.0001)))


func _set_volume(bus: String, value: int) -> void:
	value = clampi(value, 0, 100)
	if value == volumes[bus]:
		return
	volumes[bus] = value
	_apply_volume(bus)
	if bus == "SFX" and Time.get_ticks_msec() - sfx_preview_at >= SFX_PREVIEW_MS:
		sfx_preview_at = Time.get_ticks_msec()
		sound.play_cue("card_select", run_time)


## Overlay guard: in autotest only bot-injected key/mouse events count (a person using the PC
## must not steer the bot), and mouse buttons wait OVERLAY_CLICK_LOCK after an overlay opens.
func _ignored_overlay_event(event: InputEvent) -> bool:
	var keyish := event is InputEventKey or event is InputEventMouse
	if autotest and keyish and event.device != BOT_DEVICE:
		return true
	return event is InputEventMouseButton and overlay_age < OVERLAY_CLICK_LOCK


func _open_options() -> void:
	overlay_age = 0.0
	options_open = true
	opt_sel = 0
	opt_drag = -1
	_log("OPTIONS open from=%s" % ("pause" if paused else screen))


func _close_options() -> void:
	options_open = false
	opt_drag = -1
	_save_settings()
	sound.play_cue("menu_select", run_time)


func _opt_row(i: int) -> Rect2:
	return Rect2(380, 206 + i * 84, 520, 72)


func _opt_track(i: int) -> Rect2:
	var r := _opt_row(i)
	return Rect2(r.position.x + 140, r.position.y + 30, 280, 14)


func _opt_close() -> Rect2:
	return Rect2(540, 466, 200, 56)


func _opt_value_at(i: int, x: float) -> int:
	var t := _opt_track(i)
	return roundi(clampf((x - t.position.x) / t.size.x, 0.0, 1.0) * 100.0)


func _options_input(event: InputEvent) -> void:
	var prev := opt_sel
	var step := 0
	var close := false
	if event is InputEventKey and event.pressed:
		var k: int = event.physical_keycode
		if k in [KEY_LEFT, KEY_A]:
			step = -1
		elif k in [KEY_RIGHT, KEY_D]:
			step = 1
		elif not event.echo:
			if k in [KEY_UP, KEY_W]:
				opt_sel = posmod(opt_sel - 1, 4)
			elif k in [KEY_DOWN, KEY_S]:
				opt_sel = posmod(opt_sel + 1, 4)
			elif k in [KEY_ESCAPE, KEY_ENTER, KEY_KP_ENTER, KEY_SPACE, KEY_BACKSPACE]:
				close = true
	elif event is InputEventJoypadButton and event.pressed:
		match event.button_index:
			JOY_BUTTON_DPAD_UP:
				opt_sel = posmod(opt_sel - 1, 4)
			JOY_BUTTON_DPAD_DOWN:
				opt_sel = posmod(opt_sel + 1, 4)
			JOY_BUTTON_DPAD_LEFT:
				step = -1
			JOY_BUTTON_DPAD_RIGHT:
				step = 1
			JOY_BUTTON_A, JOY_BUTTON_B, JOY_BUTTON_START:
				close = true
	elif event is InputEventMouseButton and event.button_index == MOUSE_BUTTON_LEFT:
		if event.pressed:
			for i in VOLUME_BUSES.size():
				if _opt_track(i).grow_individual(12, 16, 12, 16).has_point(event.position):
					opt_sel = i
					opt_drag = i
					_set_volume(VOLUME_BUSES[i], _opt_value_at(i, event.position.x))
			if opt_drag < 0 and _opt_close().has_point(event.position):
				close = true
		elif opt_drag >= 0:
			opt_drag = -1
			_save_settings()
	elif event is InputEventMouseMotion:
		if opt_drag >= 0:
			_set_volume(VOLUME_BUSES[opt_drag], _opt_value_at(opt_drag, event.position.x))
		else:
			for i in 4:
				if (_opt_close() if i == 3 else _opt_row(i)).has_point(event.position):
					opt_sel = i
	if step != 0 and opt_sel < VOLUME_BUSES.size():
		var bus: String = VOLUME_BUSES[opt_sel]
		_set_volume(bus, int(volumes[bus]) + step * VOLUME_STEP)
		_save_settings()
	if prev != opt_sel:
		sound.play_cue("menu_move", run_time)
	if close:
		_close_options()


func _draw_options() -> void:
	ui.draw_rect(Rect2(Vector2.ZERO, VIEW), Color(0, 0, 0, 0.5))
	_panel(Rect2(340, 120, 600, 460), "wood")
	_text(Vector2(0, 178), "옵션", 40, C_GOLD, HORIZONTAL_ALIGNMENT_CENTER, VIEW.x)
	for i in VOLUME_BUSES.size():
		var bus: String = VOLUME_BUSES[i]
		var r := _opt_row(i)
		_panel(r, "paper")
		if i == opt_sel:
			ui.draw_rect(r.grow(-5.0), C_GOLD, false, 3.0)
		_ink(r.position + Vector2(22, 46), VOLUME_LABELS[bus], 24)
		var t := _opt_track(i)
		var k: float = volumes[bus] / 100.0
		ui.draw_rect(t, Color(PAPER_INK, 0.35))
		ui.draw_rect(Rect2(t.position, Vector2(t.size.x * k, t.size.y)), C_GOLD)
		ui.draw_rect(t, PAPER_INK, false, 2.0)
		var knob := Rect2(t.position + Vector2(t.size.x * k - 6, -7), Vector2(12, 28))
		ui.draw_rect(knob, C_PLAYER)
		ui.draw_rect(knob, PAPER_INK, false, 2.0)
		_ink(r.position + Vector2(0, 46), "음소거" if volumes[bus] == 0 else "%d%%" % volumes[bus], 22, HORIZONTAL_ALIGNMENT_RIGHT, r.size.x - 20.0)
	var c := _opt_close()
	_panel(c, "paper")
	if opt_sel == 3:
		ui.draw_rect(c.grow(-5.0), C_GOLD, false, 3.0)
	_ink(c.position + Vector2(0, 37), "닫기", 24, HORIZONTAL_ALIGNMENT_CENTER, c.size.x)
	_text(Vector2(0, 560), "↑↓ 항목 · ←→ 5%씩 · 마우스 드래그 · Esc/Enter 닫기", 16, Color(1, 1, 1, 0.85), HORIZONTAL_ALIGNMENT_CENTER, VIEW.x)


func _set_paused(on: bool) -> void:
	overlay_age = 0.0
	paused = on
	pause_sel = 0
	if on:
		_reset_focus("pause")
		rmb_prev = false
		pending_charge = -1.0
	else:
		fire_block = true  # the click that resumed must not fire
	_log("PAUSE %s t=%.3f" % ["on" if on else "off", run_time])


func _pause_rect(i: int) -> Rect2:
	return Rect2(490, 256 + i * 86, 300, 70)


func _pause_confirm(i: int) -> void:
	sound.play_cue("menu_select", run_time)
	match i:
		0:
			_set_paused(false)
		1:
			_open_options()
		2:
			_set_paused(false)
			_go_menu()


func _pause_input(event: InputEvent) -> void:
	var prev := pause_sel
	if event is InputEventKey and event.pressed and not event.echo:
		var k: int = event.physical_keycode
		if k in [KEY_UP, KEY_W]:
			pause_sel = posmod(pause_sel - 1, PAUSE_ITEMS.size())
		elif k in [KEY_DOWN, KEY_S]:
			pause_sel = posmod(pause_sel + 1, PAUSE_ITEMS.size())
		elif k in [KEY_ENTER, KEY_KP_ENTER, KEY_SPACE]:
			_pause_confirm(pause_sel)
			return
		elif k >= KEY_1 and k < KEY_1 + PAUSE_ITEMS.size():
			_pause_confirm(k - KEY_1)
			return
		elif k == KEY_ESCAPE:
			_set_paused(false)
			return
	elif event is InputEventJoypadButton and event.pressed:
		match event.button_index:
			JOY_BUTTON_DPAD_UP:
				pause_sel = posmod(pause_sel - 1, PAUSE_ITEMS.size())
			JOY_BUTTON_DPAD_DOWN:
				pause_sel = posmod(pause_sel + 1, PAUSE_ITEMS.size())
			JOY_BUTTON_A:
				_pause_confirm(pause_sel)
				return
			JOY_BUTTON_B, JOY_BUTTON_START:
				_set_paused(false)
				return
	elif event is InputEventMouseMotion:
		for i in PAUSE_ITEMS.size():
			if _pause_rect(i).has_point(event.position):
				pause_sel = i
	elif event is InputEventMouseButton and event.pressed and event.button_index == MOUSE_BUTTON_LEFT:
		for i in PAUSE_ITEMS.size():
			if _pause_rect(i).has_point(event.position):
				_pause_confirm(i)
				return
	if prev != pause_sel:
		sound.play_cue("menu_move", run_time)


func _draw_pause() -> void:
	ui.draw_rect(Rect2(Vector2.ZERO, VIEW), Color(0, 0, 0, 0.5))
	_panel(Rect2(450, 156, 380, 400), "wood")
	_text(Vector2(0, 222), "일시정지", 38, C_GOLD, HORIZONTAL_ALIGNMENT_CENTER, VIEW.x)
	for i in PAUSE_ITEMS.size():
		var r := _pause_rect(i)
		_panel(r, "paper")
		if i == pause_sel:
			ui.draw_rect(r.grow(-5.0), C_GOLD, false, 3.0)
		_ink(r.position + Vector2(0, 45), PAUSE_ITEMS[i], 26, HORIZONTAL_ALIGNMENT_CENTER, r.size.x)
	_text(Vector2(0, 540), "Esc 계속하기 · ↑↓ · Enter", 16, Color(1, 1, 1, 0.85), HORIZONTAL_ALIGNMENT_CENTER, VIEW.x)


## Autotest (--options-test): main menu → 옵션 → change all three sliders (keys + a click) → Esc.
## Returns true while it owns the menu.
func _autotest_options_menu() -> bool:
	if not options_test or opt_bot_done or screen != "menu":
		return false
	var t := menu_timer
	match opt_bot_step:
		0:
			if t > 0.3:
				opt_bot_step = 1
				_bot_key(KEY_DOWN)
				_bot_key(KEY_DOWN)
		1:
			if t > 0.7:
				opt_bot_step = 2
				_snap("opt-01-main-menu")
		2:
			if t > 1.0:
				opt_bot_step = 3
				_bot_key(KEY_ENTER)
		3:
			if t > 1.4 and options_open:
				opt_bot_step = 4
				_log("OPTIONS bot before %s" % _volume_summary())
				_bot_key(KEY_LEFT)   # master -5
				_bot_key(KEY_DOWN)
				_bot_key(KEY_LEFT)   # music -5
				_bot_key(KEY_DOWN)
				_bot_key(KEY_RIGHT)  # sfx +5 (preview cue)
		4:
			if t > 1.8:
				opt_bot_step = 5
				var tr := _opt_track(1)
				var c := tr.position + Vector2(tr.size.x * 0.4, tr.size.y * 0.5)
				_bot_button(MOUSE_BUTTON_LEFT, true, c)   # click music track at 40%
				_bot_button(MOUSE_BUTTON_LEFT, false, c)
		5:
			if t > 2.2:
				opt_bot_step = 6
				_log("OPTIONS bot after %s" % _volume_summary())
				_snap("opt-02-options")
		6:
			if t > 2.6:
				opt_bot_step = 7
				_bot_key(KEY_ESCAPE)
		7:
			if t > 3.0 and not options_open:
				opt_bot_done = true
				menu_sel = 0
				menu_timer = 0.0
				menu_step = 0
				return false
	return true


## Autotest: in-game pause at t=20 → screenshot → 옵션 → close → check the world froze → resume.
func _autotest_pause(delta: float) -> void:
	if pause_bot_step < 0 or pause_bot_step > 3:
		return
	pause_bot_t += delta
	match pause_bot_step:
		0:
			if pause_bot_t > 0.4:
				pause_bot_step = 1
				_snap("opt-03-pause")
		1:
			if pause_bot_t > 0.8:
				pause_bot_step = 2
				_bot_key(KEY_DOWN)
				_bot_key(KEY_ENTER)
		2:
			if pause_bot_t > 1.2 and options_open:
				pause_bot_step = 3
				_bot_key(KEY_ESCAPE)
		3:
			if pause_bot_t > 1.6 and not options_open:
				pause_bot_step = 4
				var e_now: Vector2 = enemies[0]["pos"] if not enemies.is_empty() else Vector2.ZERO
				_log("PAUSE frozen=%s run_time %.3f -> %.3f enemy0 moved=%.3f (real %.2fs paused)" % [is_equal_approx(run_time, pause_run_time) and e_now == pause_enemy, pause_run_time, run_time, e_now.distance_to(pause_enemy), pause_bot_t])
				_bot_key(KEY_UP)
				_bot_key(KEY_ENTER)
