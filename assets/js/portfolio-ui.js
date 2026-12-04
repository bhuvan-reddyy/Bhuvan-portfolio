import { factsReady, formatBostonDate } from "./pulse.js?v=1";

const html = document.documentElement;
const mobile = matchMedia("(max-width: 768px)");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const main = document.querySelector("main");
const mobileNav = document.querySelector(".mobile-nav");
const more = document.querySelector("#mobile-more");
const search = document.querySelector("#portfolio-search");
const query = search.querySelector("input");
const searchResults = search.querySelector("[data-search-results]");
const reader = document.querySelector("#project-reader");
const readerBody = reader.querySelector(".project-reader-body");
const projectGrid = document.querySelector("#projects-grid");
const projects = [...projectGrid.children];
const resume = document.querySelector(".nav-resume").getAttribute("href");
const github = document.querySelector("#github-activity a").href;
const linkedin = document.querySelector(".nav-actions a[aria-label='LinkedIn']").href;
const recruiterBar = document.querySelector(".recruiter-toolbar");
const nodes = (selector, parent = document) => [...parent.querySelectorAll(selector)];

function element(tag, text, className) {
  const item = document.createElement(tag);
  if (text) item.textContent = text;
  if (className) item.className = className;
  return item;
}

function anchor(text, href, className) {
  const link = element("a", text, className);
  link.href = href;
  if (href.startsWith("https:") || href === resume) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  return link;
}

function button(text, callback, className) {
  const action = element("button", text, className);
  action.type = "button";
  action.addEventListener("click", callback);
  return action;
}

function focusSection(section) {
  if (!section) return;
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
}

function showDialog(dialog) {
  if (!dialog.open) dialog.showModal();
}

nodes("[data-close-dialog]").forEach(action => {
  action.addEventListener("click", () => action.closest("dialog").close());
});
for (const dialog of [more, search]) {
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
}
document.querySelector("[data-open-more]").addEventListener("click", () => showDialog(more));

const entries = [
  ["Home", "#hero", "Bhuvan Sai Reddy, Full Stack Software Engineer"],
  ["About me", "#about", "Professional summary"],
  ["MFS Investment Management", "#experience", "Employment · GMT-Manager, ESG, React, FastAPI, Azure"],
  ["Airbnb", "#experience", "Employment · Angular, Blazor, .NET, SQL Server, AWS"],
  ["Education", "#education", "Hult International Business School · Presidency University"],
  ["Technology", "#tech-stack", "Skills, languages and frameworks"],
  ["Resume", resume, "One-page PDF"],
  ["Contact", "#footer", "Email, LinkedIn and GitHub"],
  ["Developer Pulse", "#pulse", "Boston clock, local time and employment timeline"],
  ["Engineering facts", "#engineering-facts", "Fact of the day and technology history"],
  ["GitHub activity", "#github-activity", "Public repositories and recent events"],
  ["Engineering playground", "#playground", "REST, SQL, reservations, ETL, AWS, Scrum and AI"],
  ["Developer terminal", "#developer-terminal", "Portfolio commands"],
];
for (const project of projects) {
  entries.push([project.querySelector("h3").textContent, `#${project.id}`,
    nodes(".tags li", project).slice(0, 8).map(tag => tag.textContent).join(", ")]);
}
for (const skill of nodes("#skills-grid .skill-card")) {
  entries.push([skill.querySelector("h3").textContent, "#tech-stack",
    nodes(".tags li", skill).map(tag => tag.textContent).join(", ")]);
}
const suggested = [0, 2, 4, 6, 7, 9, 11];
function displaySearch() {
  const words = query.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const matches = words.length ? entries
    .filter(entry => words.every(word => entry.join(" ").toLocaleLowerCase().includes(word)))
    .sort((a, b) => Number(words.some(word => b[0].toLowerCase().includes(word))) -
                   Number(words.some(word => a[0].toLowerCase().includes(word))))
    : suggested.map(index => entries[index]);
  searchResults.replaceChildren(...matches.slice(0, 14).map(([title, href, description, fact]) => {
    const item = element("li");
    const link = anchor(title, href);
    if (fact) link.dataset.searchFact = title;
    link.append(element("small", description));
    item.append(link);
    return item;
  }));
  if (!matches.length) searchResults.append(element("li", "No matching results."));
  search.querySelector("[data-search-status]").textContent = words.length ? `${matches.length} matching results` : "Suggested links";
}

