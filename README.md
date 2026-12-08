# NEON FLIP: GRAVITY ESCAPE
Offline neon arcade game. Vanilla HTML5/CSS3/JS, Canvas rendering, Web Audio sound + generated music, LocalStorage for best score and sound setting. No libraries, no network, no assets.

## Run
**Desktop:** unzip, double-click `index.html` (Chrome, Firefox, Edge, Safari).
**Mobile:** copy the folder to your phone and open `index.html` in the browser, or host the folder on any static server (e.g. `python3 -m http.server`) and open the address on your phone. Rotate to landscape. Tap to flip.

## Controls
Space / Arrow Up / click / tap = flip gravity. P or Esc = pause. The on-screen pause button works on touch devices.

## Features
- Gravity-flipping energy ball with smooth acceleration, squash on landing, glowing trail
- Obstacles: static spikes (1-3 wide), moving pistons, rotating blades, blinking vertical lasers with telegraph, electric walls, moving platforms, double combinations
- Fair generation: obstacle gaps always leave flip time; lasers/walls always have a safe side; staying on the safe side is never fatal
- Orbs, orb combos with multiplier (up to x5), near-miss bonus, floating score text
- 5 difficulty levels (every 30s): speed, spawn frequency and pattern variety increase
- HUD: score, best, energy, combo, time, level
- Game over screen with stats and new-high-score animation; instant restart
- Pause/resume, auto-pause when the tab is hidden
- Sound on/off (saved), SFX for flip/orb/near-miss/hit/buttons/level-up, generated background music
- Screen shake, particle explosions, animated menu, 16:9 responsive canvas, hi-DPI aware
