import React from "react";
import { createRoot } from "react-dom/client";
import ItineraryMap from "./ItineraryMap.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ItineraryMap />
  </React.StrictMode>
);
