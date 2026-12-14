# Changelog

The version shown on the site (intro screen and footer) comes from `VERSION` in `assets/portfolio.js`. Bump it with every release and add a section here.

## v1.21 (14 December 2026)

- **Your files, one after another.** "Play all" in the list of your files plays them in a row, and when a file ends the next one starts. In Now playing, previous and next move through your files.
- **Drop to play.** Drag one or more music files onto the page to play them. They are kept on this device like picked files, and nothing is uploaded.
- **Lock screen controls.** While your own file plays, the phone's lock screen and the media keys show its name and can play, pause, skip and seek.
- **Full screen in Now playing.** One button (or the F key) hides the words and buttons, so only the record and the meter remain. Move the mouse or tap to find the way out. The Spotify player stays visible, as Spotify asks.
- **Faster, steadier start.** The page no longer shifts while it loads (performance score 83 → 93).
- **Accessibility:** song rows in Liner notes have a real button for the title, the Spotify player is a named region, and the headings in Your listening are in order.

## v1.20 (14 December 2026)

- **Fixed: the Now playing buttons no longer jump around.** They used to move when a song changed (a long title pushed them to another line, and the heart and "Share this moment" disappeared for a moment) and every second while the radio counted down. Now every button keeps its place: buttons that cannot be used right now are dimmed instead of hidden, and the radio countdown sits in a small badge of fixed width.
- Long song titles in Now playing are cut after two lines.

## v1.19 (13 December 2026)

- **Your own file is now on the beat.** The page listens to the whole file once, right on your device, finds the tempo and every beat, and pulses exactly when you hear them. It also waits for the delay of your speakers or headphones (Bluetooth included). The file panel shows the tempo, for example "On the beat · 124 BPM".
- **The real sound, in 40 bands.** For your own file the meter in Now playing shows the song's actual spectrum, and a hit stands out instead of everything filling up.
- **Four meter styles in Now playing:** Rays, Bars, Wave and Rings (a ring goes out on every beat). Change it with the button at the top or the M key. Your choice is remembered.
- Calm look and reduced motion still keep everything still.

## v1.18 (13 December 2026)

- **Fixed for real: old files on phones.** Some phones kept running last version's scripts from the offline copy, so your own file still showed the wrong song and was not saved. Every file now carries the version in its address, and if a phone still mixes versions, the page clears its stored copy once and reloads by itself.
- **Fixed: the file panel no longer shows on top of Now playing.**
- **The player steps aside.** On a computer it no longer covers "Start listening", Radio, the "Make your own" buttons or the open artist: it moves to a free corner and goes back when there is room.
- **Tempo map:** songs with almost the same tempo no longer sit on top of each other, so every dot can be tapped.
- The title font is now loaded first, so the big title appears sooner.
- A small release script now sets the version everywhere at once.

## v1.17 (13 December 2026)

- **The music keeps going.** When a song (or a 30-second preview) ends by itself, the next song starts, with a short "Up next" note. Pausing still stops everything.

## v1.16 (13 December 2026)

- **Three more example pages:** Sami (hip-hop for headphones), Lena (the last hour of the party) and Eva (songs for singing in the shower). Every song was checked against Spotify.
- **Examples on phones are swiped sideways** instead of six tall cards in a column.
- **The browser tab follows the music:** the song's name in the title and a small record in its colour as the tab icon.
- **Easier to read:** the slowly revealed sentence under the artists starts brighter.

## v1.15 (13 December 2026)

- **Favourites.** A ♡ in Now playing keeps the song in your favourites.
- **Your listening.** A new link in the footer shows how many minutes you listened, your most played songs, your top artist and your favourites, each with a play button. It is counted only on this device and can be cleared with one tap.
- **A short tour on the first visit.** Four small bubbles point at the artists, Radio, the play button and "Make your own". Skip it any time; it does not come back.

## v1.14 (13 December 2026)

- **Fixed: the wrong song on screen.** With your own file playing, Now playing still showed the last Spotify song and a Play button. It now shows the file, and Play/Pause (in Now playing and at the top) controls the file. The radio and shared moments now also move the page to the song that is actually playing.
- **Your own files are kept.** The last five files you played (up to 80 MB each) stay on this device, so you can play them again after a reload. "Your own file" shows them in a list; × removes one. Nothing is uploaded.
- **Livelier meters.** The ring in Now playing reaches further, rises quickly and falls softly, with small caps that float down after each hit. The Calm look still turns all of it off.
- **Fixed: buttons without text after an update.** The installed app could mix new pages with last version's scripts. It now always loads the newest files and uses the stored copy only offline.
- **Tidier Now playing on phones:** the buttons line up in a grid, and the file panel no longer covers the controls.

