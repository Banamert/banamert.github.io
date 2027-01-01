// Zwei interaktive Funktionen: Theme wechseln und Projektkarten filtern.
const themeButton = document.querySelector("#theme");
const root = document.documentElement;
const isEnglish = root.lang === "en";
const filters = [...document.querySelectorAll("[data-filter]")];
const cards = [...document.querySelectorAll("[data-tags]")];
const status = document.querySelector("#filter-status");

function applyTheme(theme) {
  const light = theme === "light";
  root.dataset.theme = light ? "light" : "dark";
  themeButton.setAttribute("aria-pressed", String(light));
  themeButton.setAttribute("aria-label", light ? (isEnglish ? "Switch to dark theme" : "Dunkles Design einschalten") : (isEnglish ? "Switch to light theme" : "Helles Design einschalten"));
  themeButton.innerHTML = light ? (isEnglish ? "☾ <span>Dark</span>" : "☾ <span>Dunkel</span>") : (isEnglish ? "☀ <span>Light</span>" : "☀ <span>Hell</span>");
}
try {
  const saved = localStorage.getItem("portfolio-theme");
  if (saved === "light" || saved === "dark") applyTheme(saved);
} catch (_) { /* Speicher kann in privaten Browserkontexten deaktiviert sein. */ }

themeButton.addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  applyTheme(next);
  try { localStorage.setItem("portfolio-theme", next); } catch (_) {}
});

filters.forEach(button => button.addEventListener("click", () => {
  const selection = button.dataset.filter;
  filters.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
  cards.forEach(card => {
    card.hidden = selection !== "all" && !card.dataset.tags.split(" ").includes(selection);
  });
  const count = cards.filter(card => !card.hidden).length;
  status.textContent = isEnglish ? count + (count === 1 ? " project shown" : " projects shown") : count + " Projekte angezeigt";
}));