function openSearch() {
  displaySearch();
  showDialog(search);
  query.focus();
}
nodes("[data-open-search]").forEach(action => {
  action.hidden = false;
  action.addEventListener("click", openSearch);
});
query.addEventListener("input", displaySearch);
search.addEventListener("keydown", event => {
  const links = nodes("a", searchResults);
  if (event.target === query && event.key === "Enter" && links.length) {
    event.preventDefault();
    links[0].click();
  } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    const current = links.indexOf(document.activeElement);
    const next = event.key === "ArrowDown" ? current + 1 : current - 1;
    if (links[next]) {
      event.preventDefault();
      links[next].focus();
    } else if (current === 0 && event.key === "ArrowUp") {
      event.preventDefault();
      query.focus();
    }
  }
});
document.addEventListener("keydown", event => {
  if (event.defaultPrevented || event.key.toLowerCase() !== "k" || !(event.ctrlKey || event.metaKey) ||
      event.altKey || event.shiftKey || document.querySelector("dialog[open]") ||
      event.target.closest("input,textarea,select,[contenteditable]")) return;
  event.preventDefault();
  openSearch();
});
factsReady.then(facts => {
  for (const fact of facts) entries.push([fact.headline, "#engineering-facts", `${fact.category} · ${fact.summary}`, true]);
  if (search.open) displaySearch();
});

const carousel = element("div", "", "mobile-projects");
const slides = element("div", "", "project-slides");
slides.setAttribute("aria-label", "Swipe through selected projects");
const projectCards = projects.map(project => {
  const title = project.querySelector("h3").textContent;
  const photo = project.querySelector("figure img").cloneNode(false);
  photo.alt = "";
  photo.loading = "lazy";
  const copy = project.querySelector(".feature-copy, .project-content");
  const summary = copy.querySelector("p:not(.eyebrow,.feature-subtitle,.project-role)")?.textContent ??
    project.querySelector("figcaption").textContent;
  const card = element("article", "", "card mobile-project-card");
  const preview = anchor("", `#${project.id}`, "mobile-project-image");
  preview.setAttribute("aria-label", `Open ${title} case study`);
  preview.append(photo);
  const content = element("div", "", "mobile-project-copy");
  const detail = element("details");
  detail.append(element("summary", "Technical summary"), element("p", summary, "detail-body"));
  content.append(element("h3", title), detail, anchor("Open case study", `#${project.id}`, "button"));
  card.append(preview, content);
  slides.append(card);
  return card;
});
const dots = element("div", "", "project-dots");
dots.setAttribute("aria-label", "Project pagination");
const pagination = projectCards.map((card, index) => {
  const dot = button("", () => {
    card.scrollIntoView({ block: "nearest", inline: "start", behavior: reduced.matches ? "instant" : "smooth" });
  });
  dot.setAttribute("aria-label", `Project ${index + 1}: ${card.querySelector("h3").textContent}`);
  dots.append(dot);
  return dot;
});
const activeProject = element("p", "", "mobile-project-count");
carousel.append(slides, dots, activeProject);
projectGrid.after(carousel);
let slideFrame = 0;
function markSlide() {
  slideFrame = 0;
  const shown = projectCards.filter(card => !card.hidden);
  if (!shown.length || !mobile.matches) return;
  const from = slides.getBoundingClientRect().left;
  const closest = shown.reduce((best, card) => Math.abs(card.getBoundingClientRect().left - from) <
    Math.abs(best.getBoundingClientRect().left - from) ? card : best);
  pagination.forEach((dot, index) => {
    dot.hidden = projectCards[index].hidden;
    if (closest === projectCards[index]) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });
  activeProject.textContent = `${shown.indexOf(closest) + 1} / ${shown.length}`;
}
slides.addEventListener("scroll", () => {
  if (!slideFrame) slideFrame = requestAnimationFrame(markSlide);
}, { passive: true });
document.querySelector('[data-filters="projects"]').addEventListener("click", event => {
  if (!event.target.closest("[data-filter]")) return;
  projects.forEach((project, index) => { projectCards[index].hidden = project.hidden; });
  slides.scrollLeft = 0;
  markSlide();
});

let activeArticle;
let articleSlot;
let previousTrigger;
function restoreProject() {
  if (!activeArticle) return;
  articleSlot.replaceWith(activeArticle);
  activeArticle = null;
  articleSlot = null;
  if (reader.open) reader.close();
  previousTrigger?.focus({ preventScroll: true });
}

