const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const languageButtons = document.querySelectorAll(".lang-button");
const translatableElements = document.querySelectorAll("[data-en][data-ja]");
function setLanguage(lang) {
  const selected = lang === "ja" ? "ja" : "en";
  document.documentElement.lang = selected;
  translatableElements.forEach((element) => {
    const content = element.dataset[selected];
    if (content !== undefined) element.innerHTML = content;
  });
  languageButtons.forEach((button) => {
    const active = button.dataset.lang === selected;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  localStorage.setItem("preferredLanguage", selected);
}
languageButtons.forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.lang)));
setLanguage(localStorage.getItem("preferredLanguage") || "en");
