const nav = document.querySelector(".nav");
const menu = document.querySelector("#site-menu");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = [...menu.querySelectorAll("a")];
const navSections = navLinks.map(link => document.querySelector(link.hash));
const progress = document.querySelector(".scroll-progress");
const backTop = document.querySelector(".back-top");
const year = new Date().getFullYear();
document.querySelector("#copyright-year").textContent = year;

function monthIndex(date) {
  return date.getUTCFullYear() * 12 + date.getUTCMonth();
}

const priorMonths = monthIndex(new Date("2024-08-01")) - monthIndex(new Date("2022-02-01"));
const currentMonths = Math.max(0, monthIndex(new Date()) - monthIndex(new Date("2025-08-01")));
const fullYears = Math.floor((priorMonths + currentMonths) / 12);
document.querySelector("[data-experience]").textContent = `${String(fullYears).padStart(2,"0")}+`;

function setMenu(open) {
  menu.toggleAttribute("data-open", open);
  menuToggle.setAttribute("aria-expanded", open);
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}

nav.classList.add("js-nav");
menuToggle.hidden = false;
menuToggle.addEventListener("click", () => setMenu(!menu.hasAttribute("data-open")));
navLinks.forEach((link, index) => link.addEventListener("click", () => {
  if (!menu.hasAttribute("data-open")) return;
  setMenu(false);
  const section = navSections[index];
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
}));
document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || !menu.hasAttribute("data-open")) return;
  setMenu(false);
  menuToggle.focus();
});
document.addEventListener("click", event => {
  if (!nav.contains(event.target)) setMenu(false);
});
matchMedia("(max-width: 900px)").addEventListener("change", () => setMenu(false));

let pendingScroll = false;
function updateScroll() {
  pendingScroll = false;
  const scrollRange = document.documentElement.scrollHeight - innerHeight;
  const scrollTop = window.scrollY;
  progress.style.transform = `scaleX(${scrollRange > 0 ? Math.max(0, Math.min(1, scrollTop / scrollRange)) : 0})`;
  backTop.hidden = scrollTop < 600;

  const activationLine = Math.min(innerHeight * .32, 180);
  let active = 0;
  for (const [index, section] of navSections.entries()) {
    if (section.getBoundingClientRect().top <= activationLine) active = index;
  }
  if (scrollRange > 0 && scrollTop >= scrollRange - 2) active = navSections.length - 1;
  navLinks.forEach((link, index) => {
    if (index === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function scheduleScrollUpdate() {
  if (pendingScroll) return;
  pendingScroll = true;
  requestAnimationFrame(updateScroll);
}

window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
window.addEventListener("resize", scheduleScrollUpdate);
new ResizeObserver(scheduleScrollUpdate).observe(document.querySelector("main"));
updateScroll();

document.querySelectorAll("[data-filters]").forEach(group => {
  const name = group.dataset.filters;
  const grid = document.getElementById(`${name}-grid`);
  const status = document.getElementById(`${name}-status`);
  const cards = [...grid.children];
  const buttons = [...group.querySelectorAll("button")];
  group.hidden = false;

  group.addEventListener("click", event => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;
    const category = button.dataset.filter;
    buttons.forEach(option => option.setAttribute("aria-pressed", option === button));
    let count = 0;
    cards.forEach(card => {
      const matches = category === "all" || card.dataset.categories.split(" ").includes(category);
      card.hidden = !matches;
      if (matches) count++;
    });
    status.textContent = `${count} of ${cards.length} ${name === "skills" ? "technology categories" : "projects"} shown.`;
    scheduleScrollUpdate();
  });
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  const article = document.querySelector(`${link.hash}.featured-case`);
  if (!article) return;
  link.addEventListener("click", () => {
    if (article.hidden) document.querySelector('[data-filters="projects"] [data-filter="all"]').click();
  });
});

const copyButton = document.querySelector(".copy-email");
const copyStatus = document.querySelector("#copy-status");
const emailLink = document.querySelector("#email-address");
copyButton.hidden = false;
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(emailLink.textContent.trim());
    copyStatus.textContent = "Email address copied.";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(emailLink);
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = "Email address selected. Use your device’s Copy command.";
  }
});
