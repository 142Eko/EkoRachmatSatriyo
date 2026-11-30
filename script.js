const toggleBtn = document.getElementById("themeToggle");
const html = document.documentElement;
const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const savedTheme = localStorage.getItem("theme");
const initialTheme = savedTheme ? savedTheme : systemPrefersDark ? "dark" : "light";
setTheme(initialTheme);

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  if (!localStorage.getItem("theme")) setTheme(e.matches ? "dark" : "light");
});

toggleBtn.addEventListener("click", () => {
  const current = html.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  setTheme(next);
  localStorage.setItem("theme", next);
});

function setTheme(theme) {
  html.setAttribute("data-theme", theme);
  toggleBtn.textContent = theme === "light" ? "☀️" : "🌙";
}
