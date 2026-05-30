module.exports = {
  root: true,
  env: { browser: false, es2020: true, "react-native/react-native": true },
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react/jsx-runtime",
    "plugin:react-hooks/recommended",
    "plugin:@react-native/all",
  ],
  ignorePatterns: ["node_modules", ".eslintrc.cjs"],
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
    ecmaFeatures: { jsx: true },
  },
  settings: { react: { version: "detect" } },
  plugins: ["@react-native"],
  rules: {
    "react/no-unescaped-entities": 0,
    "react/prop-types": "off",
    "@react-native/no-inline-styles": "warn",
    "react-native/no-unused-styles": "warn",
    "react-hooks/exhaustive-deps": "warn",
  },
};
