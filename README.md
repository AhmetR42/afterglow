# Afterglow

<img src="assets/logo.svg" width="56" alt="Afterglow logo: a vinyl record setting on the horizon">

**The songs I keep playing.** A personal music page where every song takes over the room: its colour, its typeface and the tempo everything moves to. Visitors can make their own page in the studio and share it with one link.

[![Tests](https://github.com/AhmetR42/afterglow/actions/workflows/test.yml/badge.svg)](https://github.com/AhmetR42/afterglow/actions/workflows/test.yml)

**Version:** v1.21 (see [CHANGELOG.md](CHANGELOG.md)). The studio is in beta.

**Live:** https://ahmetr42.github.io/afterglow/

![Afterglow playing a song: the room takes the song's colour and pulses on its tempo](docs/screens/demo.gif)

| Studio | Story image | Compare with a friend |
|---|---|---|
| ![The studio: artists and songs with drag handles, Find on Spotify](docs/screens/studio.jpg) | ![Choosing one of three story image looks](docs/screens/story.jpg) | ![Match score with shared artists and songs](docs/screens/compare.jpg) |

| On a phone | Desktop |
|---|---|
| <img src="docs/screens/phone.jpg" width="260" alt="Afterglow on a phone"> | ![The hero with a song playing](docs/screens/playing.jpg) |

## What it does

- **Four artists, 13 songs:** Low Roar, Tame Impala, Cage the Elephant and Arctic Monkeys.
- **Best part first.** Clicking a song starts Spotify's official player at the moment I like most.
- **The room follows the song.** The background colour, the light, the font and the entrance animation all change per song. The pulse runs at the song's BPM and is locked to the player's position.
- **Sections:** an intro loader, a hero stage of artist columns, a pinned sideways gallery (swiped with a finger on phones), a scrolling song wall, a tempo map (every song placed by BPM), liner notes, example pages (made-up visitors, opened with one tap), the studio invitation and an outro that fills with colour. Section links lift a curtain with the section name instead of snapping; phones get a full-screen menu.
- **Studio (beta):** make your own Afterglow. Add up to six artists with six Spotify songs each (titles come from Spotify's oEmbed endpoint), set the best part (suggested picks, typed, or taken from the player with "Use this moment") and a colour; typeface (13 styles), tempo (tap along), album, credit and three short notes are optional under "More options". The draft stays in `localStorage`.
- **Share by link:** the whole page is JSON, compressed with `CompressionStream('deflate-raw')` and base64url-encoded into the link after `#p=`. Browsers never send that part to a server, so there is no backend, no account and nothing stored. Every field from a link is validated and length-limited, and all text is escaped. A QR code can be shown for small pages.
- **Taste match:** opening someone's page after making your own shows the overlap in artists and songs.
- **EN / NL** language toggle.
- **Logo:** a vinyl record setting on the horizon like a sun, its afterglow reflected below. The label takes the colour of the song that is playing, the reflection pulses on the beat and a light glint circles the grooves.
- **Background:** slow waves of light over a horizon, drawn on a canvas in the colours of the current song, with a striped reflection like the logo. They only move while a song plays, settle and stop when it ends (the canvas stops redrawing) and glide into the next song's colours. Spotify gives web pages no access to its audio, so the background breathes with the music instead of pretending to be a beat meter.
- **Meters:** a drum pattern (kick, bass, snare, hi-hat, shimmer) on the song's tempo, locked to the player position, drives every meter. Real audio analysis was removed in v1.1: Spotify's developer policy does not allow analysing its content. Files you play from your own device are different: they are analysed locally (a Web Worker finds the tempo and beat grid, an AnalyserNode gives the live spectrum, delayed by the output latency so it lines up with what you hear). Now playing has four meter styles: Rays, Bars, Wave and Rings. Your own files can play as a list (also by dropping them on the page), show on the phone's lock screen (Media Session API), and Now playing has a full-screen mode.
- **Title:** an afterimage. Three echoes of each letter trail below in the song colour and breathe gently once a bar while a song plays; a slow colour wave drifts through, and letters near the pointer lift a little. Nothing pulses while no song plays.
- **Previews:** when Spotify plays 30-second previews (visitor not signed in), the player shows a line linking to Spotify's own sign-in page. Sign-in happens on spotify.com; the site never sees the account. Browsers that block third-party cookies may still get previews.
- **Now playing:** a full-screen stage for the current song (menu link, the record button in the header, or `#playing`): a spinning record in the song colour inside an 80-bar rhythm ring drawn from the drum pattern, a light ring that answers each kick, and previous / play / next controls. Songs from a shared page get a "Tap the beat" button. The Spotify player stays visible: on top on computers, as part of the stage on phones.
- **Language switch:** the EN/NL pill takes the song colour and leans toward the other language on hover.
- **Tempo map:** the rings stay still; only the selected song's ring moves with its bass while it plays.
- **Player:** floats over the page, can be dragged to any corner or made compact, and a thin light slowly circles its edge while a song plays.

## Tech

Plain HTML, CSS and JavaScript, with no build step.

- [GSAP 3.12](https://gsap.com) + ScrollTrigger for the intro, pinned gallery and scroll effects
- [Spotify iFrame API](https://developer.spotify.com/documentation/embeds/references/iframe-api) for playback: `loadUri(uri, false, startAt)` and `playback_update` events drive the beat sync
- CSS container queries, `clip-path` / `filter` keyframes for the note entrances
- [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT), loaded only when a QR code is asked for
- `prefers-reduced-motion` respected throughout

```
index.html
assets/
  app.js        page logic: stage, gallery, wall, tempo map, player
  portfolio.js  portfolios: styles, link encoding and validation, version
  studio.js     the studio (beta) and taste match
  songs.js      songs, Spotify ids, best-part second, per-song style
  style.css
  fonts.css     self-hosted fonts
  fonts/        woff2 files (SIL Open Font License)
  vendor/       GSAP (GreenSock standard licence)
```

Run it locally with any static server, for example `python3 -m http.server`, then open http://localhost:8000.

## Tests

Every push runs two checks on GitHub Actions:

- **Browser tests** (Playwright, 21 tests on a desktop and a phone screen): the page loads without errors and never scrolls sideways, every section link lands on its section and the curtain only moves down, the page moves with the beat and stops when Spotify stops, tempo labels and song buttons stay inside their boxes, your own file drives the page, several links can be pasted at once, a studio page survives the trip through its link, broken or hostile links are refused, and the example pages open. Spotify is replaced by a small stand-in, so the tests need no network.
- **Lighthouse** on the main page and the privacy page: accessibility, best practices and SEO must score at least 90.

Run them yourself:

```
npm ci
npx playwright install chromium
npm test
npm run lighthouse
```

## Music, privacy and rights

- **No audio is hosted here.** Music plays only through Spotify's official embedded player, under Spotify's own licences. Without a Spotify login, Spotify plays a 30-second preview.
- **No lyrics.** Song lyrics are copyrighted, so each song shows short notes I wrote myself instead.
- **Privacy:** the page sets no cookies and has no analytics. Fonts are self-hosted, so visitors make no request to Google. Spotify's player loads only after a visitor presses play (or adds a song in the studio), and the player itself may set Spotify cookies. Details in [privacy.html](privacy.html), in English and Dutch.
- **Shared pages** are made by visitors and say so on the page.
- Not affiliated with Spotify or any of the artists. Song titles belong to their artists and labels.

## Credits

- Fonts: Inter, Instrument Serif, Fraunces, Cormorant Garamond, DM Serif Display, Cinzel, Syne, Unbounded, Anton, Bebas Neue, Caveat and Space Mono under the SIL Open Font License, and Special Elite under the Apache License 2.0, all from Google Fonts. See `assets/fonts/LICENSES.txt`.
- QR codes: qrcode-generator by Kazuhiko Arase, MIT licence.

## Licence

All rights reserved. You may read the code here, but not reuse it without permission. See [LICENSE](LICENSE).
- GSAP by GreenSock, used under its standard no-charge licence.