function openProject(project) {
  if (activeArticle === project) return;
  if (activeArticle) restoreProject();
  if (project.hidden) document.querySelector('[data-filters="projects"] [data-filter="all"]').click();
  articleSlot = document.createComment("Project article position");
  project.before(articleSlot);
  activeArticle = project;
  reader.querySelector("h2").textContent = project.querySelector("h3").textContent;
  readerBody.append(project);
  showDialog(reader);
  reader.scrollTop = 0;
}

function syncProjectRoute() {
  const project = projects.find(article => `#${article.id}` === location.hash);
  if (mobile.matches && project) openProject(project);
  else restoreProject();
}

function exitProject() {
  if (history.state?.portfolioProject) history.back();
  else {
    history.replaceState(history.state, "", "#project");
    restoreProject();
    document.querySelector("#project").scrollIntoView({ behavior: "instant" });
  }
}
reader.querySelector("[data-project-back]").addEventListener("click", exitProject);
reader.addEventListener("cancel", event => {
  event.preventDefault();
  exitProject();
});
window.addEventListener("popstate", syncProjectRoute);
window.addEventListener("hashchange", syncProjectRoute);
document.addEventListener("click", event => {
  const link = event.target.closest("a[href^='#']");
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const origin = link.closest("dialog");
  const project = projects.find(article => link.hash === `#${article.id}`);
  if (origin === more || origin === search) origin.close();
  if (mobile.matches && project) {
    event.preventDefault();
    previousTrigger = origin ? null : link;
    if (location.hash !== link.hash) history.pushState({ portfolioProject: true }, "", link.hash);
    openProject(project);
  } else if (origin === more || origin === search || link.closest(".mobile-nav")) {
    focusSection(document.getElementById(link.hash.slice(1)));
  }
});
searchResults.addEventListener("click", event => {
  const link = event.target.closest("a");
  if (link?.dataset.searchFact) document.dispatchEvent(new CustomEvent("portfolio-select-fact", { detail: link.dataset.searchFact }));
  if (link && !link.hash) search.close();
});

