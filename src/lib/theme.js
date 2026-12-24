const KEY = "fynivix-theme";

export function systemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "night" : "day";
}

export function readTheme() {
  const saved = localStorage.getItem(KEY);
  if (saved === "day" || saved === "night") return saved;
  return systemTheme();
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
}

export function saveTheme(theme) {
  localStorage.setItem(KEY, theme);
  applyTheme(theme);
}
