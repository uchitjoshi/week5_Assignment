//Uchit Joshi
// Creates a reusable component for displaying one letter tile.
export default function Tile({ letter, status }) {

  // Applies CSS classes depending on the letter and its status.
  return (
    <div className={`tile ${status} ${letter ? "filled" : ""}`}>

      {/* Displays the letter inside the tile. */}
      {letter}

    </div>
  );

}