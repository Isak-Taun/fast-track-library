# Fast Track and its library

Fast Track turns your course material (a textbook PDF, lecture notes, slides, past exams) into a study track for your exam: sections of short explanations and worked examples, checks after each step (multiple choice, true or false, calculations and proofs, with their answers), a review pile for what you miss, a mock final and a reference sheet. This repository holds the program itself and its library of ready-made tracks, shared by the people who built them. Starting a track from the library costs nothing: it is already written.

How Fast Track itself works, in plain language (building a track from your files, checks, grading, the review pile, where your data lives, what it costs): [Fast_Track_README.md](Fast_Track_README.md).

## Getting Fast Track

- **On claude.ai, with nothing to install:** https://claude.ai/artifact/KxTASqTVjZbJ65G1BzEWc1 (it runs on your claude.ai account).
- **On your computer:** press **Code → Download ZIP** at the top of this page, unzip it and open `fast_track.html` in Chrome or Edge, with the internet on. Keep `fast_track.html`, `fast_track_check.mp3`, `fast_track_graded.mp3` and the `standard_tracks` folder together. For the AI part, click **API Key** at the top right: paste a Claude API key (billed to you; it stays in your browser and goes only to Anthropic), or choose **Use Chat Mode** to copy each prompt into your own Claude or ChatGPT chat, at no extra cost. Studying a track that is already written needs neither.
- **Updating:** your tracks are kept in the browser for that copy of the file. Put the new `fast_track.html` in place of the old one (same folder, same name), or press **Back Up** in the old copy and **Restore…** in the new one.

## Studying a track

The Fast Track on your computer reads this library: open **Home → Library → Shared on GitHub** and press **Download** next to a track. It is copied into your tracks with fresh progress. (The claude.ai version can't read from GitHub, because claude.ai pages can't reach other sites; it lists only the tracks that come with it.)

## Sharing yours

In Fast Track, press **Share** on one of your tracks (Home → Your tracks), fill in the course, tick that it is yours to share, and press **Share to Library**.

- **Local version, with a GitHub token** (Settings → GitHub token, a classic token with the `public_repo` permission): that is all. Fast Track makes your copy of this library (a fork), adds the track and opens a pull request.
- **Without a token, or on claude.ai:** Fast Track saves the file and links this library's upload page. Drop the file there, press **Propose changes**, then **Create pull request**.

What is shared: the sections as written, the plan and the options. Never your progress, notes, answers, course files or token.

Use **Share**, not **Transfer**: Transfer moves a track, with your progress, to the claude.ai version of Fast Track. A Transfer file uploaded here by mistake is turned into a library track automatically (your progress is dropped; the track is filed under UCSB and the course number at the start of its title), but its upload stays in the repository's history.

## What happens next

1. A check runs on the pull request: it may only add or change `standard_tracks/<id>.json`, and the file must be a sound Fast Track track with no code in it.
2. The library's owner reads it and merges it, or says what to change.
3. Once merged (or uploaded by someone with write access), `standard_tracks/catalog.json` is rebuilt automatically and the track appears in everyone's Library.

Share only what is yours to share. A track quotes its course material: textbook passages and exercises may be copyrighted, so keep quotes to what the material's terms allow. The owner may decline or remove a track for this or any other reason.

## For maintainers

- `standard_tracks/<id>.json`: one track per file, as Fast Track's Share saves it (`{ "app": "fast-track-standard", "v": 2, "meta": {…}, "course": {…} }`).
- `standard_tracks/catalog.json`: built from every track's `meta` by `tools/build_catalog.mjs`; don't edit it by hand.
- `tools/validate.mjs`: the check (`node tools/validate.mjs --all` checks every track).
- `.github/workflows/check.yml` runs the check on pull requests, using the checker from `main`, so a pull request can't change it. `.github/workflows/catalog.yml`, after a merge or an upload, converts Transfer files, checks every track and rebuilds the catalog.
- `tools/convert_transfers.mjs`: turns a Transfer file uploaded by mistake into a track file, as Share would have saved it (school `UCSB`, the id from the course number in the title). It refuses Back Up files, files with course files, and a course already in the library.
- `fast_track.html`, `fast_track_check.mp3`, `fast_track_graded.mp3` and `standard_tracks/index.js` (no built-in tracks: the library is read from GitHub) are Fast Track itself, version 2.0.5. The owner replaces them with each release; a pull request may change only track files.
- `.gitignore` keeps `fast_track.key.js` out of commits, for anyone who keeps an API key next to the program in a clone.
- Fast Track reads the library at `raw.githubusercontent.com/<owner>/<repo>/main/standard_tracks/`. Another library can be set in Fast Track's Settings.
