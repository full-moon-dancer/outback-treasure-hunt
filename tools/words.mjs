// Everything the game writes in clay letters.
export const LABELS = ['Drive', 'Build', 'Collect', 'Together', 'Again'];
export const SIGNS = { // picture name -> its lines
  title: ['Outback Treasure Hunt'], next: ['Next stop:', 'the flower place!', 'We’re still making it.'], loading: ['Loading'], paused: ['Paused'], stick: ['Stick'], button: ['Button'],
  say0: ['Press a button', 'on your controller'], say1: ['Push the stick left and right,', 'then press a button'], say2: ['That one works! Now press', 'a button on the other one'], say3: ['Now both push your sticks', 'at the same time'], say4: ['Both controllers work!'], say5: ['A controller dropped out.', 'Press a button to wake it'], say6: ['This TV can’t read', 'controllers'],
};
export const WORDS = [...LABELS, ...Object.values(SIGNS).flat(), '0123456789'];
export const LETTERS = [...new Set(WORDS.join('').replace(/ /g, ''))];
