# PROTOTYPE - NOT FOR PRODUCTION
# Question: 총잡이 하나를 P1(이동)·P2(조준·사격)가 나눠 조종하고 레벨업마다 각자 특성을 고르면 혼자보다 재미있는가?
# Date: 2026-11-28
extends Node2D

# --- placeholder palette (sand / sunset / dark silhouettes) ---
const C_SAND := Color("d9a066")
const C_SAND_DARK := Color("cf955b")
const C_CACTUS := Color("5b7a3a")
const C_ROCK := Color("8a6a4f")
const C_PLAYER := Color("f4e4c1")
const C_HAT := Color("5a3a22")
const C_GUN := Color("2a2a2a")
const C_ENEMY := Color("2b1d2e")
const C_FAST := Color("7a1f2b")
const C_BULLET := Color("fff2a8")
const C_GEM := Color("5fd3c8")
const C_HP := Color("c0392b")
const C_GOLD := Color("f1c40f")

const TILE := 64.0
const CELL := 40.0
const PLAYER_R := 12.0
const ENEMY_R := 12.0
const SPAWN_RADIUS := 780.0
const MAX_ENEMIES := 350
const CONTACT_DPS := 14.0

const TRAITS = [
	{"id": "rate", "name": "속사", "desc": "연사 속도 +25%"},
	{"id": "dmg", "name": "대구경 탄", "desc": "피해 +30%"},
	{"id": "pierce", "name": "관통탄", "desc": "탄이 적 1명을 더 관통"},
	{"id": "multi", "name": "산탄", "desc": "한 번에 탄 +1발"},
	{"id": "boots", "name": "박차 장화", "desc": "이동 속도 +12%"},
	{"id": "magnet", "name": "금속 탐지기", "desc": "경험치 줍는 범위 +40%"},
	{"id": "heart", "name": "강철 심장", "desc": "최대 체력 +20, 즉시 20 회복"},
	{"id": "barrel", "name": "긴 총열", "desc": "탄속 +25%, 사거리 +10%"},
	{"id": "regen", "name": "위스키", "desc": "초당 체력 1 회복"},
]

var two_player := false
var autotest := false
var shot_dir := ""
var font: SystemFont

# player stats
var p_pos := Vector2.ZERO
var p_hp := 100.0
var p_max_hp := 100.0
var move_speed := 170.0
var fire_interval := 0.32
var damage := 10.0
var bullet_speed := 560.0
var bullet_life := 0.9
var pierce := 0
var shots := 1
var pickup_r := 110.0
var regen := 0.0

# run state
var aim_dir := Vector2.RIGHT
var aim_with_stick := false
var fire_cd := 0.0
var run_time := 0.0
var level := 1
var xp := 0
var xp_need := 3
var kills := 0
var enemies: Array = []
var bullets: Array = []
var gems: Array = []
var next_id := 0
var spawn_cd := 0.0
var dead := false
var picking := false
var offers: Array = [[], []]
var chosen: Array = [-1, -1]
var pending_levels := 0
var traits_taken: Array = [[], []]
var history: Array = []
var hurt_flash := 0.0
var muzzle := 0.0

var cam: Camera2D
var ui: Node2D

# autotest
var auto_pick_timer := 0.0
var shots_taken := {}


func _ready() -> void:
	font = SystemFont.new()
	font.font_names = PackedStringArray(["Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans CJK KR", "sans-serif"])
	for a in OS.get_cmdline_user_args():
		if a == "--autotest":
			autotest = true
		elif a == "--two":
			two_player = true
		elif a.begins_with("--shot-dir="):
			shot_dir = a.substr(11)
	if autotest:
		seed(7)
	cam = Camera2D.new()
	add_child(cam)
	cam.make_current()
	var layer := CanvasLayer.new()
	add_child(layer)
	ui = Node2D.new()
	layer.add_child(ui)
	ui.draw.connect(_draw_ui)
	reset_run()


func reset_run() -> void:
	p_pos = Vector2.ZERO
	p_max_hp = 100.0
	p_hp = p_max_hp
	move_speed = 170.0
	fire_interval = 0.32
	damage = 10.0
	bullet_speed = 560.0
	bullet_life = 0.9
	pierce = 0
	shots = 1
	pickup_r = 110.0
	regen = 0.0
	fire_cd = 0.0
	run_time = 0.0
	level = 1
	xp = 0
	xp_need = 3
	kills = 0
	enemies = []
	bullets = []
	gems = []
	spawn_cd = 0.5
	dead = false
	picking = false
	chosen = [-1, -1]
	pending_levels = 0
	traits_taken = [[], []]


