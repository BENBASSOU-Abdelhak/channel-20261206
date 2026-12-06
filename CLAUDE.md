# Channel video rules

Every video uses the **paper cut-out** style. The reference version is `src/tests/PaperTheme.tsx` (test render: `tests-renders/test1-papier.mp4`). Reuse its components rather than redrawing them, so every video looks the same. The first full video, `src/video/`, shows how a whole video is put together: `timeline.ts` (scenes and sounds on word times), `Scenes.tsx` (one component per scene), `FullVideo.tsx` (the composition).

Format: 1920×1080, 30 fps. All visuals are drawn as SVG in Remotion. No photos, no 3D, no gradients.

## Style
- Everything looks like coloured paper cut out and laid on a table: flat colour shapes, slightly rough edges, and a hard drop shadow under every piece.
- Every piece is wrapped in `Piece`, which adds the rough-edge filter (`#paper`), the shadow and the jitter. Never leave a shape without it.
- A light paper-grain overlay sits on top of every frame (`Overlay`, 16% opacity, multiply).
- No outlines and no strokes, except for facial features, scent ribbons and phone-ring arcs.

## Characters
- People are simple paper dolls built from rounded rectangles: legs, a trapezoid shirt, arms, and a big round head (head radius is about a quarter of body height).
- Each person has their own hair shape, skin tone and shirt colour, and keeps them for the whole video. The main character ("you") always has dark-brown spiky hair and a teal shirt.
- Faces are small and simple:
  - two dark oval eyes
  - pink cheeks
  - one line for the mouth
- Facial expressions:
  - happy: a smile curve
  - neutral: a flat line
  - confused: a wavy mouth and slanted brows
  - shocked: round white eyes and an "O" mouth
- Eyes shift towards whoever the character is looking at.
- The dog is always the same terracotta paper dog: cream belly and muzzle, darker ear, mustard collar tag, wagging tail.
- Forgotten or "erased" people fade towards grey (`#B7AFA2`) and become slightly transparent.
- Emotes are paper cut-outs:
  - "?" and "!" are black text on a mustard circle
  - "♥" is a pink heart
- Emotes pop in above the character's head.

## Colours
Use only this palette:

| Name | Hex | Use |
|---|---|---|
| kraft | `#E7D5B5` | abstract/"memory" backgrounds |
| wall | `#F1E2C6` | interior walls |
| cream | `#FFF6E3` | caption paper, bubbles, highlights |
| floor | `#C69C70` | floor and ground |
| sky | `#9CC8C6` | outdoor sky, windows, screens |
| teal | `#2E7D7A` | main character |
| terra | `#C8553D` | dog, doors, accents |
| mustard | `#E3A72F` | sun, emotes, details |
| rose | `#E58F84` | cheeks, hearts |
| navy | `#2B3A55` | trousers, building windows |
| grey | `#B7AFA2` | forgotten people |
| ink | `#2A2622` | text, eyes, shoes |

Backgrounds:
- Rooms: a wall colour, a paper window and a paper frame on the wall, and a floor strip.
- Street: sky, a mustard sun, and a row of paper buildings in kraft and cream.
- Inner thoughts: a cream circle on kraft.

## Text
- Font: **Fredoka 600**, loaded locally from `public/fonts` (Google Fonts doesn't load during rendering).
- Captions are a strip of cream paper tilted −2°, with a yellow tape strip on the top-left corner. Text is ink-coloured and centred near the top (y ≈ 170).
- A caption pops in (scale 0 → 1.15 → 1 over 0.35 s) on the narrator's word it matches.
- Captions are short summaries of the line, at most 5–6 words, never the full sentence. Default size is 100 px; key words are 120 px.
- One caption at a time. A two-part title line can stack two strips.

## Motion
- Stop-motion at **12 fps**: quantise time with `Math.floor(frame / 2.5) * 2.5`. Never animate smoothly at 30 fps.
- Every piece jitters a little on each step: ±1.2° rotation and ±2 px position (`useJitter`). Backgrounds jitter less (amount 0.3–0.5).
- Scene change: the new paper card slides in from the right with a small rotation over 0.3 s (`SceneWrap`). No crossfades.
- Every scene slowly pushes in by 4% over its length, so no shot is ever completely still.
- Characters walk with swinging legs, enter from off-screen, and drop in with a bounce. The dog hops in on an arc and wags constantly.
- Things don't just disappear: they **tear**. Memory bubbles split down a torn edge; faces are torn away.
- Pop-ups (emotes, captions) use the overshoot pop: 0 → 1.15 → 1.

## Pacing
- Timing comes from the whisperX word times (`.venv/bin/python scripts/transcribe.py voiceover.mp3 --language fr`). Every cut, caption and sound starts on a spoken word.
- A new scene about every **1–3 seconds**, one per narrated sentence or clause. Hold no shot longer than 3.5 seconds.
- Something visible changes at least once a second (an emote, a pop, a move, a tear).
- The hook gets the fastest cuts. Leave a short beat (≈0.3 s) after a twist line before the next cut.

## Sound effects
- Effects are realistic and soft, mixed under the voice so the narrator is always clear. Keep the voiceover at 1.0 and effects between 0.2 and 0.65.
- Every visible action gets a sound, starting on the same frame as the action:

| Action | File (`public/sfx/`) | Vol |
|---|---|---|
| phone ringing | `phone-ring.wav` | 0.45 |
| phone picked up | `phone-click.wav` | 0.6 |
| shock / twist | `record-scratch.wav` | 0.4 |
| scene or title swoosh | `whoosh.wav` | 0.5 |
| emote, caption or character pop | `pop.wav` | 0.45–0.6 |
| dog appears / reacts | `dog-bark.wav` | 0.55 |
| dog sniffing | `dog-sniff.wav` | 0.6 |
| crowd scene | `crowd-murmur.wav` | 0.25 |
| walking | `footsteps.wav` | 0.5 |
| door closes | `door-shut.wav` | 0.6 |
| memory or face torn away | `paper-tear.wav` | 0.45–0.65 |
| dog growls | `dog-growl.wav` | 0.65 |
| number counting up | `counter-tick.wav` | 0.35 |
| book or notebook opens | `page-flip.wav` | 0.6 |

- If a new sound is needed, generate it with vidIQ (`vidiq_sound_effect_generate`), save it to `public/sfx/`, and add it to this table.
- No background music unless asked.
