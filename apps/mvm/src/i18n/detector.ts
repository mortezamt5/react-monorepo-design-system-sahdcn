const LANGUAGE_KEY = "liftcom.language";

export const languageDetector = {
  get(): string | undefined {
    return localStorage.getItem(LANGUAGE_KEY) ?? undefined;
  },

  set(language: string): void {
    localStorage.setItem(LANGUAGE_KEY, language);
  },
};