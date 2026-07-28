import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import { languageDetector } from "./detector";
import { defaultNS, resources } from "./resources";

i18n
  .use(initReactI18next)
  .init({
    resources,

    lng: languageDetector.get() ?? "en",

    fallbackLng: "en",

    defaultNS,

    interpolation: {
      escapeValue: false,
    },
  });

i18n.on("languageChanged", (language) => {
  languageDetector.set(language);
});

export default i18n;