func _process(delta: float) -> void:
	delta = minf(delta, 0.05)
	if not dead and not picking:
		_simulate(delta)
	elif picking and autotest:
		_autotest_pick(delta)
	if autotest:
		_autotest_tick()
	cam.position = p_pos
	queue_redraw()
	ui.queue_redraw()


func _simulate(delta: float) -> void:
	run_time += delta
	hurt_flash = maxf(0.0, hurt_flash - delta)
	muzzle = maxf(0.0, muzzle - delta)
	# P1: body
	p_pos += _read_move() * move_speed * delta
	# P2: gun
	var firing := _read_aim_and_fire()
	fire_cd -= delta
	if firing and fire_cd <= 0.0:
		fire_cd = fire_interval
		_shoot()
	if regen > 0.0:
		p_hp = minf(p_max_hp, p_hp + regen * delta)
	_spawn(delta)
	_update_enemies(delta)
	_update_bullets(delta)
	_update_gems(delta)
	if p_hp <= 0.0:
		_die()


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


func _read_aim_and_fire() -> bool:
	if autotest:
		var t := _nearest_enemy()
		if t >= 0:
			var d: Vector2 = enemies[t]["pos"] - p_pos
			aim_dir = d.normalized()
			return true
		return false
	var pads := Input.get_connected_joypads()
	if pads.size() > 0:
		var pad: int = pads[pads.size() - 1]
		var s := Vector2(Input.get_joy_axis(pad, JOY_AXIS_RIGHT_X), Input.get_joy_axis(pad, JOY_AXIS_RIGHT_Y))
		if s.length() > 0.35:
			aim_with_stick = true
			aim_dir = s.normalized()
			return true
		if aim_with_stick and Input.get_joy_axis(pad, JOY_AXIS_TRIGGER_RIGHT) > 0.3:
			return true
	if not aim_with_stick:
		var m := get_global_mouse_position() - p_pos
		if m.length() > 4.0:
			aim_dir = m.normalized()
	return Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT)


func _input(event: InputEvent) -> void:
	if event is InputEventMouseMotion:
		aim_with_stick = false
	if event is InputEventKey and event.pressed and not event.echo:
		var k: int = event.physical_keycode
		if k == KEY_F1:
			two_player = not two_player
			reset_run()
		elif k == KEY_R and dead:
			reset_run()
		elif picking and (k == KEY_1 or k == KEY_2 or k == KEY_3):
			_pick(0, k - KEY_1)
	if event is InputEventMouseButton and event.pressed and event.button_index == MOUSE_BUTTON_LEFT and picking:
		var p := 1 if two_player else 0
		var mp := ui.get_local_mouse_position()
		for i in 3:
			if _card_rect(p, i).has_point(mp):
				_pick(p, i)


# ---------------- simulation ----------------

func _shoot() -> void:
	muzzle = 0.06
	var spread := 0.14
	for i in shots:
		var ang := aim_dir.angle() + (i - (shots - 1) / 2.0) * spread
		var d := Vector2.from_angle(ang)
		bullets.append({"pos": p_pos + d * 22.0, "vel": d * bullet_speed, "life": bullet_life, "hit": []})


func _spawn(delta: float) -> void:
	spawn_cd -= delta
	if spawn_cd > 0.0 or enemies.size() >= MAX_ENEMIES:
		return
	var interval := 0.55 / (1.0 + run_time / 20.0)
	if two_player:
		interval /= 1.5
	spawn_cd = maxf(0.06, interval)
	var count := 1 + int(run_time / 30.0)
	for i in count:
		var pos := p_pos + Vector2.from_angle(randf() * TAU) * SPAWN_RADIUS
		var fast := run_time > 60.0 and randf() < 0.25
		var hp := (16.0 + run_time * 0.15) * (0.6 if fast else 1.0)
		var spd := minf(115.0, 62.0 + run_time * 0.2) * (1.7 if fast else 1.0)
		enemies.append({"id": next_id, "pos": pos, "hp": hp, "speed": spd, "fast": fast, "flash": 0.0})
		next_id += 1


func _cell(pos: Vector2) -> Vector2i:
	return Vector2i(floori(pos.x / CELL), floori(pos.y / CELL))


