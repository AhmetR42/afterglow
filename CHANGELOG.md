# Changelog

The version shown on the site (intro screen and footer) comes from `VERSION` in `assets/portfolio.js`. Bump it with every release and add a section here.

## v1.4 (9 December 2026)

- **Live mode.** While a song plays, the whole page moves with its beat: a glow in the song colour breathes from the top and bottom of the screen, the title, logo, play button, cards and the tempo dot pulse on every beat (harder on the first beat of each bar), and every eighth bar a shockwave rings out from the middle of the screen and the page gives a small jolt. It runs on the song's tempo and the player's position only, never on the audio, as Spotify's rules require. Nothing moves when nothing plays, and visitors who prefer reduced motion do not get it.

## v1.3 (9 December 2026)

- **Example pages.** A new "Examples" section shows three made-up pages in different moods (night drive, quiet headphones, big choruses). Each opens with one tap as a normal shared link, and if you made your own page, each card says how many artists and songs you share.
- **Calmer scale.** Smaller headings and text, and tighter space between sections, so the page fills the eye less.

## v1.2.2 (6 December 2026)

- **Now playing opens slowly.** The stage fades in, the record comes out of the dark, then the title, the details and the controls rise in one after another. It fades out when closed.

## v1.2.1 (6 December 2026)

- **Songs fade in.** When a song starts, the lights and meters swell up over the first three seconds and a soft glow in the song's colour blooms once from the bottom of the screen. (The sound itself cannot fade: Spotify's player has no volume control.)
- **Section curtain** now dissolves in place after it rises, instead of sweeping on.
- **Phones:** tapping an artist opens it smoothly instead of at once, and the blue tap box some phones drew over it is gone.

## v1.2 (6 December 2026)

- **Studio: pick the part from the player.** Play a song, move to your favourite moment in the Spotify player and press "Use this moment"; the page then starts that song there. (Needs a Spotify sign-in in that browser, because logged-out visitors only get Spotify's fixed 30-second preview.)
- **Studio: suggested best parts.** Four quick picks (intro, first chorus, middle, last chorus) that follow the song's real length once it plays. A new song starts at the suggested first chorus instead of 0:00. They are guesses: Spotify's rules do not allow analysing its audio.
- **Studio: shorter song form.** Only the best part and the colour are shown; typeface, tempo, album, credit and notes moved under "More options". The tempo button is now "Tap along" with a plain explanation.
- **Phone menu.** A menu button opens all sections in one list, so Credits and the rest are one tap away.
- **Section curtain.** Jumping to a section no longer snaps: a curtain with the section's name rises in the song's colour, the page moves behind it and the curtain lifts away. Visitors who prefer reduced motion still jump straight there. Section links also keep a shared page's link in the address bar.
- **Fixes:** the song label in the tempo map stays inside the screen on phones; on narrow phones the header no longer overlaps.

## v1.1 (5 December 2026)

- **Studio (beta):** anyone can make their own Afterglow. Add artists and Spotify song links (titles fill in by themselves), set the best part, tap along to set the tempo, and pick a colour, a typeface and three short notes for each song. Start from the original page or from scratch.
- **Share with one link or a QR code.** The whole page is compressed into the link after the `#`, so there is no server, no account and nothing stored anywhere. A shared page says whose it is and links back to the original.
- **Taste match:** when you open someone's page and have made your own, a card shows how much your taste overlaps and which artists and songs you share.
- **Phones:** all artists fit on the first screen, the gallery is swiped with a finger, the Spotify player sits inside the Now playing stage, and phones held sideways get their own stage layout.
- **Removed "Feel the bass".** Spotify's developer policy forbids analysing its audio, so the meters run on each song's tempo only.
- **Privacy page** in English and Dutch, a link preview image for LinkedIn and other sites, version numbers and this changelog.
- **Licence:** all rights reserved (it was MIT).
- **Fixes:** the page no longer shows for a moment before the intro; the tall letters of the title are no longer clipped when they lift; the logo and artist lights hold still when nothing plays; the tempo map label near the right edge is no longer cut off; texts updated to match what the site does.

## v1.0 (5 December 2026)

- First release: four artists, thirteen songs through Spotify's official player, a page that takes on each song's colour, typeface and tempo, EN/NL switch, Now playing stage.
