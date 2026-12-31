# Fast Track library

Ready-made revision tracks for [Fast Track](https://claude.ai/artifact/KxTASqTVjZbJ65G1BzEWc1), shared by the people who built them. A track is a course split into sections: short explanations, worked examples and checks (multiple choice, true or false, calculations and proofs, with their answers). Starting a track from here costs nothing: it is already written.

How Fast Track itself works, in plain language (building a track from your files, checks, grading, the review pile, where your data lives, what it costs): [Fast_Track_README.md](Fast_Track_README.md).

## Studying a track

In the local version of Fast Track, open **Home → Library → Shared on GitHub** and press **Download** next to a track. It is copied into your tracks with fresh progress. (The claude.ai version can't read from GitHub, because claude.ai pages can't reach other sites; it lists only the tracks that come with it.)

## Sharing yours

In Fast Track, press **Share** on one of your tracks (Home → Your tracks), fill in the course, tick that it is yours to share, and press **Share to Library**.

- **Local version, with a GitHub token** (Settings → GitHub token, a classic token with the `public_repo` permission): that is all. Fast Track makes your copy of this library (a fork), adds the track and opens a pull request.
- **Without a token, or on claude.ai:** Fast Track saves the file and links this library's upload page. Drop the file there, press **Propose changes**, then **Create pull request**.

What is shared: the sections as written, the plan and the options. Never your progress, notes, answers, course files or token.

## What happens next

1. A check runs on the pull request: it may only add or change `standard_tracks/<id>.json`, and the file must be a sound Fast Track track with no code in it.
2. The library's owner reads it and merges it, or says what to change.
3. Once merged, `standard_tracks/catalog.json` is rebuilt automatically and the track appears in everyone's Library.

Share only what is yours to share. A track quotes its course material: textbook passages and exercises may be copyrighted, so keep quotes to what the material's terms allow. The owner may decline or remove a track for this or any other reason.

## For maintainers

- `standard_tracks/<id>.json`: one track per file, as Fast Track's Share saves it (`{ "app": "fast-track-standard", "v": 2, "meta": {…}, "course": {…} }`).
- `standard_tracks/catalog.json`: built from every track's `meta` by `tools/build_catalog.mjs`; don't edit it by hand.
- `tools/validate.mjs`: the check (`node tools/validate.mjs --all` checks every track).
- `.github/workflows/check.yml` runs the check on pull requests, using the checker from `main`, so a pull request can't change it. `.github/workflows/catalog.yml` rebuilds the catalog after a merge.
- Fast Track reads the library at `raw.githubusercontent.com/<owner>/<repo>/main/standard_tracks/`. Another library can be set in Fast Track's Settings.
