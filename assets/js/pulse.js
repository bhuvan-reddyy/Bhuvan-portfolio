const boston = "America/New_York";
const dayFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: boston, weekday: "long", year: "numeric", month: "long", day: "numeric",
});
const calendarFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: boston, year: "numeric", month: "2-digit", day: "2-digit",
});
const bostonClock = new Intl.DateTimeFormat("en-US", { timeZone: boston, timeStyle: "short" });
const visitorClock = new Intl.DateTimeFormat("en-US", { timeStyle: "short" });
const dateTimeFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" });
const root = document.querySelector("#pulse");
const setAll = (selector, value) => document.querySelectorAll(selector).forEach(el => { el.textContent = value; });
const setTimes = (selector, value, datetime) => document.querySelectorAll(selector).forEach(time => {
  time.textContent = value;
  time.dateTime = datetime;
});

export function formatBostonDate(now = new Date()) {
  return `${dayFormat.format(now)}, ${bostonClock.format(now)} · Boston`;
}

function calendarDay(now) {
  const parts = Object.fromEntries(calendarFormat.formatToParts(now).map(({ type, value }) => [type, value]));
  return { date: `${parts.year}-${parts.month}-${parts.day}`, year: parts.year,
    today: `${parts.month}-${parts.day}`, ordinal: Date.UTC(parts.year, parts.month - 1, parts.day) / 86400000 };
}

const roles = [...document.querySelectorAll("#experience .timeline-card")].map(card =>
  [...card.querySelectorAll("time[datetime]")].map(time => time.dateTime));
const monthIndex = value => Number(value.slice(0, 4)) * 12 + Number(value.slice(5, 7)) - 1;
function elapsed(months) {
  if (!months) return "Less than 1 month";
  return [Math.floor(months / 12) && `${Math.floor(months / 12)} yr`, months % 12 && `${months % 12} mo`]
    .filter(Boolean).join(" ");
}

let dateKey;
let today = calendarDay(new Date());
let updateFacts = () => {};
function updateClocks() {
  const now = new Date();
  setTimes("[data-boston-time]", bostonClock.format(now), now.toISOString());
  setTimes("[data-visitor-time]", visitorClock.format(now), now.toISOString());
  today = calendarDay(now);
  if (dateKey === today.date) return;
  dateKey = today.date;
  setTimes("[data-boston-day]", dayFormat.format(now), today.date);
  setAll("[data-pulse-year]", today.year);
  const dates = new Set();
  const currentMonth = monthIndex(today.date);
  for (const [start, end] of roles) {
    for (let month = monthIndex(start); month < (end ? monthIndex(end) + 1 : currentMonth); month++) {
      dates.add(month);
    }
  }
  const currentRole = roles.find(([, end]) => !end);
  setAll("[data-career-duration]", elapsed(dates.size));
  if (currentRole) setAll("[data-mfs-duration]", elapsed(Math.max(0, currentMonth - monthIndex(currentRole[0]))));
  updateFacts();
}
setAll("[data-visitor-zone]", visitorClock.resolvedOptions().timeZone.replaceAll("_", " "));
setAll("[data-role-count]", `${roles.length} companies`);
setAll("[data-project-count]", `${document.querySelectorAll("#projects-grid > article").length} selected projects`);
updateClocks();
let clockTimer;
function scheduleClocks() {
  clearTimeout(clockTimer);
  if (document.hidden) return;
  updateClocks();
  clockTimer = setTimeout(scheduleClocks, 60000 - Date.now() % 60000 + 30);
}
document.addEventListener("visibilitychange", scheduleClocks);
scheduleClocks();

const factsPanel = root.querySelector("#engineering-facts");
const factTitle = factsPanel.querySelector("[data-fact-title]");
const category = factsPanel.querySelector("[data-fact-category]");
const controls = factsPanel.querySelector(".fact-controls");