## v1.13 (12 December 2026)

- **Radio.** One button plays the best part of every song, 30 seconds each, in a shuffled order, with a countdown to the next one. Pick a song yourself and the radio steps aside. It is next to "Start listening" and in Now playing.
- **Share this moment.** While a song plays, Now playing has a button that copies a link to that song at that exact second. Whoever opens it gets a small note with a "Play it" button.

## v1.12 (12 December 2026)

- **A look before you open it.** The project page on GitHub now shows a short animation and screenshots of the studio, the story image, Compare with a friend and the phone view.
- **Steadier checks.** Two tests that sometimes failed on a busy computer now wait for the beat instead of sampling a fixed number of times.

## v1.11 (11 December 2026)

- **Compare with a friend.** Paste another Afterglow link and see how well your pages match: a score, the artists you share and the songs you both picked. It all happens in your browser.
- **Find on Spotify.** In the studio, type a song or artist and press "Find on Spotify". Spotify's search opens; copy the song link there and paste it back.
- **Paper story image:** the small coloured text is darker now, so it is easier to read.

## v1.10 (10 December 2026)

- **Reorder songs in the studio.** Drag a song by its ⠿ handle, the same way as artists.
- **Keyboard shortcuts.** Space plays or pauses, ← and → move to the previous or next song, and ? shows the list. There is also a "Shortcuts" link in the footer.
- **Three looks for the story image.** Glow, Paper and Record. You see a small preview of each before you save.

## v1.9 (9 December 2026)

- **Install app button.** On Android and in desktop Chrome it installs Afterglow in one tap. On iPhone it shows the two steps. It sits in "Make your own" and in the footer, and hides once the app is installed.
- **Reorder artists in the studio.** Drag an artist by the ⠿ handle, or use the ↑ button.
- **Calm look.** A switch in the footer turns off the beat pulse, glows and moving effects. Colours still change with each song. Your choice is remembered on this device.

## v1.8 (9 December 2026)

- **Install it on your phone.** Afterglow can now be added to the home screen like an app (Android: "Install app"; iPhone: Share → "Add to Home Screen"). It opens full screen with its own icon, and the page itself opens even without internet. Songs still need a connection, because Spotify plays them.

## v1.7 (9 December 2026)

- **Story image.** One tap turns a page into a 1080×1920 picture for Instagram, WhatsApp or Snapchat stories: the name, every song as a coloured bar, the artists and the site address. On a phone it opens the share menu; on a computer it downloads. It is in "Make your own" for the page you are looking at, and in the studio for your draft.

## v1.6 (9 December 2026)

- **Automated tests.** 21 browser tests run on a desktop and a phone screen after every update (42 runs in all), plus a Lighthouse check of accessibility, best practices, SEO and speed. A red mark on GitHub now catches a broken section link, curtain or player before anyone sees it.
- **Accessibility:** the play button and the tempo dots now have names for screen readers, and the tempo dots are easier to hit with a finger.
- **Fixed** the tempo map label on phones briefly sticking out of the map while the dots grew in.

## v1.5.2 (9 December 2026)

- **Fixed the section curtain** sliding back up after it had gone down. It now drops in, goes down and is gone.

## v1.5.1 (9 December 2026)

- **Removed the "Replay intro" button.** It covered the links at the bottom of the page, such as Privacy.

## v1.5 (9 December 2026)

- **Your own file.** Play a music file from your device (in Now playing, or "Your own file" in the phone menu) and the page reacts to the real sound: the meters follow the actual bass, snare and hi-hats, the lights hit on each detected beat, and a big jump in the music sends a shockwave. The file is played and analysed only in your browser and never uploaded. Spotify songs are still never analysed; the Spotify player pauses while your file plays.
- **Add many songs at once.** In Spotify, select several songs (Ctrl or Cmd, or Shift), copy them, and paste them into an artist in the studio: all of them are added in one go.
- **Follows Spotify.** When you pause inside the Spotify player, or a 30-second preview ends, the page stops too instead of carrying on.
- **Faster.** Sections that are off screen are no longer updated every frame, the background waves are drawn lighter, and the beat effects only restyle the parts that move.
- **Songs without a tempo** now breathe slowly while they play instead of standing still, and no longer show "– BPM".
- **Removed Tap the beat** from Now playing and the studio. The tempo can still be typed under "More options".
- **Song buttons** in an artist card wrap onto a second line instead of running off the edge.
- **Section curtain** now only moves down: it drops in from the top and keeps going down to reveal the section.
- **What's new** link next to the version at the bottom of the page shows these notes.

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
