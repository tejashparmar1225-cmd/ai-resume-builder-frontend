// src/main.jsx

import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

/* Styles */
import "@/styles/globals.css";
//import "@/styles/theme.css";
//import "@/styles/animations.css";
//import "@/styles/typography.css";

/* ==========================
   ROOT RENDER
========================== */

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);