export const factsReady = fetch(new URL("../data/engineering-facts.json", import.meta.url))
  .then(response => {
    if (!response.ok) throw Error("Facts could not be loaded");
    return response.json();
  })
  .then(({ facts, history }) => {
    if (!facts.length) throw Error("No facts");
    const categories = [...new Set(facts.map(fact => fact.category))].sort();
    category.append(...categories.map(name => new Option(name, name)));
    let selection = 0;
    let daily = true;
    let pool = facts;
    const atDay = offset => (today.ordinal + offset) % pool.length;

    function paintFact() {
      const fact = pool[selection];
      factsPanel.querySelector("[data-fact-label]").textContent =
        `${daily ? "Fact of the day" : `${selection + 1} of ${pool.length}`} · ${fact.category}`;
      factTitle.textContent = fact.headline;
      factsPanel.querySelector("[data-fact-summary]").textContent = fact.summary;
      const source = factsPanel.querySelector("[data-fact-source]");
      source.href = fact.url;
      source.textContent = fact.source;
      factsPanel.querySelector("[data-fact-verified]").textContent = `Verified ${fact.verified}`;
      source.closest("p").hidden = false;
      const content = factsPanel.querySelector(".fact-content");
      content.classList.remove("fact-enter");
      requestAnimationFrame(() => content.classList.add("fact-enter"));
    }

    updateFacts = () => {
      if (daily) selection = atDay(0);
      paintFact();
      const event = history.find(item => item.day === today.today);
      const fallback = facts[(today.ordinal + 1) % facts.length];
      const item = event ?? fallback;
      factsPanel.querySelector("[data-history-title]").textContent = event
        ? `${event.year} · ${event.headline}` : item.headline;
      factsPanel.querySelector("[data-history-summary]").textContent = item.summary;
      const link = factsPanel.querySelector("[data-history-source]");
      link.href = item.url;
      link.textContent = item.source;
    };

    category.addEventListener("change", () => {
      pool = category.value ? facts.filter(fact => fact.category === category.value) : facts;
      daily = true;
      updateFacts();
    });
    document.addEventListener("portfolio-select-fact", event => {
      const index = facts.findIndex(fact => fact.headline === event.detail);
      if (index < 0) return;
      category.value = "";
      pool = facts;
      daily = false;
      selection = index;
      paintFact();
    });
    controls.addEventListener("click", event => {
      const action = event.target.closest("[data-fact-action]")?.dataset.factAction;
      if (!action) return;
      daily = false;
      const shift = action === "previous" ? -1 : action === "next" ? 1 : 1 + Math.floor(Math.random() * (pool.length - 1));
      selection = (selection + shift + pool.length) % pool.length;
      paintFact();
    });
    controls.hidden = false;
    updateFacts();
    return facts;
  })
  .catch(() => {
    factTitle.textContent = "Engineering facts are temporarily unavailable.";
    return [];
  });

const github = root.querySelector("#github-activity");
const profile = github.querySelector("a").href;
const account = new URL(profile).pathname.split("/").filter(Boolean)[0];
const api = `https://api.github.com/users/${encodeURIComponent(account)}`;
const cacheKey = `portfolio-github-public-v1:${account}`;
const cacheLifetime = 30 * 60 * 1000;
const githubStatus = github.querySelector("[data-github-status]");
const refresh = github.querySelector("[data-github-refresh]");
const language = github.querySelector("[data-github-language]");
const repoList = github.querySelector("[data-github-repos]");
const eventsPanel = github.querySelector("[data-github-events]");
const eventList = eventsPanel.querySelector("ul");

function node(tag, text) {
  const item = document.createElement(tag);
  item.textContent = text;
  return item;
}

