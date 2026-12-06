# PROJECT STATUS
current_stage: 7 (Build) - DONE, delivered; waiting for revisions (Stage 8)
slug: kakori-1925 (topic 1)
updated: 2026-12-06

## Setup
- setup.sh: SETUP OK (Remotion 4.0.250, fonts via @fontsource, textures seed 3, SFX library, pocketsphinx, 1938 basemap)
- ENV: 4 cores, 16 GB RAM, no GPU (CPU render), render_s_per_frame=0.133 -> 10-min video ~40 min
- self-test stills checked: fonts, desk, print, typewriter label, tank/burst/pulse icons OK
- web search: working

## Stage 1 - topics offered (ledger checked: only "WW2 start, Poland 1939" made)
1. The Train Robbery That Shook the Raj (Kakori 1925)
2. The Bodyguards Who Killed Indira Gandhi (1984)
3. One Wrong Turn in Sarajevo (WWI origin, 1914)
4. The Football War (El Salvador vs Honduras, 1969)
5. The Great Train Robbery (UK, 1963)
6. D.B. Cooper (USA, 1971)
7. Kim Philby, the Traitor Inside MI6 (1934-1963)
8. Jallianwala Bagh (Amritsar, 1919)
9. Who Killed Liaquat Ali Khan? (Rawalpindi, 1951)
10. The Scrap-Metal Men Who Started the Falklands War (1982)

## Decisions
- Topic 1 chosen: Kakori train robbery 1925
- research: 02-videos/kakori-1925/research.md
- length menu: 02-videos/kakori-1925/length.md
- length: 1 min (~150 words), render ~4 min
- script: 02-videos/kakori-1925/script.md + script_spoken.txt
- assets: 02-videos/kakori-1925/assets.md (6 B + 2 C images)

## Stage 6 checklist (in/)
- [x] 01_train.jpg 1536x1024 (AI)
- [x] 02_chest.jpg 1536x1024 (AI)
- [x] 03_bismil.jpg 720x980 (small: prints at ~600 px wide)
- [x] 04_ashfaqulla.jpg 960x1280 (source photo blurry)
- [ ] 05_trial.jpg (optional)
- [x] 06_lahiri.jpg 1209x1500
- [x] 07_roshan.jpg 500x720 (under 800 px: keep small in frame)
- [x] 08_azad.jpg 1200x1519
- [x] vo_01.mp3 63.0 s, mono 44.1 kHz, peak -2 dB; full script confirmed start to end (replaced the truncated file)
- [x] viewer script received: identical to script_spoken.txt

## Build (Stage 7)
- voice: trimmed 63.0 -> 58.36 s; 156 words aligned (vo/spoken.json overrides); video 59.36 s
- code: 00-setup/engine/src/videos/kakori-1925/Video.tsx, timeline.json (from build_timeline.py), comp Kakori1925
- assets: public/kakori-1925 (prints, map_up.json 1920 basemap), desk seed 25, extra sfx screech (make_sfx_extra.py)
- mix: -17.4 LUFS, TP -1.4 dBTP
- output: 99-exports/kakori-1925.mp4 (1920x1080 30fps H.264/AAC, 59.36 s), kakori-1925-voiceover-trimmed.mp3, kakori-1925-credits.txt
- ledger updated

## Next
Viewer reviews; revisions by mm:ss -> Stage 8 (re-run build_timeline.py + mix.py + render_long.sh after deleting changed chunks)