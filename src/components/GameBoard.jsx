//Uchit Joshi
// Imports the Row component to build the game board.
import Row from "./Row";


// Creates the main six-row game board.
export default function GameBoard({
  pastGuesses,
  currentGuess,
  results
}) {

  return (

    <div className="board">

      {/* Generates exactly six rows for the game. */}
      {Array.from({ length: 6 }, (_, index) => {

        // Checks whether the current row contains a submitted guess.
        const isPast = index < pastGuesses.length;

        // Identifies the row where the player is typing.
        const isCurrent = index === pastGuesses.length;

        return (

          <Row

            // Provides a unique key for each row.
            key={index}

            // Displays the submitted, current, or empty guess.
            guess={
              isPast
                ? pastGuesses[index]
                : isCurrent
                ? currentGuess
                : ""
            }

            // Displays the color results for completed guesses.
            result={isPast ? results[index] : []}

          />

        );

      })}

    </div>

  );

}