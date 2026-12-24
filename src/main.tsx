import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { BrowserRouter } from "react-router-dom";

const root = document.getElementById("root");
if (!root) throw new Error("Missing application root");

const app = (
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Only the plain homepage is prerendered; GitHub Pages serves that same markup
// for every other URL, so those must render fresh instead of hydrating.
const { pathname, search, hash } = window.location;
const isPrerendered =
  root.hasChildNodes() &&
  pathname === import.meta.env.BASE_URL &&
  !search &&
  !hash;

if (isPrerendered) hydrateRoot(root, app);
else createRoot(root).render(app);
