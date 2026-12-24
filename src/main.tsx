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

// The build writes HTML for the public pages and marks which one each file
// holds. Any other URL gets a fallback file, so it renders fresh.
const { pathname, search, hash } = window.location;
const path = `/${pathname.slice(import.meta.env.BASE_URL.length)}`;
const isPrerendered =
  root.dataset.prerendered === path.replace(/(.)\/$/, "$1") && !search && !hash;

if (isPrerendered) hydrateRoot(root, app);
else createRoot(root).render(app);