const mobileNavLinks = nodes("a", mobileNav);
const mobileSections = mobileNavLinks.map(link => document.getElementById(link.hash.slice(1)));
const moreButton = mobileNav.querySelector("button");
let navFrame = 0;
function markNavigation() {
  navFrame = 0;
  if (!mobile.matches) return;
  const sections = nodes(":scope > section", main).filter(section => section.getClientRects().length);
  const active = sections.findLast(section => section.getBoundingClientRect().top <= Math.min(190, innerHeight * .32));
  const index = mobileSections.indexOf(active);
  mobileNavLinks.forEach((link, i) => {
    if (i === index || (!active && i === 0)) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  moreButton.classList.toggle("is-active", Boolean(active) && index === -1);
}
window.addEventListener("scroll", () => {
  if (mobile.matches && !navFrame) navFrame = requestAnimationFrame(markNavigation);
}, { passive: true });

const experienceCards = nodes("#experience .timeline-card");
experienceCards.forEach((card, index) => {
  const name = card.querySelector("h3").textContent;
  const mark = element("span", index === 0 ? "MFS" : "A", "company-mark");
  mark.title = name;
  mark.setAttribute("aria-hidden", "true");
  card.querySelector(".timeline-heading").prepend(mark);
  if (!index) {
    const summary = card.querySelector("summary");
    const original = summary.textContent;
    const label = () => { summary.textContent = mobile.matches ? "Expand experience" : original; };
    mobile.addEventListener("change", label);
    label();
  } else {
    const details = nodes(":scope > details", card);
    const expanded = element("details", "", "mobile-experience-detail");
    expanded.append(element("summary", "Expand experience"));
    card.querySelector(".project-links").before(expanded);
    function placeDetails() {
      if (mobile.matches) expanded.append(...details);
      else expanded.before(...details);
    }
    mobile.addEventListener("change", placeDetails);
    placeDetails();
  }
});

const skillProfiles = [
  ["All skills", ""],
  [".NET & C#", "backend", /C#|ASP\.NET|EF Core|LINQ|Dapper|REST APIs/],
  ["Angular & Blazor", "frontend", /Angular|Blazor|RxJS|TypeScript|JavaScript|HTML|CSS/],
  ["React & Python", "frontend backend", /React|TypeScript|JavaScript|Material UI|HTML|CSS|Python|FastAPI|Pydantic|REST APIs/],
  ["AWS", "cloud tools", /AWS|Amazon/],
  ["Azure", "cloud ai", /Azure|Entra/],
  ["Databases", "database"], ["Data engineering", "data analytics"], ["AI", "ai"], ["Testing & DevOps", "tools"],
];
const skillChips = element("div", "", "mobile-tech-filters");
skillChips.setAttribute("aria-label", "Filter mobile technologies");
const skills = nodes("#skills-grid .skill-card");
const skillsGrid = document.querySelector("#skills-grid");
const skillFilters = document.querySelector('[data-filters="skills"]');
const related = { frontend: "staysphere", backend: "staysphere", database: "gmt", cloud: "gmt",
  ai: "gmt", data: "esg", analytics: "h1b", tools: "staysphere" };
for (const card of skills) {
  const category = card.dataset.categories;
  const tagList = card.querySelector(".tags");
  const action = button("Technologies and project", () => {
    const open = action.getAttribute("aria-expanded") !== "true";
    action.setAttribute("aria-expanded", open);
    card.classList.toggle("skill-open", open);
  }, "button mobile-skill-toggle");
  action.setAttribute("aria-expanded", "false");
  tagList.before(action);
  const project = projects.find(item => item.id === related[category]);
  card.append(anchor(project.querySelector("h3").textContent, `#${project.id}`, "text-link mobile-skill-project"));
}
const skillButtons = skillProfiles.map(([title, categories, technologies], index) => {
  const control = button(title, () => {
    skillButtons.forEach(choice => choice.setAttribute("aria-pressed", choice === control));
    skills.forEach(card => { card.hidden = !!categories && !categories.split(" ").includes(card.dataset.categories); });
    nodes(".tags li", skillsGrid).forEach(tag => { tag.hidden = !!technologies && !technologies.test(tag.textContent); });
    skillsGrid.scrollLeft = 0;
    document.querySelector("#skills-status").textContent =
      `${skills.filter(card => !card.hidden).length} technology categories shown.`;
  }, "button");
  control.setAttribute("aria-pressed", index === 0);
  skillChips.append(control);
  return control;
});
skillFilters.after(skillChips);

let recruiterScroll = 0;
let recruiterTrigger;
function toggleRecruiter(event) {
  const enabled = !html.classList.contains("recruiter-view");
  if (more.open) more.close();
  if (enabled) {
    recruiterScroll = scrollY;
    recruiterTrigger = event.currentTarget.closest("dialog") ? moreButton : event.currentTarget;
  }
  html.classList.toggle("recruiter-view", enabled);
  recruiterBar.hidden = !enabled;
  document.dispatchEvent(new Event("portfolio-motion-change"));
  if (enabled) {
    window.scrollTo({ top: 0, behavior: "instant" });
    recruiterBar.querySelector("button").focus({ preventScroll: true });
  } else {
    window.scrollTo({ top: recruiterScroll, behavior: "instant" });
    recruiterTrigger?.focus({ preventScroll: true });
  }
  markNavigation();
}
nodes("[data-recruiter-toggle]").forEach(action => {
  action.hidden = false;
  action.addEventListener("click", toggleRecruiter);
});

const terminal = document.querySelector("#developer-terminal");
const terminalForm = terminal.querySelector("form");
const terminalOutput = terminal.querySelector("[data-terminal-output]");
const terminalChips = terminal.querySelector(".terminal-chips");
let terminalVisible = false;
const syncTerminalMotion = () => terminal.classList.toggle("terminal-visible", terminalVisible && !document.hidden);
new IntersectionObserver(([entry]) => {
  terminalVisible = entry.isIntersecting;
  syncTerminalMotion();
}).observe(terminal);
document.addEventListener("visibilitychange", syncTerminalMotion);
const terminalTopics = {
  about: ["Professional summary", "#about"],
  experience: ["View both employment periods and responsibilities.", "#experience"],
  skills: ["Explore application, cloud, data and analytics skills.", "#tech-stack"],
  projects: ["Browse six selected projects.", "#project"],
  mfs: ["MFS Investment Management · Full Stack Application Developer", "#experience"],
  airbnb: ["Airbnb · Full Stack .NET Developer", "#experience"],
  gmt: ["GMT-Manager · Investment compliance application", "#gmt"],
  esg: ["ESG and CRD integration · Compliance data workflows", "#esg"],
  staysphere: ["StaySphere · Independent hospitality demo", "#staysphere"],
  h1b: ["H-1B Intelligence · Synthetic workforce analytics", "#h1b"],
  education: ["Education and credentials", "#education"],
  resume: ["View the current one-page resume.", resume],
  github: ["GitHub profile", github],
  linkedin: ["LinkedIn profile", linkedin],
  contact: ["View email and contact information.", "#footer"],
};
const commands = ["help", ...Object.keys(terminalTopics), "date", "fact", "clear"];
function runCommand(input) {
  const command = input.trim().toLowerCase();
  if (!command) return;
  terminalOutput.replaceChildren();
  if (command === "clear") return;
  terminalOutput.append(element("strong", `> ${command}`));
  const topic = Object.hasOwn(terminalTopics, command) ? terminalTopics[command] : null;
  if (topic) terminalOutput.append(anchor(...topic, "text-link"));
  else if (command === "date") terminalOutput.append(element("p", formatBostonDate()));
  else if (command === "fact") {
    const fact = document.querySelector("[data-fact-title]").textContent;
    terminalOutput.append(anchor(fact, "#engineering-facts", "text-link"));
  } else if (command === "help") terminalOutput.append(element("p", commands.join(" · ")));
  else terminalOutput.append(element("p", "Unknown command. Try help or tap a command below."));
}
for (const command of commands) terminalChips.append(button(command, () => runCommand(command), "button"));
terminalForm.hidden = false;
terminalForm.addEventListener("submit", event => {
  event.preventDefault();
  runCommand(terminalForm.elements.command.value);
  terminalForm.reset();
});

const share = document.querySelector("[data-share-portfolio]");
share.hidden = false;
share.addEventListener("click", async () => {
  const status = document.querySelector("[data-share-status]");
  const url = document.querySelector('link[rel="canonical"]').href;
  try {
    if (navigator.share) {
      try {
        await navigator.share({ title: "Bhuvan Sai Reddy · Portfolio", url });
        return;
      } catch (error) { if (error.name === "AbortError") return; }
    }
    await navigator.clipboard.writeText(url);
    status.textContent = "Portfolio link copied.";
  } catch {
    status.replaceChildren(element("span", "Copy this link: "), anchor(url, url, "text-link"));
  }
});

const touchGlow = element("div", "", "touch-glow");
touchGlow.setAttribute("aria-hidden", "true");
document.body.append(touchGlow);
let touchPointer;
let pendingGlow = 0;
function setGlowPosition(x, y) {
  touchGlow.style.setProperty("--touch-x", `${x}px`);
  touchGlow.style.setProperty("--touch-y", `${y}px`);
}
function glowEnabled(event) {
  return mobile.matches && event.pointerType === "touch" && !reduced.matches &&
    !html.matches(".recruiter-view,.motion-paused") && !document.hidden && !document.querySelector("dialog[open]");
}
document.addEventListener("pointerdown", event => {
  if (!event.isPrimary || !glowEnabled(event)) return;
  touchPointer = event.pointerId;
  setGlowPosition(event.clientX, event.clientY);
  touchGlow.setAttribute("data-following", "");
}, { passive: true });
document.addEventListener("pointermove", event => {
  if (event.pointerId !== touchPointer || pendingGlow) return;
  pendingGlow = requestAnimationFrame(() => {
    pendingGlow = 0;
    setGlowPosition(event.clientX, event.clientY);
  });
}, { passive: true });
function stopGlow(event) {
  if (event.pointerId !== touchPointer) return;
  touchPointer = undefined;
  cancelAnimationFrame(pendingGlow);
  pendingGlow = 0;
  touchGlow.removeAttribute("data-following");
}
document.addEventListener("pointercancel", stopGlow, { passive: true });
document.addEventListener("pointerup", event => {
  stopGlow(event);
  if (!event.isPrimary || !glowEnabled(event)) return;
  const ripple = element("span", "", "touch-ripple");
  ripple.style.left = `${event.clientX}px`;
  ripple.style.top = `${event.clientY}px`;
  touchGlow.replaceChildren(ripple);
  ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
}, { passive: true });

function applyMobile() {
  mobileNav.hidden = !mobile.matches;
  if (!mobile.matches && more.open) more.close();
  document.querySelector(".mobile-home").hidden = !mobile.matches;
  html.classList.toggle("portfolio-mobile", mobile.matches);
  if (mobile.matches) skillButtons[0].click();
  else {
    skillButtons[0].click();
    skillFilters.querySelector('[data-filter="all"]').click();
  }
  syncProjectRoute();
  markNavigation();
  markSlide();
}
mobile.addEventListener("change", applyMobile);
applyMobile();