func _update_enemies(delta: float) -> void:
	var grid := {}
	for i in enemies.size():
		var key := _cell(enemies[i]["pos"])
		if grid.has(key):
			grid[key].append(i)
		else:
			grid[key] = [i]
	var touching := 0
	var min_d := ENEMY_R * 2.0
	for i in enemies.size():
		var e: Dictionary = enemies[i]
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
		epos += (vel + push * 6.0) * delta
		if dist > SPAWN_RADIUS * 1.6:
			epos = p_pos - to_p.normalized() * SPAWN_RADIUS
		e["pos"] = epos
		e["flash"] = maxf(0.0, float(e["flash"]) - delta)
		if dist < ENEMY_R + PLAYER_R:
			touching += 1
	if touching > 0:
		p_hp -= CONTACT_DPS * minf(touching, 4) * delta
		hurt_flash = 0.12


func _update_bullets(delta: float) -> void:
	var killed := {}
	var hit_r2 := (ENEMY_R + 4.0) * (ENEMY_R + 4.0)
	for b in bullets:
		b["pos"] += b["vel"] * delta
		b["life"] -= delta
		var bpos: Vector2 = b["pos"]
		for i in enemies.size():
			if killed.has(i):
				continue
			var e: Dictionary = enemies[i]
			if b["hit"].has(e["id"]):
				continue
			if bpos.distance_squared_to(e["pos"]) < hit_r2:
				e["hp"] -= damage
				e["flash"] = 0.08
				b["hit"].append(e["id"])
				if e["hp"] <= 0.0:
					killed[i] = true
				if b["hit"].size() > pierce:
					b["life"] = 0.0
					break
	bullets = bullets.filter(func(x): return x["life"] > 0.0)
	if killed.size() > 0:
		var keep: Array = []
		for i in enemies.size():
			if killed.has(i):
				gems.append({"pos": enemies[i]["pos"], "pull": false})
				kills += 1
			else:
				keep.append(enemies[i])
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
			gained += 1
		elif l < 1600.0:
			keep.append(g)
	gems = keep
	if gained > 0:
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


func _start_pick() -> void:
	picking = true
	auto_pick_timer = 0.0
	var n := 2 if two_player else 1
	for p in 2:
		chosen[p] = -1 if p < n else 99
		var pool := range(TRAITS.size())
		pool.shuffle()
		offers[p] = pool.slice(0, 3)


func _pick(p: int, i: int) -> void:
	if not picking or chosen[p] != -1:
		return
	chosen[p] = i
	var perk: Dictionary = TRAITS[offers[p][i]]
	_apply_perk(perk["id"])
	traits_taken[p].append(perk["name"])
	if chosen[0] != -1 and chosen[1] != -1:
		pending_levels -= 1
		if pending_levels > 0:
			_start_pick()
		else:
			picking = false


func _apply_perk(id: String) -> void:
	match id:
		"rate":
			fire_interval *= 0.8
		"dmg":
			damage *= 1.3
		"pierce":
			pierce += 1
		"multi":
			shots += 1
		"boots":
			move_speed *= 1.12
		"magnet":
			pickup_r *= 1.4
		"heart":
			p_max_hp += 20.0
			p_hp = minf(p_max_hp, p_hp + 20.0)
		"barrel":
			bullet_speed *= 1.25
			bullet_life *= 1.1
		"regen":
			regen += 1.0


func _die() -> void:
	dead = true
	p_hp = 0.0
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
	var half := Vector2(700, 420)
	var x0 := floori((p_pos.x - half.x) / TILE)
	var x1 := floori((p_pos.x + half.x) / TILE)
	var y0 := floori((p_pos.y - half.y) / TILE)
	var y1 := floori((p_pos.y + half.y) / TILE)
	for tx in range(x0, x1 + 1):
		for ty in range(y0, y1 + 1):
			var origin := Vector2(tx * TILE, ty * TILE)
			var c := C_SAND if posmod(tx + ty, 2) == 0 else C_SAND_DARK
			draw_rect(Rect2(origin, Vector2(TILE, TILE)), c)
			var h := posmod(hash(Vector2i(tx, ty)), 997)
			if h % 29 == 0:
				_draw_cactus(origin + Vector2(32, 40))
			elif h % 37 == 0:
				draw_rect(Rect2(origin + Vector2(20, 34), Vector2(22, 12)), C_ROCK)
	for g in gems:
		var gp: Vector2 = g["pos"]
		draw_colored_polygon(PackedVector2Array([gp + Vector2(0, -8), gp + Vector2(6, 0), gp + Vector2(0, 8), gp + Vector2(-6, 0)]), C_GEM)
	for e in enemies:
		var ep: Vector2 = e["pos"]
		var col: Color = C_FAST if e["fast"] else C_ENEMY
		if e["flash"] > 0.0:
			col = Color.WHITE
		draw_rect(Rect2(ep + Vector2(-9, -10), Vector2(18, 22)), col)
		draw_rect(Rect2(ep + Vector2(-12, -14), Vector2(24, 4)), col)
		draw_rect(Rect2(ep + Vector2(-6, -20), Vector2(12, 7)), col)
	for b in bullets:
		var bp: Vector2 = b["pos"]
		var bv: Vector2 = b["vel"]
		draw_line(bp - bv.normalized() * 8.0, bp, C_BULLET, 3.0)
	_draw_player()


