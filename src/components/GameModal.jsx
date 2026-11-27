//Uchit Joshi
// Creates a modal for displaying the game result.
export default function GameModal({
  status,
  solution,
  onRestart
}) {

  // Hides the modal while the game is running.
  if (status === "IN_PROGRESS") {
    return null;
  }

  // Checks whether the player has won.
  const won = status === "WON";

  return (

    // Creates a dark background behind the modal.
    <div className="modal-backdrop">

      <div className="modal">

        {/* Displays the winning or losing message. */}
        <h2>
          {won ? "You Won!" : "Game Over"}
        </h2>

        <p>
          {won
            ? "Congratulations! You found the word."
            : "The correct word was:"}
        </p>

        {/* Reveals the hidden word when the player loses. */}
        {!won && (
          <h2 className="solution">
            {solution}
          </h2>
        )}

        {/* Allows the player to start another round. */}
        <button
          className="restart-button"
          onClick={onRestart}
        >
          Play Again
        </button>

      </div>

    </div>

  );

}