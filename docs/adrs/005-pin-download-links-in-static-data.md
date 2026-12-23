# ADR 005: Pin download links in a static data file

- Status: Accepted
- Date: 2026-12-23

## Context

Edge Studio now ships as a desktop app for Mac (Apple silicon and Intel `.dmg`) and Windows (`.exe` installer), next to the Raspberry Pi installer. The website needs direct download links with a version, file name and size for each build.

Three constraints shape how those links are produced:

- The Content Security Policy in `security-headers.conf` allows only `connect-src 'self'`, and the domain rules forbid new third-party browser connections. The page cannot ask the GitHub API for releases at runtime.
- Release builds do not always contain every platform. Release v0.53.0 contains only the Windows installer; the newest Mac files are in v0.52.0. A link to `/releases/latest` would send Mac visitors to a release without a Mac file.
- The static build must stay repeatable offline: the same commit must produce the same site, and `npm run build` and the Docker build must not depend on the network.

## Decision

Keep the download links in a typed, committed data file, `src/constants/downloads.ts`. Generate it with `scripts/update-downloads.mjs` (`npm run downloads:update`), which reads the public releases, skips drafts and prereleases, and for each build picks the newest release that really contains a matching file. It records the version, file name, direct URL, size, release date and release page, and formats the file with the project's Prettier settings.

Verify the file with `npm run check:downloads`: the file name must match the URL and the version, the URL and release page must belong to that version's tag, and each link must answer 2xx with the recorded size.

## Alternatives considered

- Query the GitHub API from the browser: rejected because the CSP blocks it, it would reveal visitors to a third party, and the domain rules require a privacy and security review for new browser connections.
- Link to `/releases/latest/download/...`: rejected because a release that lacks a platform build (as v0.53.0 lacks the Mac files) breaks that platform's link, and the page could not show a correct version or size.
- Fetch the release data during `npm run build`: rejected because the build would depend on the network and on GitHub's state at build time, so the same commit could produce different sites or fail offline.

## Consequences

### Positive

- The page shows exact versions, file names and sizes with no JavaScript and no third-party connection.
- Each build keeps a working link even when a release lacks some platforms.
- Every change to the links is a reviewable diff, and the link check catches renamed, missing or resized files.

### Negative

- Someone must run the update after each Edge Studio release, by hand or with the proposed workflow in `.github/workflows/update-downloads.yml.example`; until then the site links to the previous release.
- The update and check scripts need network access to GitHub; they are not part of the build.

## References

- `src/constants/downloads.ts`
- `scripts/update-downloads.mjs`
- `security-headers.conf`
- [ADR 003](003-enforce-browser-security-headers.md)
