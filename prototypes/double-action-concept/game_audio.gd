extends Node

const VOLUME_DB := {
	"hammer_cock": -3, "revolver_fire_1": 0, "revolver_fire_2": 0, "charged_fire": 1, "charge_loop": -14,
	"reload": -3, "empty_click": -5, "dash": 2, "knife_slash": -4,
	"dynamite_throw": 4, "dynamite_blast": -5, "enemy_hit_1": -12, "enemy_hit_2": 2.9,
	"enemy_down": -1, "sniper_aim": 5, "sniper_fire": 12, "bomber_fuse": 5,
	"enemy_blast": 5, "charger_warn": 4, "player_hit": -3, "low_heart_loop": -12,
	"level_up": -4, "card_select": 2, "xp_pickup": -10, "menu_move": 2, "menu_select": 8,
}
const VARIANTS := {"enemy_hit": ["enemy_hit_1", "enemy_hit_2"], "revolver_fire": ["revolver_fire_1", "revolver_fire_2"]}
const LIMITS := {"enemy_hit": 2, "enemy_down": 4, "xp_pickup": 3, "revolver_fire": 3}
const INTERVAL_MS := {"enemy_hit": 50, "enemy_down": 50, "xp_pickup": 40, "revolver_fire": 30}
const REVOLVER_FADE_SEC := 0.05
const HIT_PITCH_VARIATION := 0.05
const DEFAULT_LIMIT := 2
const DEFAULT_INTERVAL_MS := 35
const LOOP_KEYS := ["charge_loop", "low_heart_loop"]
const MUSIC_DB := -12.0
const FADE_SEC := 0.3
const NEAR_DISTANCE := 300.0
const FAR_DISTANCE := 760.0
const FAR_DB := -18.0

var streams := {}
var pools := {}
var last_play := {}
var variant_index := {}
var played_frame := {}
var revolver_order: Array[AudioStreamPlayer] = []
var tail_fades := {}
var music := AudioStreamPlayer.new()
var fade: Tween
var log_events := false
var pitch_rng := RandomNumberGenerator.new()


func setup(root: String, logging: bool) -> void:
	log_events = logging
	for bus in ["Music", "SFX"]:
		if AudioServer.get_bus_index(bus) == -1:
			AudioServer.add_bus()
			var index := AudioServer.bus_count - 1
			AudioServer.set_bus_name(index, bus)
			AudioServer.set_bus_send(index, "Master")
	for key in VOLUME_DB:
		var stream := AudioStreamMP3.load_from_file(root.path_join("sfx/%s.mp3" % key))
		stream.loop = key in LOOP_KEYS
		streams[key] = stream
	music.stream = AudioStreamMP3.load_from_file(root.path_join("bgm/menu_1.mp3"))
	(music.stream as AudioStreamMP3).loop = true
	music.bus = "Music"
	add_child(music)


func menu_music(enabled: bool, t: float) -> void:
	if fade:
		fade.kill()
	if enabled:
		music.volume_db = MUSIC_DB
		if not music.playing:
			music.play()
			_log(t, "menu_1", MUSIC_DB)
	elif music.playing:
		fade = create_tween()
		fade.tween_property(music, "volume_db", -80.0, FADE_SEC)
		fade.tween_callback(music.stop)


func _voice(group: String, limit: int) -> AudioStreamPlayer:
	if not pools.has(group):
		pools[group] = []
	for voice in pools[group]:
		if not voice.playing:
			return voice
	if pools[group].size() >= limit:
		return null
	var voice := AudioStreamPlayer.new()
	voice.bus = "SFX"
	add_child(voice)
	pools[group].append(voice)
	return voice


func _revolver_voice() -> AudioStreamPlayer:
	var voice := _voice("revolver_fire", LIMITS["revolver_fire"])
	if not voice:
		voice = revolver_order.front()
	revolver_order.erase(voice)
	if tail_fades.has(voice):
		tail_fades[voice].kill()
		tail_fades.erase(voice)
	for old in revolver_order:
		if old.playing and not tail_fades.has(old):
			var tween := create_tween()
			tail_fades[old] = tween
			tween.tween_property(old, "volume_db", -80.0, REVOLVER_FADE_SEC)
			tween.tween_callback(old.stop)
			break
	revolver_order.append(voice)
	return voice


# Each accepted input transition must sound, including quick successive taps.
func charge_event(key: String, t: float) -> void:
	var voice := _voice(key, 1)
	if not voice:
		voice = pools[key][0]
	voice.stream = streams[key]
	voice.volume_db = VOLUME_DB[key]
	voice.play()
	_log(t, key, voice.volume_db)


func play_cue(group: String, t: float, distance := 0.0) -> void:
	var now := Time.get_ticks_msec()
	var frame := Engine.get_process_frames()
	if distance >= FAR_DISTANCE or played_frame.get(group, -1) == frame:
		return
	if now - int(last_play.get(group, -10000)) < int(INTERVAL_MS.get(group, DEFAULT_INTERVAL_MS)):
		return
	var voice := _revolver_voice() if group == "revolver_fire" else _voice(group, LIMITS.get(group, DEFAULT_LIMIT))
	if not voice:
		return
	var key := group
	if VARIANTS.has(group):
		var index: int = variant_index.get(group, 0)
		key = VARIANTS[group][index]
		variant_index[group] = (index + 1) % VARIANTS[group].size()
	last_play[group] = now
	played_frame[group] = frame
	voice.stream = streams[key]
	voice.volume_db = VOLUME_DB[key] + FAR_DB * clampf(inverse_lerp(NEAR_DISTANCE, FAR_DISTANCE, distance), 0.0, 1.0)
	voice.pitch_scale = pitch_rng.randf_range(0.97, 1.03) if group == "revolver_fire" else 1.0
	if group == "enemy_hit":
		voice.pitch_scale = pitch_rng.randf_range(1.0 - HIT_PITCH_VARIATION, 1.0 + HIT_PITCH_VARIATION)
	voice.play()
	_log(t, key, voice.volume_db)


func set_loop(key: String, enabled: bool, t: float) -> void:
	if not enabled:
		if pools.has(key):
			var voice: AudioStreamPlayer = pools[key][0]
			if voice.playing:
				voice.stop()
		return
	var voice := _voice(key, 1)
	if voice:
		voice.stream = streams[key]
		voice.volume_db = VOLUME_DB[key]
		voice.play()
		_log(t, key, voice.volume_db)


func _log(t: float, key: String, db: float) -> void:
	if log_events:
		print("SFX t=%.2f name=%s vol=%.1f" % [t, key, db])


func stop_all() -> void:
	if fade:
		fade.kill()
	for player in get_children():
		player.stop()
