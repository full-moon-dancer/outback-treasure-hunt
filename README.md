# Outback Treasure Hunt

A clay-style driving game for a TV web browser. Point left or right to steer, or click the coins to collect them.

So far: a desert level with a hungry dinosaur, a river with a saw-finned shark, a hat stall and a treasure chest. The Build screen dresses the driver and the collector in clay pieces and paints the ute. Coins, characters and paint are remembered inside the browser only; nothing is sent anywhere. The little controller on the start screen opens a controller check page. With a controller connected, two people can play together: one steers, one collects. Every menu works with the TV remote or the controller: the stick or cross pad moves, A chooses, the three-line button pauses a drive (with a picture button to go home) and the two-squares button opens the Build screen. Most drives are sunny. About one in every five or six is wet, with rain or a thunderstorm; the weather lasts the whole drive, and wet roads are a bit slippery.

- `src/` is the game, `tools/` sculpts the clay models and builds the website files.
- `tools/words.mjs` holds the words that are modelled in clay lettering. The sky is a painted backdrop, as in clay films; everything in front of it is clay.
- `npm install`, then `npm run build`. Use `npm run bake` after changing a model.
- Raise the number in `src/version.js` for every release. It shows in the corner of the game.

Uses [three.js](https://threejs.org) (MIT licence) and the [Chango](https://fonts.google.com/specimen/Chango) font (SIL Open Font Licence).
