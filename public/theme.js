// Apply a saved dark theme before the page paints.
try {
  if (localStorage.getItem("trippygo-theme") === "dark")
    document.documentElement.dataset.theme = "dark";
} catch {}
