import { calculateBatteryHealth, defaultBatteryValues } from "./batteryPhysics.js";
import { applyTranslations, getLocale, locales, translate } from "./i18n.js";

const historyKey = "fredrik-battery-tests";
const localeKey = "fredrik-battery-locale";
const numberFields = [
  "ageYears",
  "ratedCca",
  "temperature",
  "restVoltage",
  "measuredCca",
  "loadCurrent",
  "loadVoltage",
  "loadSeconds",
  "recoveryVoltage",
];

const elements = {
  form: document.querySelector("#batteryForm"),
  languageSelect: document.querySelector("#languageSelect"),
  resetButton: document.querySelector("#resetButton"),
  saveButton: document.querySelector("#saveButton"),
  clearHistoryButton: document.querySelector("#clearHistoryButton"),
  scoreCard: document.querySelector("#scoreCard"),
  scoreRing: document.querySelector("#scoreRing"),
  scoreValue: document.querySelector("#scoreValue"),
  healthScore: document.querySelector("#healthScore"),
  ccaRatio: document.querySelector("#ccaRatio"),
  decisionText: document.querySelector("#decisionText"),
  resultHeading: document.querySelector("#resultHeading"),
  resultSummary: document.querySelector("#resultSummary"),
  breakdownList: document.querySelector("#breakdownList"),
  recommendationsList: document.querySelector("#recommendations"),
  historyList: document.querySelector("#historyList"),
  methodSteps: document.querySelector("#methodSteps"),
};

let currentLocale = getLocale(localStorage.getItem(localeKey) || navigator.language.slice(0, 2));
let dictionary = locales[currentLocale];
let latestResult = null;

function createId() {
  return globalThis.crypto?.randomUUID
    ? globalThis.crypto.randomUUID()
    : `${Date.now()}-${Math.random()}`;
}

function formatPercent(value) {
  return `${Math.round(value)}%`;
}

function formatPartValue(part) {
  if (part.key === "rest") {
    return `${part.values.voltage.toFixed(2)} V`;
  }

  if (part.key === "cca") {
    return formatPercent(part.values.percent);
  }

  if (part.key === "load") {
    return `${part.values.voltage.toFixed(2)} V / ${part.values.current} A`;
  }

  if (part.key === "recovery") {
    return `${part.values.voltage.toFixed(2)} V`;
  }

  return `${part.values.years.toFixed(1)} ${dictionary.units.years}`;
}

function readNumber(id) {
  return Number.parseFloat(document.querySelector(`#${id}`).value) || 0;
}

function setDefaultValues() {
  Object.entries(defaultBatteryValues).forEach(([key, value]) => {
    const field = document.querySelector(`#${key}`);

    if (!field) {
      return;
    }

    if (field.type === "checkbox") {
      field.checked = value;
      return;
    }

    field.value = value;
  });
}

function collectValues() {
  const values = numberFields.reduce((accumulator, field) => {
    accumulator[field] = readNumber(field);
    return accumulator;
  }, {});

  values.batteryId = document.querySelector("#batteryId").value.trim();
  values.systemVoltage = document.querySelector("#systemVoltage").value;
  values.batteryType = document.querySelector("#batteryType").value;
  values.visualDamage = document.querySelector("#visualDamage").checked;
  values.needsCharge = document.querySelector("#needsCharge").checked;

  return values;
}

function renderStaticTranslations() {
  dictionary = locales[currentLocale];
  document.documentElement.lang = dictionary.app.htmlLang;
  document.title = dictionary.app.title;
  elements.languageSelect.value = currentLocale;
  applyTranslations(document, dictionary);

  elements.methodSteps.innerHTML = "";
  dictionary.sidebar.methodSteps.forEach((step) => {
    const item = document.createElement("li");
    item.textContent = step;
    elements.methodSteps.append(item);
  });
}

function renderBreakdown(parts) {
  elements.breakdownList.innerHTML = "";

  Object.values(parts).forEach((part) => {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const detail = document.createElement("dd");
    term.textContent = `${translate(dictionary, `parts.${part.key}`)}: ${formatPartValue(part)}`;
    detail.textContent = `${Math.round(Math.min(Math.max(part.score, 0), 100))} ${
      dictionary.units.points
    }`;
    row.append(term, detail);
    elements.breakdownList.append(row);
  });
}

