// Source: USCIS registration table and FY 2025 report to Congress, linked in the panel.
const seasons = [
  { year: 2021, eligible: 269424, selected: 124415 },
  { year: 2022, eligible: 301447, selected: 131924 },
  { year: 2023, eligible: 474421, selected: 127600 },
  { year: 2024, eligible: 758994, selected: 188400 },
  { year: 2025, eligible: 470342, selected: 135137 },
  { year: 2026, eligible: 343981, selected: 120141, beneficiaries: 118660 },
];
const metrics = [
  { key: "eligible", label: "Eligible registrations" },
  { key: "selected", label: "Selected registrations" },
  { key: "beneficiaries", label: "Selected people" },
];
const largestCount = Math.max(...seasons.map(season => season.eligible));
const average = seasons.reduce((total, season) => total + season.selected, 0) / seasons.length;
const countFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const percentFormat = new Intl.NumberFormat("en-US", {
  style: "percent", maximumFractionDigits: 1, signDisplay: "exceptZero",
});

const panel = document.querySelector(".h1b-cap");
const controls = panel.querySelector("[data-cap-controls]");
const fromYear = controls.querySelector('[data-cap-year="from"]');
const toYear = controls.querySelector('[data-cap-year="to"]');
const share = panel.querySelector("[data-cap-share]");
const shareStatus = panel.querySelector("[data-cap-share-status]");
const result = panel.querySelector("[data-cap-result]");
const announcement = panel.querySelector("[data-cap-announcement]");

function make(tag, className, text = "") {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

const chart = panel.querySelector("[data-cap-metrics]");
const comparisonRows = metrics.map(({ label, key }) => {
  const group = make("div", "h1b-metric");
  const heading = make("div", "h1b-metric-heading");
  const change = make("span", "h1b-change");
  heading.append(make("h5", "", label), change);
  group.append(heading);

  const bars = ["baseline", "comparison"].map(kind => {
    const row = make("div", `h1b-bar-row h1b-bar-${kind}`);
    const year = make("span", "");
    const track = make("div", "h1b-bar-track");
    const bar = make("div", "h1b-bar-fill");
    const value = make("strong", "");
    track.setAttribute("aria-hidden", "true");
    track.append(bar);
    row.append(year, track, value);
    group.append(row);
    return { year, bar, value };
  });
  chart.append(group);
  return { key, change, bars };
});

for (const select of [fromYear, toYear]) {
  select.replaceChildren(...seasons.map(({ year }) => new Option(`FY ${year}`, year)));
}

function render() {
  const baseline = seasons.find(season => season.year === Number(fromYear.value));
  const comparison = seasons.find(season => season.year === Number(toYear.value));
  for (const { key, change, bars } of comparisonRows) {
    const start = baseline[key];
    const end = comparison[key];
    change.textContent = start === undefined || end === undefined
      ? ""
      : percentFormat.format((end - start) / start);
    [baseline, comparison].forEach((season, index) => {
      const { year, bar, value } = bars[index];
      const count = season[key];
      year.textContent = `FY ${season.year}`;
      value.textContent = count === undefined ? "Unavailable" : countFormat.format(count);
      bar.style.width = `${(count ?? 0) / largestCount * 100}%`;
    });
  }
  const difference = comparison.selected - baseline.selected;
  const changeSummary = difference === 0
    ? "The number of selected registrations was the same."
    : `FY ${comparison.year} had ${countFormat.format(Math.abs(difference))} ${difference < 0 ? "fewer" : "more"} selections than FY ${baseline.year}.`;
  result.textContent = changeSummary;
  announcement.textContent = changeSummary;
  shareStatus.hidden = true;
}

function restoreYears() {
  const params = new URLSearchParams(location.search);
  for (const [select, key, fallback] of [[fromYear, "h1b-from", "2024"], [toYear, "h1b-to", "2026"]]) {
    const value = params.get(key);
    select.value = seasons.some(season => String(season.year) === value) ? value : fallback;
  }
  render();
}

function comparisonUrl() {
  const url = new URL(location.href);
  url.searchParams.set("h1b-from", fromYear.value);
  url.searchParams.set("h1b-to", toYear.value);
  return url;
}

controls.addEventListener("change", () => {
  history.replaceState(history.state, "", comparisonUrl());
  render();
});

share.addEventListener("click", async () => {
  const url = comparisonUrl();
  url.hash = "h1b";
  try {
    await navigator.clipboard.writeText(url.href);
    shareStatus.textContent = "Comparison link copied.";
  } catch {
    shareStatus.textContent = url.href;
  }
  shareStatus.hidden = false;
});

window.addEventListener("popstate", restoreYears);
const averageBlock = panel.querySelector("[data-cap-average]");
averageBlock.querySelector("strong").textContent = countFormat.format(average);
averageBlock.hidden = false;
controls.hidden = false;
share.hidden = false;
restoreYears();