func _draw_cactus(base: Vector2) -> void:
	draw_rect(Rect2(base + Vector2(-4, -30), Vector2(8, 30)), C_CACTUS)
	draw_rect(Rect2(base + Vector2(-14, -22), Vector2(10, 5)), C_CACTUS)
	draw_rect(Rect2(base + Vector2(-14, -30), Vector2(5, 10)), C_CACTUS)
	draw_rect(Rect2(base + Vector2(4, -16), Vector2(9, 5)), C_CACTUS)
	draw_rect(Rect2(base + Vector2(9, -24), Vector2(5, 10)), C_CACTUS)


func _draw_player() -> void:
	var body := C_PLAYER
	if hurt_flash > 0.0:
		body = Color("ff8a7a")
	draw_rect(Rect2(p_pos + Vector2(-9, -10), Vector2(18, 24)), body)
	draw_rect(Rect2(p_pos + Vector2(-14, -14), Vector2(28, 5)), C_HAT)
	draw_rect(Rect2(p_pos + Vector2(-7, -21), Vector2(14, 8)), C_HAT)
	var tip := p_pos + aim_dir * 24.0
	draw_line(p_pos + aim_dir * 6.0, tip, C_GUN, 5.0)
	if muzzle > 0.0:
		var side := aim_dir.orthogonal() * 5.0
		draw_colored_polygon(PackedVector2Array([tip + side, tip + aim_dir * 14.0, tip - side]), C_GOLD)


# ---------------- drawing: UI ----------------

func _text(pos: Vector2, s: String, size: int, col := Color.WHITE, align := HORIZONTAL_ALIGNMENT_LEFT, width := -1.0) -> void:
	ui.draw_string_outline(font, pos, s, align, width, size, 6, Color(0, 0, 0, 0.85))
	ui.draw_string(font, pos, s, align, width, size, col)


func _fmt_time(t: float) -> String:
	return "%d:%02d" % [int(t) / 60, int(t) % 60]


func _card_rect(p: int, i: int) -> Rect2:
	var x := 460.0
	if two_player:
		x = 100.0 if p == 0 else 820.0
	return Rect2(x, 220.0 + i * 112.0, 360.0, 96.0)


func _draw_ui() -> void:
	ui.draw_rect(Rect2(0, 0, 1280, 10), Color(0, 0, 0, 0.5))
	ui.draw_rect(Rect2(0, 0, 1280.0 * xp / xp_need, 10), C_GEM)
	ui.draw_rect(Rect2(20, 24, 260, 18), Color(0, 0, 0, 0.5))
	ui.draw_rect(Rect2(20, 24, 260.0 * p_hp / p_max_hp, 18), C_HP)
	_text(Vector2(26, 39), "HP %d / %d" % [ceili(p_hp), int(p_max_hp)], 15)
	_text(Vector2(20, 72), "레벨 %d    처치 %d" % [level, kills], 20)
	_text(Vector2(0, 50), _fmt_time(run_time), 30, Color.WHITE, HORIZONTAL_ALIGNMENT_CENTER, 1280.0)
	var mode := "2인 — P1 이동(WASD) · P2 조준·사격(마우스)" if two_player else "1인 — 이동(WASD) + 조준·사격(마우스)"
	_text(Vector2(20, 704), mode + "      [F1] 1인/2인 전환", 16)
	var lines := ["P1: " + ", ".join(traits_taken[0]), "P2: " + ", ".join(traits_taken[1])] if two_player else ["특성: " + ", ".join(traits_taken[0])]
	for li in lines.size():
		_text(Vector2(0, 40 + li * 22), lines[li], 15, Color.WHITE, HORIZONTAL_ALIGNMENT_RIGHT, 1260.0)
	if picking:
		_draw_pick()
	if dead:
		_draw_dead()


