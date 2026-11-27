//Uchit Joshi
// Defines the three rows of the virtual keyboard.
const keyboardRows = [
  "QWERTYUIOP",
  "ASDFGHJKL",
  "ZXCVBNM"
];


// Creates an interactive on-screen keyboard.
export default function Keyboard({ onKey, statuses }) {

  return (

    <div className="keyboard">

      {/* Generates the three rows of keyboard buttons. */}
      {keyboardRows.map((row, index) => (

        <div className="key-row" key={row}>

          {/* Adds the Enter button to the last row. */}
          {index === 2 && (

            <button
              className="key wide"
              onClick={() => onKey("ENTER")}
            >
              ENTER
            </button>

          )}

          {/* Creates a clickable button for each letter. */}
          {row.split("").map((letter) => (

            <button

              key={letter}

              // Applies the color status of the guessed letter.
              className={`key ${statuses[letter] || ""}`}

              // Sends the clicked letter to the main component.
              onClick={() => onKey(letter)}
            >
              {letter}

            </button>

          ))}

          {/* Adds the Backspace button to the last row. */}
          {index === 2 && (

            <button
              className="key wide"
              onClick={() => onKey("BACKSPACE")}
            >
              ⌫
            </button>

          )}

        </div>

      ))}

    </div>

  );

}