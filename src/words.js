// List of possible five-letter words for the game.
export const WORDS = [
  "MANGO",
  "BRAVE",
  "CRANE",
  "DREAM",
  "EARTH",
  "FLAME",
  "GRAPE",
  "HOUSE",
  "LIGHT",
  "MUSIC",
  "PLANT",
  "QUIET",
  "SMILE",
  "TRAIN",
  "WATER"
];

// Selects a random word from the word list.
export const getRandomWord = () => {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
};