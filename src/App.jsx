// Imports React Hooks for managing state and side effects.
import { useState, useEffect, useMemo } from "react";

// Imports the reusable game components.
import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";
import GameModal from "./components/GameModal";

// Imports the function for selecting a random hidden word.
import { getRandomWord } from "./words";

// Imports functions for evaluating guesses and keyboard colors.
import {
  evaluateGuess,
  getKeyboardStatuses
} from "./gameLogic";


// Main application component.
function App() {

  // Stores the hidden five-letter solution word.
  const [solutionWord, setSolutionWord] = useState(getRandomWord);

  // Stores the letters currently being typed.
  const [currentGuess, setCurrentGuess] = useState("");

  // Stores all previously submitted guesses.
  const [pastGuesses, setPastGuesses] = useState([]);

  // Stores the color results of completed guesses.
  const [results, setResults] = useState([]);

  // Tracks whether the game is running, won, or lost.
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");

  // Stores messages displayed to the player.
  const [message, setMessage] = useState("");


  // Calculates keyboard colors using previous guesses.
  const keyboardStatuses = useMemo(() => {

    return getKeyboardStatuses(
      pastGuesses,
      solutionWord
    );

  }, [pastGuesses, solutionWord]);


  // Handles the submission of the current guess.
  const submitGuess = () => {

    // Prevents submissions after the game has ended.
    if (gameStatus !== "IN_PROGRESS") return;

    // Checks whether the guess contains exactly five letters.
    if (currentGuess.length !== 5) {

      setMessage("Please enter 5 letters!");

      return;
    }

    // Evaluates the submitted guess against the hidden word.
    const result = evaluateGuess(
      currentGuess,
      solutionWord
    );

    // Adds the new guess to the previous guesses.
    const updatedGuesses = [
      ...pastGuesses,
      currentGuess
    ];

    setPastGuesses(updatedGuesses);

    // Stores the color results of the submitted guess.
    setResults([
      ...results,
      result
    ]);

    // Clears the current input for the next attempt.
    setCurrentGuess("");

    setMessage("");


    // Checks whether the submitted guess matches the solution.
    if (currentGuess === solutionWord) {

      setGameStatus("WON");

    }

    // Ends the game after six incorrect guesses.
    else if (updatedGuesses.length === 6) {

      setGameStatus("LOST");

    }

  };


  // Handles physical and virtual keyboard input.
  const handleKey = (key) => {

    // Ignores input when the game has ended.
    if (gameStatus !== "IN_PROGRESS") return;


    // Handles Enter to submit the current guess.
    if (key === "ENTER") {

      submitGuess();

    }


    // Handles Backspace to remove the last letter.
    else if (key === "BACKSPACE") {

      setCurrentGuess((previous) =>
        previous.slice(0, -1)
      );

      setMessage("");

    }


    // Accepts only alphabetical characters from A to Z.
    else if (/^[A-Z]$/.test(key)) {

      setCurrentGuess((previous) => {

        // Prevents the player from entering more than five letters.
        if (previous.length < 5) {

          return previous + key;

        }

        return previous;

      });

      setMessage("");

    }

  };


  // Adds a listener for physical keyboard events.
  useEffect(() => {

    // Processes each key pressed on the physical keyboard.
    const handleKeyDown = (event) => {

      // Ignores browser shortcuts involving modifier keys.
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
      ) return;


      // Submits the guess when Enter is pressed.
      if (event.key === "Enter") {

        event.preventDefault();

        handleKey("ENTER");

      }

      // Removes the last letter when Backspace is pressed.
      else if (event.key === "Backspace") {

        event.preventDefault();

        handleKey("BACKSPACE");

      }

      // Converts alphabetical input to uppercase.
      else if (/^[a-zA-Z]$/.test(event.key)) {

        handleKey(event.key.toUpperCase());

      }

    };


    // Registers the keyboard event listener.
    window.addEventListener(
      "keydown",
      handleKeyDown
    );


    // Removes the listener when the effect is cleaned up.
    return () => {

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

    };

  }, [handleKey]);


  // Resets all game states and selects a new hidden word.
  const restartGame = () => {

    setSolutionWord(getRandomWord());

    setCurrentGuess("");

    setPastGuesses([]);

    setResults([]);

    setGameStatus("IN_PROGRESS");

    setMessage("");

  };


  // Displays the complete game interface.
  return (

    <main className="app">

      {/* Displays the game title and restart button. */}
      <header className="header">

        <h1>WORDLE</h1>

        <button onClick={restartGame}>
          New Game
        </button>

      </header>


      {/* Provides instructions to the player. */}
      <p className="instructions">
        Guess the hidden 5-letter word in 6 tries.
      </p>


      {/* Displays the six-row game board. */}
      <GameBoard
        pastGuesses={pastGuesses}
        currentGuess={currentGuess}
        results={results}
      />


      {/* Displays validation messages or keyboard instructions. */}
      <p className="message">
        {message || "Use your keyboard to enter letters."}
      </p>


      {/* Displays the interactive virtual keyboard. */}
      <Keyboard
        onKey={handleKey}
        statuses={keyboardStatuses}
      />


      {/* Displays the number of attempts already used. */}
      <p className="attempts">
        {pastGuesses.length} / 6 attempts used
      </p>


      {/* Displays the winning or losing modal when the game ends. */}
      <GameModal
        status={gameStatus}
        solution={solutionWord}
        onRestart={restartGame}
      />

    </main>

  );

}

// Exports App so it can be rendered by main.jsx.
export default App;