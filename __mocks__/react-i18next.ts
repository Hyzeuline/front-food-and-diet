module.exports = {
  useTranslation: () => ({
    t: (key: string, params?: { username?: string }) => {
      if (params?.username) return `${key} ${params.username}`;
      return key;
    },
    i18n: { language: "fr" },
  }),
};
