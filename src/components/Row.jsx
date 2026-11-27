//Uchit Joshi
// Imports the Tile component to create individual letter boxes.
import Tile from "./Tile";


// Creates one row containing five tiles.
export default function Row({ guess = "", result = [] }) {

  return (

    <div className="board-row">

      {/* Creates five tiles using an array. */}
      {Array.from({ length: 5 }, (_, index) => (

        <Tile

          // Provides a unique key for each tile.
          key={index}

          // Displays the guessed letter or an empty string.
          letter={guess[index] || ""}

          // Applies the evaluated color status.
          status={result[index] || ""}

        />

      ))}

    </div>

  );

}