func _draw_pick() -> void:
	ui.draw_rect(Rect2(0, 0, 1280, 720), Color(0, 0, 0, 0.45))
	var title := "레벨 업! 각자 하나씩 고르세요" if two_player else "레벨 업! 특성을 하나 고르세요"
	_text(Vector2(0, 130), title, 34, C_GOLD, HORIZONTAL_ALIGNMENT_CENTER, 1280.0)
	if pending_levels > 1:
		_text(Vector2(0, 170), "남은 레벨업 %d" % (pending_levels - 1), 18, Color.WHITE, HORIZONTAL_ALIGNMENT_CENTER, 1280.0)
	var n := 2 if two_player else 1
	var mp := ui.get_local_mouse_position()
	for p in n:
		var r0 := _card_rect(p, 0)
		if two_player:
			var header := "P1 (이동) — 숫자키 1 · 2 · 3" if p == 0 else "P2 (조준) — 마우스 클릭"
			_text(Vector2(r0.position.x, r0.position.y - 16), header, 20)
		for i in 3:
			var r := _card_rect(p, i)
			var perk: Dictionary = TRAITS[offers[p][i]]
			var bg := Color(0.16, 0.11, 0.09, 0.95)
			var border := Color(0.85, 0.7, 0.5)
			if chosen[p] == i:
				border = C_GOLD
				bg = Color(0.35, 0.25, 0.08, 0.95)
			elif chosen[p] != -1:
				bg = Color(0.1, 0.08, 0.07, 0.6)
				border = Color(0.4, 0.35, 0.3)
			elif (p == 1 or not two_player) and r.has_point(mp):
				border = Color.WHITE
			ui.draw_rect(r, bg)
			ui.draw_rect(r, border, false, 3.0)
			var key_hint := str(i + 1) if p == 0 else "클릭"
			_text(r.position + Vector2(16, 38), perk["name"], 24, C_GOLD)
			_text(r.position + Vector2(16, 72), perk["desc"], 17)
			_text(r.position + Vector2(0, 38), key_hint, 18, Color(1, 1, 1, 0.6), HORIZONTAL_ALIGNMENT_RIGHT, r.size.x - 14.0)
		if chosen[p] != -1:
			_text(Vector2(r0.position.x, r0.position.y + 3 * 112 + 10), "선택 완료 — 상대를 기다리는 중", 18, C_GEM)


func _draw_dead() -> void:
	ui.draw_rect(Rect2(0, 0, 1280, 720), Color(0, 0, 0, 0.6))
	_text(Vector2(0, 200), "쓰러졌다", 56, C_HP, HORIZONTAL_ALIGNMENT_CENTER, 1280.0)
	_text(Vector2(0, 260), "생존 %s  ·  레벨 %d  ·  처치 %d" % [_fmt_time(run_time), level, kills], 26, Color.WHITE, HORIZONTAL_ALIGNMENT_CENTER, 1280.0)
	_text(Vector2(0, 304), "[R] 다시 하기     [F1] 1인/2인 전환", 20, C_GOLD, HORIZONTAL_ALIGNMENT_CENTER, 1280.0)
	_text(Vector2(0, 380), "이번 세션 기록", 20, Color.WHITE, HORIZONTAL_ALIGNMENT_CENTER, 1280.0)
	for i in history.size():
		var h: Dictionary = history[i]
		var s := "%s   %s   레벨 %d   처치 %d" % [h["mode"], _fmt_time(h["time"]), h["level"], h["kills"]]
		_text(Vector2(0, 414 + i * 28), s, 18, Color(1, 1, 1, 0.85), HORIZONTAL_ALIGNMENT_CENTER, 1280.0)


# ---------------- autotest (evidence capture) ----------------

func _bot_move() -> Vector2:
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


func _autotest_pick(delta: float) -> void:
	auto_pick_timer += delta
	if auto_pick_timer > 1.0 and shots_taken.has("02-levelup"):
		_pick(0, 0)
		if two_player:
			_pick(1, 1)


func _autotest_tick() -> void:
	if run_time >= 8.0 and not shots_taken.has("01-early"):
		_snap("01-early")
	if picking and auto_pick_timer > 0.4 and not shots_taken.has("02-levelup"):
		_snap("02-levelup")
	if run_time >= 30.0 and not shots_taken.has("03-mid"):
		_snap("03-mid")
	if run_time >= 34.0 and not dead:
		p_hp = 0.0
	if dead and not shots_taken.has("04-dead"):
		_snap("04-dead", true)


func _snap(label: String, quit_after := false) -> void:
	shots_taken[label] = true
	if shot_dir != "":
		await RenderingServer.frame_post_draw
		var img := get_viewport().get_texture().get_image()
		img.save_png(shot_dir.path_join("%s-%s.png" % [label, "2p" if two_player else "1p"]))
	if quit_after:
		get_tree().quit()