function renderRecommendations(recommendationKeys) {
  elements.recommendationsList.innerHTML = "";

  recommendationKeys.forEach((key) => {
    const listItem = document.createElement("li");
    listItem.textContent = translate(dictionary, `recommendations.${key}`);
    elements.recommendationsList.append(listItem);
  });
}

function renderResult(result) {
  latestResult = result;
  const decision = translate(dictionary, `decisions.${result.decision.key}`);

  elements.scoreCard.classList.remove("score-good", "score-watch", "score-bad");
  elements.scoreCard.classList.add(`score-${result.decision.level}`);
  elements.scoreRing.style.setProperty("--score-angle", `${Math.round(result.score * 3.6)}deg`);
  elements.scoreValue.textContent = result.score;
  elements.healthScore.textContent = `${result.score}/100`;
  elements.ccaRatio.textContent = formatPercent(result.ccaPercent);
  elements.decisionText.textContent = decision.title;
  elements.resultHeading.textContent = decision.title;
  elements.resultSummary.textContent = decision.summary;

  renderBreakdown(result.parts);
  renderRecommendations(result.recommendationKeys);
}

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(historyKey)) || [];
  } catch {
    return [];
  }
}

function saveHistory(history) {
  localStorage.setItem(historyKey, JSON.stringify(history.slice(0, 20)));
}

function renderHistory() {
  const history = loadHistory();
  elements.historyList.innerHTML = "";

  if (history.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = dictionary.history.empty;
    elements.historyList.append(empty);
    return;
  }

  history.forEach((entry) => {
    const item = document.createElement("article");
    item.className = "history-item";

    const title = document.createElement("div");
    const name = document.createElement("strong");
    const meta = document.createElement("span");
    name.textContent = entry.values.batteryId || dictionary.history.unnamed;
    meta.textContent = new Intl.DateTimeFormat(currentLocale === "sv" ? "sv-SE" : "en-GB", {
      dateStyle: "short",
      timeStyle: "short",
    }).format(new Date(entry.testedAt));
    title.append(name, document.createElement("br"), meta);

    const score = document.createElement("strong");
    score.textContent = `${entry.score}/100`;

    const pill = document.createElement("span");
    pill.className = `status-pill status-${entry.decision.level}`;
    pill.textContent =
      translate(dictionary, `decisions.${entry.decision.key}.title`) ||
      entry.decision.title ||
      dictionary.metrics.untested;

    item.append(title, score, pill);
    elements.historyList.append(item);
  });
}

function calculateFromForm() {
  const result = calculateBatteryHealth(collectValues());
  renderResult(result);
  return result;
}

function switchLocale(locale) {
  currentLocale = getLocale(locale);
  localStorage.setItem(localeKey, currentLocale);
  renderStaticTranslations();

  if (latestResult) {
    renderResult(latestResult);
  } else {
    calculateFromForm();
  }

  renderHistory();
}

elements.form.addEventListener("submit", (event) => {
  event.preventDefault();
  calculateFromForm();
});

elements.saveButton.addEventListener("click", () => {
  const result = {
    ...calculateFromForm(),
    id: createId(),
    testedAt: new Date().toISOString(),
  };
  const history = loadHistory();
  saveHistory([result, ...history]);
  renderHistory();
});

elements.resetButton.addEventListener("click", () => {
  setDefaultValues();
  latestResult = null;
  calculateFromForm();
});

elements.clearHistoryButton.addEventListener("click", () => {
  saveHistory([]);
  renderHistory();
});

elements.languageSelect.addEventListener("change", () => {
  switchLocale(elements.languageSelect.value);
});

numberFields.forEach((field) => {
  document.querySelector(`#${field}`).addEventListener("input", calculateFromForm);
});

["batteryType", "systemVoltage", "visualDamage", "needsCharge"].forEach((field) => {
  document.querySelector(`#${field}`).addEventListener("change", calculateFromForm);
});

setDefaultValues();
renderStaticTranslations();
calculateFromForm();
renderHistory();
