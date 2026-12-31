# NOTICE

reims-ui-skill is a derivative work of [Nwflower/Reims-Go](https://github.com/Nwflower/Reims-Go)
(`frontend/src/styles/*`, `frontend/src/ui/*`, README screenshots), licensed under the
Apache License, Version 2.0 (see `LICENSE`).

Upstream copyright notice, retained under Apache License 2.0, Section 4(c):

    Copyright 2026 Reims-Go contributors

Upstream anchor: commit `2bc3b2da7cd07a9e2d3b025af9b89fb8ad6940c3` (2026-12-26).

Files derived from Reims-Go:

- `styles/reims-tokens.css` — from `frontend/src/styles/tokens.css` (token values preserved;
  VM display hardware tokens removed; Latin font stack prefers locally installed Inter;
  extension tokens appended — `--fs-18`, `--table-row-h`, `--table-head-h`, `--chat-col`;
  light `--ok-text` / `--warn-text` darkened for WCAG AA contrast on soft backgrounds)
- `styles/reims-base.css`, `styles/reims-shell.css`, `styles/reims-components.css` — from
  `frontend/src/styles/app-shell.css`, `app-controls.css`, `app-panels.css`,
  `app-settings.css`, `app-dialogs.css` (VM-specific parts removed, several classes renamed)
- `SKILL.md` — describes the upstream design language
- `preview/*.png` — screenshots of `demo.html`, which reproduces the upstream visual style

Each derived CSS file carries a header comment stating its source files and the
Apache-2.0 license; keep those headers when redistributing.

Original to this kit (not from Reims-Go):

- `styles/reims-ai.css` — AI chat layout extensions (`.chat`, `.msg`, `.codeblock`,
  `.tool-call`, `.composer`, …)
- `demo.html`, `README.md`, `NOTICE.md`, `CHANGELOG.md`
- `examples/project-desk.html` — original project-management demo app built on this kit
  (only links `../styles/reims-ui.css`; no upstream code)
- `preview/project-*.png` — screenshots of `examples/project-desk.html`
- the data-table block at the end of `styles/reims-components.css`

Distribution should include this `NOTICE.md` and `LICENSE`. Multi-license components
listed in the upstream Reims-Go `NOTICE.md` (Go modules, portable runtime binaries, CLDR
data, etc.) are not part of this CSS kit and are not redistributed here.

This kit is a community-style derivative and is not affiliated with or endorsed by
the Reims-Go authors. "Reims-Go" and the Reims-Go logo are not used as trademarks of
this kit.