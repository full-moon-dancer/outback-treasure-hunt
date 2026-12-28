# Outback Treasure Hunt

A clay-style driving game for a TV web browser. Point left or right to steer, or click the coins to collect them.

There are four places, each with a hat stall and a treasure chest. The desert has a hungry dinosaur and a river with a saw-finned shark. Its chest leads to a giant garden, with flowers as tall as trees, a snapping plant, a bumblebee that swoops for the coins and a caterpillar that crosses the path. The garden's chest leads to a jungle in the evening, which grows on the back of a giant sleeping crocodile. The road rises and falls as it breathes, its tail swishes across, its sneeze blows hats off, trees get up and walk over the road holding out coins, and the full moon has the face of a sleeping cat. The treasure is on its nose. The jungle's chest leads to the last place, a sheep farm in rolling green hills with white wind turbines. The road splits in two: one way goes over the windy hills, where a turbine picks the ute up and swings it round, and the other goes through the sheep, where a whole mob jumps over the bonnet and one sheep is as big as a hill. Both roads meet again before the treasure. The shearing shed covers the ute in wool until the wind blows it off, and now and then a kangaroo hops across; the ute bounces off. Once more than one place has been found, a picture on the start screen goes from one to the next. The Build screen dresses the driver and the collector in clay pieces and paints the ute. Coins, characters and paint are remembered inside the browser only; nothing is sent anywhere. The little controller on the start screen opens a controller check page; the three-line button leaves it. With a controller connected, two people can play together: one steers, one collects. With two controllers, the first to move its stick drives. Every menu works with the TV remote or the controller: the stick or cross pad moves, A chooses, and any of the small middle buttons pauses a drive, with pictures to carry on, change clothes or go home. Most drives are sunny. About one in every five or six is wet, with rain or a thunderstorm; the weather lasts the whole drive, and wet roads are a bit slippery. At the farm it also snows about one drive in six, and some days are windy. About one in twelve or thirteen is foggy, and things loom up out of it. Once every 22 to 35 drives, picked at random each time, they ride a dinosaur instead of the ute.

Every twenty coins, the jar bursts into a present that decorates the ute, and starts again from nothing. Every trip begins with a bare ute, so the presents are there to be won again. Everything that's picked up is also saved as spending money, a hundred coins at most, for hats, costumes and paint.

The four small pictures on the start screen go straight to any of the places.

A golden key jumps out of the farm's treasure chest and winds up the ute, which unfolds into a robot: the cab is its chest, with the driver still inside, the tray splits into its legs, and the wheels become roller skates. From then on, whoever steers can press the button to make the ute stand up, and press again to make it leap. It skates for a while, leaps rivers by itself, folds back into a ute, and is wound up again as they drive.

At each treasure chest there are two buttons: Next dives through the chest to the next place, with the presents still on the ute, and Again starts the same place over. The last chest leads back round to the first place.

Drivers can turn round and go back for coins they missed: hold the stick back, press down on the remote, or click the U-turn picture. The same again carries on, and the ute turns back by itself once there's nothing left to fetch.

The collector has one button and never needs to point. It jumps, to catch the coins and balloons that hang overhead, and when something hungry is coming it throws a snack instead: a sausage for the dinosaur, a fish for the sharks, a flower for the bee. In the jungle the same button gives a walking tree a high five for its coins, jumps over the tail, or holds on to the hat. At the farm it whistles for the sheep, tickles the giant one and toots the horn at the kangaroo. In Collect, the remote can click on coins as well.

To try the rare drives without waiting, click the small numbers in the corner of the start screen: each click picks what the next drive will be like (fog, rain, thunderstorm, dinosaur ride, snow or wind at the farm, or as usual).

- `src/` is the game, `tools/` sculpts the clay models and builds the website files.
- `tools/words.mjs` holds the words that are modelled in clay lettering. The sky is a painted backdrop, as in clay films; everything in front of it is clay.
- `npm install`, then `npm run build`. Use `npm run bake` after changing a model.
- Raise the number in `src/version.js` for every release. It shows in the corner of the game.

Uses [three.js](https://threejs.org) (MIT licence) and the [Chango](https://fonts.google.com/specimen/Chango) font (SIL Open Font Licence).
