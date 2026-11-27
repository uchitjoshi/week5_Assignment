// Imports React to enable JSX rendering.
import React from "react";

// Imports ReactDOM to display the application in the browser.
import ReactDOM from "react-dom/client";

// Imports the main App component.
import App from "./App";

// Imports the application's CSS styling.
import "./styles.css";


// Finds the root HTML element and renders the React application.
ReactDOM.createRoot(
  document.getElementById("root")
).render(

  // Enables additional development checks using StrictMode.
  <React.StrictMode>

    <App />

  </React.StrictMode>

);