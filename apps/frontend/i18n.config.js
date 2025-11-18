{
  "locales": ["en", "ko"],
  "defaultLocale": "en",
  "pages": {
    "*": ["common", "navigation", "auth", "dashboard", "projects", "templates", "pricing"]
  },
  "loadLocaleFrom": (locale, namespace) =>
    import(`./public/locales/${locale}/${namespace}.json`).then((m) => m.default)
}
