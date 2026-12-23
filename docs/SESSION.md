# Session Notes

_Updated by the agent at the end of long sessions. Delete contents when starting fresh._

2026-12-23: Multi-platform reskin built on branch `feat/reskin-multiplatform` (base `5ae4058`). Edge Studio is presented as running on Raspberry Pi, Mac and Windows; the new `#download` section reads pinned links from `src/constants/downloads.ts` (Mac v0.52.0, Windows v0.53.0 — v0.53.0 has no Mac files). Keep it current with `npm run downloads:update` after each app release and verify with `npm run check:downloads`; ADR 005 records why the browser never calls GitHub. `npm run check:wording` guards against Pi-only or stale "Coming soon" copy (markers: `data-pi-ok`, `data-unreleased`). Legal text was not changed; suggested wording for Terms/Privacy is in the hand-over folder. Open: re-shoot app screenshots from the desktop app, team decision on roadmap items Guided starter projects and Data pools, the intro video is Pi-centred.
