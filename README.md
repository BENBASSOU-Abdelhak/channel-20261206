# channel-20261206

YouTube video workspace: Remotion for video, whisperX for word-level voiceover timing.

- `npm run dev`: open Remotion Studio (http://localhost:3000)
- `npx remotion render`: render a video into `out/`
- `scripts/setup-whisperx.sh`: (re)build the whisperX Python 3.12 env in `.venv`
- `.venv/bin/python scripts/transcribe.py voiceover.wav --language en`: writes `voiceover.words.json` with each word's start/end time in seconds

Remotion's official Claude Code skills are in `.claude/skills` (linked to `.agents/skills`).
