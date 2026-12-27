# Wallop

**[Play it in your browser](https://charlie45743.github.io/wallop/)** on a computer, with a keyboard or gamepad. Nothing to install.

This is a test version. Found a bug or got an idea? [Tell me here](https://github.com/Charlie45743/wallop/issues), with the version number from the title screen.

Side-view horde roguelike. Slide down hills, slam into crowds, wake the boss, reach the next stage. Six stages in every run, ending in The Toybox. 9 heroes each with a special move, 30 weapons that each evolve, 76 items, 37 enemies, 6 bosses, 6 mini-bosses, 12 outlaws, 93 quests, four difficulties and ten challenge levels.

A mini-boss drops in partway through every stage, and the clock stops while you fight. The gate stays locked until it is beaten, though knocking on the gate calls it early. Each is made of something different (hedge, gold, stained glass, wool, china, paper) and carries a trophy item you cannot find anywhere else.

Bosses, mini-bosses and outlaws take full damage only up to a share of their health each second (`soak` in `src/game.js`), so a huge build wins sooner but cannot skip the fight.

Text rule: every line says plainly what a thing is or does. No jokes that leave the player guessing.

Chests cost gold, and the price goes up with each one you open. Some of them bite. Each stage draws three landmarks from five (hoop run, wanted board, cannon, pinata, buried chest), never two of a kind. Snacks are the passive upgrades: eat one, get the stat, and the right snack evolves a level 6 weapon. About once a minute something happens: falling pianos, a stampede, a gold rush, a power cut, a parachuted crate or a growth spurt. Outlaws turn furious at half health and learn a second trick. Standing still gets tomatoes thrown at you.

Play: open `dist/wallop.html`, or run `npm start` and go to http://localhost:5190

| Key | Does |
|---|---|
| A D / arrows | Move |
| Space | Jump (twice in the air) |
| S / Shift | Slide on the ground, slam in the air |
| E | Use gates, shops, slots, posters and chests |
| Q / F | Special move, once the purple bar is full |
| 1 2 3 | Pick a card, R rerolls |
| Esc | Pause |

Gamepads work too.

## Changing things

- `src/data.js`: weapons, items, heroes, enemies, stage length and all the numbers
- `src/game.js`: movement, combat, enemy and boss behaviour
- `src/ui.js`: menus and HUD
- `tools/`: every sprite is a small 3D model rendered to pixels. Edit `heroes.mjs`, `enemies.mjs`, `minis.mjs` (mini-bosses), `props.mjs` or `backdrop.mjs`, then `npm run bake`. Backdrops reuse the same models at a smaller size, so everything shares one pixel grid and outline
- `npm run build` rebuilds `dist/wallop.html`. A tab open on localhost reloads itself on the menus when it sees a newer build. The version number on the title screen is `G.ver` in `src/main.js`
- `node tools/sim.mjs 60 normal .35` plays full runs without graphics to check difficulty. The last number is how much damage the bot takes: 1 is reckless, .35 is careful. Set `HERO=bins,dunk` to pick who plays, and `STRONG=2` for a player with a very good build
- `node tools/probe.mjs weapons` (or `outlaws`, `events`, `mobs`, `minis`) checks one kind of thing on its own
- `node tools/gallery.mjs icons|mobs|heroes|shots|props|minis out.png [names]` draws a contact sheet of sprites without the full bake
- `node tools/pace.mjs 1 80` plays a fresh save run after run and spends as it goes, to check how long the unlocks last
- `node tools/music.mjs` rebuilds the soundtrack (nine tracks; the tunes are in `tools/songs.mjs`)
- `node tools/sfx.mjs` rebuilds the recorded sounds (the raw recordings are not in this repository). Sources and licences are in `audio/CREDITS.txt` (all CC0)