function repoLink(label, url) {
  const link = node("a", label);
  const address = new URL(url, profile);
  if (address.origin === "https://github.com") link.href = address.href;
  link.className = "text-link";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function renderRepositories(repos) {
  const shown = repos.filter(repo => !language.value || repo.language === language.value);
  repoList.replaceChildren(...shown.map(repo => {
    const item = node("li", "");
    item.append(repoLink(repo.name, repo.html_url));
    if (repo.description) item.append(node("p", repo.description));
    const updated = new Date(repo.updated_at);
    item.append(node("small", [repo.language, `${repo.stargazers_count} ★`,
      `Updated ${updated.toLocaleDateString()}`].filter(Boolean).join(" · ")));
    return item;
  }));
}

function renderGitHub(data, stale = false) {
  const selected = language.value;
  const languages = [...new Set(data.repos.map(repo => repo.language).filter(Boolean))].sort();
  language.replaceChildren(new Option("All languages", ""), ...languages.map(name => new Option(name, name)));
  if (languages.includes(selected)) language.value = selected;
  language.closest("label").hidden = !languages.length;
  const count = data.count == null ? "Recently updated repositories" :
    `${data.count} public ${data.count === 1 ? "repository" : "repositories"}`;
  githubStatus.textContent = `${count} · Last refreshed ${dateTimeFormat.format(data.checkedAt)}${stale ? " · Showing cached data" : ""}.`;
  renderRepositories(data.repos);

  eventsPanel.hidden = false;
  eventList.replaceChildren(...data.events.map(event => {
    const item = node("li", "");
    const title = event.type.replace(/Event$/, "").replace(/([a-z])([A-Z])/g, "$1 $2");
    item.append(node("span", `${title} · `), repoLink(event.repo.name, `https://github.com/${event.repo.name}`),
      node("small", ` · ${dateTimeFormat.format(new Date(event.created_at))}`));
    return item;
  }));
  if (!data.events.length) eventList.append(node("li", data.eventsAvailable
    ? "No recent public events were returned by GitHub." : "Recent public events are unavailable."));
}

let githubData;
let resumeAfter = 0;
try {
  const saved = JSON.parse(localStorage.getItem(cacheKey));
  if (saved && Number.isFinite(saved.checkedAt) && Array.isArray(saved.repos) && Array.isArray(saved.events)) githubData = saved;
} catch { /* Storage can be unavailable in private browsing. */ }
language.addEventListener("change", () => renderRepositories(githubData?.repos ?? []));

async function loadGitHub() {
  const now = Date.now();
  if (refresh.disabled) return;
  if (githubData && now - githubData.checkedAt < cacheLifetime) {
    renderGitHub(githubData);
    return;
  }
  if (now < resumeAfter) return;
  refresh.disabled = true;
  githubStatus.textContent = "Checking GitHub’s public API…";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  async function get(path) {
    const response = await fetch(api + path, { signal: controller.signal });
    if (!response.ok) {
      if (response.status === 403 || response.status === 429) {
        const seconds = Number(response.headers.get("Retry-After"));
        const reset = Number(response.headers.get("X-RateLimit-Reset")) * 1000;
        resumeAfter = Math.max(resumeAfter, now + 60000, seconds ? now + seconds * 1000 : reset);
      }
      throw Error(`GitHub returned ${response.status}`);
    }
    return response.json();
  }
  try {
    const [user, repos, events] = await Promise.allSettled([
      get(""), get("/repos?sort=updated&direction=desc&per_page=6"), get("/events/public?per_page=5"),
    ]);
    if (repos.status !== "fulfilled" || !Array.isArray(repos.value)) throw Error("Repositories unavailable");
    const eventsAvailable = events.status === "fulfilled" && Array.isArray(events.value);
    githubData = {
      count: user.status === "fulfilled" ? user.value.public_repos : null,
      repos: repos.value.map(({ name, html_url, description, language, stargazers_count, updated_at }) =>
        ({ name, html_url, description, language, stargazers_count, updated_at })),
      events: eventsAvailable ? events.value.filter(event => event.repo?.name).map(({ type, repo, created_at }) =>
        ({ type, repo: { name: repo.name }, created_at })) : [],
      eventsAvailable,
      checkedAt: Date.now(),
    };
    renderGitHub(githubData);
    try { localStorage.setItem(cacheKey, JSON.stringify(githubData)); } catch { /* Optional cache. */ }
  } catch {
    resumeAfter = Math.max(resumeAfter, now + 60000);
    if (githubData) renderGitHub(githubData, true);
    else githubStatus.textContent = "GitHub activity is unavailable right now. Open the profile for public repositories.";
  } finally {
    clearTimeout(timeout);
    refresh.disabled = false;
  }
}

refresh.hidden = false;
refresh.addEventListener("click", loadGitHub);
if (githubData) renderGitHub(githubData, Date.now() - githubData.checkedAt >= cacheLifetime);
const loadWhenVisible = new IntersectionObserver(entries => {
  if (!entries.some(entry => entry.isIntersecting)) return;
  loadWhenVisible.disconnect();
  loadGitHub();
}, { rootMargin: "180px" });
loadWhenVisible.observe(github);
