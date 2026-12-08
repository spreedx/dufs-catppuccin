# dufs-catppuccin

[![dufs](https://img.shields.io/badge/dufs-0.46%2B-orange)](https://github.com/sigoden/dufs)
[![release](https://github.com/spreedx/dufs-catppuccin/actions/workflows/release.yml/badge.svg?branch=main)](https://github.com/spreedx/dufs-catppuccin/actions/workflows/release.yml)
[![version](https://img.shields.io/github/v/release/spreedx/dufs-catppuccin?label=version)](https://github.com/spreedx/dufs-catppuccin/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue)](LICENSE)

A [Catppuccin](https://catppuccin.com) theme for [dufs](https://github.com/sigoden/dufs), the file server. It's a fork of [dufs-strata](https://github.com/mcking-07/dufs-strata) by [@mcking-07](https://github.com/mcking-07).

![dufs-catppuccin in the four Catppuccin flavours](./assets/readme.png)

## What's different from dufs-strata

- **Catppuccin flavours.** A dropdown in the header offers Latte, Frappé, Macchiato and Mocha, plus System (Latte when the device is in light mode, Frappé in dark mode). It replaces the light/dark toggle. Code previews use the flavour's colours too.
- **Sentence case.** Interface text starts with a capital letter ("Copy link", "Sign out") instead of being all lowercase.
- **Wider, larger desktop layout.** From 640px wide, the file list uses the full window and the interface is 25% larger. The phone layout is unchanged.
- **New logo and favicon.** The `cloud-upload` icon from [Lucide](https://lucide.dev).
- **No footer by default.** You can still add one in `config.json`.
- **Sign out works when dufs requires a login for everything.** In that case the browser signs in through its own login prompt and keeps the login; sign out now makes the browser forget it.

Everything else works as in dufs-strata.

## Features

- Browse, sort by name / modified / size, and search (`/` to focus)
- Previews for images, video, audio, PDF, markdown, and text / code with syntax highlighting; `←` `→` step through files, `Esc` closes
- Edit text files in place: `⌘/Ctrl+S` saves, `Tab` / `Shift+Tab` indent, unsaved changes are guarded
- Upload files or whole folders by dropping them anywhere on the page
- Large uploads are sent in chunks and resume automatically after a dropped connection
- New file, new folder, rename, delete, copy link, SHA-256, zip download
- Multi-select with bulk download and delete
- Built for phones too: bottom sheets, long-press to select, touch-sized controls
- Configure the title, default flavour, fonts, logo and footer with a `config.json` next to `index.html`; no build step

## Requirements

- dufs **0.46** or newer
- Works at the root of the host or under dufs `--path-prefix`

## Installation

Download `dufs-catppuccin.zip` from the [latest release](https://github.com/spreedx/dufs-catppuccin/releases/latest), extract it into your themes folder and point dufs at it:

```sh
mkdir -p ~/.config/dufs/themes && cd ~/.config/dufs/themes

curl -fsSLO https://github.com/spreedx/dufs-catppuccin/releases/latest/download/dufs-catppuccin.zip
unzip dufs-catppuccin.zip && rm dufs-catppuccin.zip

dufs --assets ~/.config/dufs/themes/dufs-catppuccin /path/to/share
```

Or in a dufs config file:

```yaml
assets: /home/you/.config/dufs/themes/dufs-catppuccin
```

dufs reads `index.html` at startup, so restart it after replacing that file. With Docker Compose, that's `docker compose restart`: `docker compose up -d` does nothing if `compose.yml` itself didn't change.

## Configuration

The released `config.json` lists every option with its default value. Edit what you want to change:

```text
~/.config/dufs/themes/dufs-catppuccin/
├── index.html
├── config.json      every option, set to the defaults
└── logo.svg         optional, when config.json points to it
```

Changes apply on the next page load: no rebuild, no dufs restart.

Anything you delete falls back to the built-in default, so the smallest config is just the keys you changed:

```json
{
  "title": "Files",
  "theme": "mocha"
}
```

| Key                        | What it does                                                                                                                                                                                                             |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `title`                    | Tab title at the root folder                                                                                                                                                                                             |
| `theme`                    | Default flavour: `"system"` (default: Latte or Frappé, following the visitor's device), `"latte"`, `"frappe"`, `"macchiato"` or `"mocha"`. `"light"` and `"dark"` still work (Latte and Frappé). Visitors who pick a flavour in the menu keep their choice |
| `footer`                   | `false` (default) hides it. `{ "text", "label", "href" }` shows a line at the bottom of the page; a `♥` in `text` is drawn in the accent colour                                                                         |
| `fonts.sans`, `fonts.mono` | CSS font stacks                                                                                                                                                                                                          |
| `fonts.google`             | Load the first family of each stack from Google Fonts. Set `false` to use the visitor's installed fonts and make no request to Google                                                                                      |
| `logo`                     | `"auto"` (default) shows the cloud icon. A file name next to `index.html` (`"logo.svg"`) replaces it in the header and the favicon                                                                                       |
| `upload.chunk_size`        | Files above this many bytes upload in chunks. The default of 64 MiB stays under Cloudflare's 100 MB request limit                                                                                                        |
| `sign_out`                 | `false` (default) uses dufs' own sign-out. When a reverse proxy in front of dufs handles sign-in (its own login page, then it passes credentials to dufs), `{ "url", "redirect" }` makes "Sign out" send a `POST` to `url` (with the visitor's cookies) and then open `redirect`; a folder that answers 401 reloads the page so the proxy can ask to sign in again |

An unknown key or an invalid value is ignored on its own: that key uses its default, everything else still applies, and the page shows what was ignored, for example `config.json: ignored theme (must be "system", …)`. The `colors` key from dufs-strata is still accepted, so existing files keep working, but it has no effect: the colours come from Catppuccin.

- dufs serves everything in the theme folder **without authentication**. Keep only theme files there.
- `config.json` itself is optional. Without it, everything uses the defaults and the browser console logs one harmless 404 per page load.

## Build from source

```sh
npm ci
npm run build

dufs --assets ./dist /path/to/share
```

This writes `dist/index.html` and `dist/config.json` (generated from the defaults in the code). Requires Node 20.19 or newer. `npm run ci` runs the format check, lint and build.

No Node on your machine? Build in a container instead:

```sh
podman run --rm -v "$PWD":/app:Z -w /app docker.io/library/node:22-alpine sh -c 'npm ci && npm run build'
```

## Notes

- Admin sign-in uses dufs's own auth (`-a user:pass@/:rw`). Credentials entered in the theme's sign-in dialog are kept in `sessionStorage` for the tab, never in `localStorage`.
- Chunked uploads write to a hidden `.<name>.<size>.part` file next to the target and move it into place when finished. Hide dot files (`--hidden '.*'`) so partial uploads never show up in listings.
- Videos the browser can't play (most `.mkv`) fall back to a download button and an "Open in VLC" link.

## Credits

- [dufs-strata](https://github.com/mcking-07/dufs-strata) by Mohammed Muzammil Anwar ([@mcking-07](https://github.com/mcking-07)), MIT. This project is built on it.
- [Catppuccin](https://catppuccin.com) for the palette, MIT.
- [Lucide](https://lucide.dev) for the `cloud-upload` icon, ISC.

Licence texts are in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

## License

[MIT](LICENSE)
