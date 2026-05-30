import en from "../locales/en.js";
import sv from "../locales/sv.js";

export const locales = {
  en,
  sv,
};

export const defaultLocale = "sv";

export function getLocale(localeCode) {
  return locales[localeCode] ? localeCode : defaultLocale;
}

export function translate(dictionary, path) {
  return path.split(".").reduce((value, key) => value?.[key], dictionary) ?? "";
}

export function applyTranslations(root, dictionary) {
  root.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = translate(dictionary, element.dataset.i18n);
  });

  root.querySelectorAll("[data-i18n-attr]").forEach((element) => {
    element.dataset.i18nAttr.split(",").forEach((mapping) => {
      const [attribute, path] = mapping.split(":");
      element.setAttribute(attribute.trim(), translate(dictionary, path.trim()));
    });
  });
}
