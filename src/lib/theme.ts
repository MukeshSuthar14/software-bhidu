export const THEME_STORAGE_KEY = "theme";

// Runs before first paint so a saved theme never flashes; follows the OS until one is saved.
export const THEME_SCRIPT = `(function () {
  var media = matchMedia("(prefers-color-scheme: dark)");
  function apply() {
    var saved = null;
    try { saved = localStorage.getItem("${THEME_STORAGE_KEY}"); } catch (e) {}
    document.documentElement.dataset.theme =
      saved === "light" || saved === "dark" ? saved : media.matches ? "dark" : "light";
  }
  apply();
  media.addEventListener("change", apply);
  addEventListener("storage", apply);
})()`;
