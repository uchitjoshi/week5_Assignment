// Evaluates each letter of the submitted guess.
export function evaluateGuess(guess, solution) {

  // Initially marks all letters as absent.
  const result = Array(5).fill("absent");

  // Creates a copy of the hidden word for checking letters.
  const remaining = solution.split("");


  // First checks letters in the correct position.
  for (let i = 0; i < 5; i++) {

    if (guess[i] === solution[i]) {

      // Marks the letter green when it matches the position.
      result[i] = "correct";

      // Removes the matched letter to prevent duplicate counting.
      remaining[i] = null;
    }
  }


  // Checks whether unmatched letters exist in another position.
  for (let i = 0; i < 5; i++) {

    // Skips letters already marked as correct.
    if (result[i] === "correct") continue;

    // Searches for the guessed letter in the remaining word.
    const index = remaining.indexOf(guess[i]);

    if (index !== -1) {

      // Marks the letter yellow when it exists in another position.
      result[i] = "present";

      // Removes the matched occurrence.
      remaining[index] = null;
    }
  }

  // Returns the final color status of all five letters.
  return result;
}


// Updates the virtual keyboard colors using previous guesses.
export function getKeyboardStatuses(guesses, solution) {

  // Defines the priority of each letter status.
  const priority = {
    absent: 1,
    present: 2,
    correct: 3
  };

  // Stores the current color status of each keyboard letter.
  const statuses = {};


  // Checks every previously submitted guess.
  guesses.forEach((guess) => {

    // Evaluates the letters in the submitted guess.
    const results = evaluateGuess(guess, solution);

    results.forEach((status, index) => {

      // Gets the current letter.
      const letter = guess[index];

      // Keeps the strongest color status for each letter.
      if (
        !statuses[letter] ||
        priority[status] > priority[statuses[letter]]
      ) {
        statuses[letter] = status;
      }

    });

  });

  // Returns the updated keyboard colors.
  return statuses;
}