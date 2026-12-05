# Afterglow

<img src="assets/logo.svg" width="56" alt="Afterglow logo: a vinyl record setting on the horizon">

**The songs I keep playing.** A personal music page where every song takes over the room: its colour, its typeface, the way its words arrive and the tempo everything pulses to.

**Live:** https://ahmetr42.github.io/afterglow/

![Afterglow hero](docs/hero.jpg)

## What it does

- **Four artists, 13 songs:** Low Roar, Tame Impala, Cage the Elephant and Arctic Monkeys.
- **Best part first.** Clicking a song starts Spotify's official player at the moment I like most.
- **The room follows the song.** The background colour, the light, the font and the entrance animation all change per song. The pulse runs at the song's BPM and is locked to the player's position.
- **Sections:** an intro loader, a hero stage of artist columns, a pinned sideways gallery, a scrolling song wall, a tempo map (every song placed by BPM, each dot pulsing at its own speed), liner notes and an outro that fills with colour.
- **EN / NL** language toggle.
- **Logo:** a vinyl record setting on the horizon like a sun, its afterglow reflected below. The label takes the colour of the song that is playing, the reflection pulses on the beat and a light glint circles the grooves.
- **Background:** slow waves of light over a horizon, drawn on a canvas in the colours of the current song, with a striped reflection like the logo. They only move while a song plays, settle and stop when it ends (the canvas stops redrawing) and glide into the next song's colours. Spotify gives web pages no access to its audio, so the background breathes with the music instead of pretending to be a beat meter.
- **Bass meter:** the meters follow the low end. With the visitor's OK ("Feel the bass", Chrome/Edge desktop), the tab's own sound is captured with `getDisplayMedia` and five bands between 35 and 250 Hz are read with the Web Audio `AnalyserNode`, on the device only, and every bass hit swells the background waves, lights the horizon and pushes the title's echoes out. Without it, a drum pattern (kick, bass, snare, hi-hat) on the song's tempo, locked to the player position, stands in.
- **Title:** an afterimage. Three echoes of each letter trail below in the song colour and breathe gently once a bar while a song plays; a slow colour wave drifts through, and letters near the pointer lift a little.
- **Previews:** when Spotify plays 30-second previews (visitor not signed in), the player shows a line linking to Spotify's own sign-in page. Sign-in happens on spotify.com; the site never sees the account. Browsers that block third-party cookies may still get previews.
- **Now playing:** a full-screen stage for the current song (menu link, the record button in the header, or `#playing`): a spinning record in the song colour inside a 80-bar rhythm ring (real log-spaced bands from 30 Hz to 6 kHz with "Feel the bass", otherwise drawn from the drum pattern), a light ring that answers each bass hit, and previous / play / next controls. The Spotify player stays visible on top.
- **Language switch:** the EN/NL pill takes the song colour and leans toward the other language on hover.
- **Tempo map:** the rings stay still; only the selected song's ring moves with its bass while it plays.
- **Player:** floats over the page, can be dragged to any corner or made compact, and a thin light slowly circles its edge while a song plays.

## Tech

Plain HTML, CSS and JavaScript, with no build step.

- [GSAP 3.12](https://gsap.com) + ScrollTrigger for the intro, pinned gallery and scroll effects
- [Spotify iFrame API](https://developer.spotify.com/documentation/embeds/references/iframe-api) for playback: `loadUri(uri, false, startAt)` and `playback_update` events drive the beat sync
- CSS container queries, `clip-path` / `filter` keyframes for the 11 lyric-line entrances
- `prefers-reduced-motion` respected throughout

```
index.html
assets/
  app.js        page logic: stage, gallery, wall, tempo map, player
  songs.js      songs, Spotify ids, best-part second, per-song style
  style.css
  fonts.css     self-hosted fonts
  fonts/        woff2 files (SIL Open Font License)
  vendor/       GSAP (GreenSock standard licence)
```

Run it locally with any static server, for example `python3 -m http.server`, then open http://localhost:8000.

## Music, privacy and rights

- **No audio is hosted here.** Music plays only through Spotify's official embedded player, under Spotify's own licences. Without a Spotify login, Spotify plays a 30-second preview.
- **No lyrics.** Song lyrics are copyrighted, so each song shows short notes I wrote myself instead.
- **Privacy:** the page sets no cookies and has no analytics. Fonts are self-hosted, so visitors make no request to Google. Spotify's player loads only after a visitor presses play, and the player itself may set Spotify cookies.
- Not affiliated with Spotify or any of the artists. Song titles belong to their artists and labels.

## Credits

- The intro loader curve and the hero to panel slide-over were inspired by [Ebraheem Alhetari's portfolio](https://github.com/Hetari/portfolio) (UI design by Huy Nguyen) and rebuilt from scratch in plain JavaScript.
- Fonts: Inter, Instrument Serif, Fraunces, Cormorant Garamond, DM Serif Display, Cinzel, Syne, Unbounded, Anton, Bebas Neue, Caveat, Space Mono and Special Elite, all from Google Fonts under the SIL Open Font License.
- GSAP by GreenSock, used under its standard no-charge licence.
