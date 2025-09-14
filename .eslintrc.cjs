module.exports = {
  root: true,
  env: {
    browser: true,
    es2021: true,
  },
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
  ],
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
    ecmaFeatures: {
      jsx: true,
    },
  },
  plugins: ["react", "react-hooks"],
  rules: {
    "react/prop-types": "off", // we don’t use PropTypes
    "react/react-in-jsx-scope": "off", // not needed in React 17+
  },
  settings: {
    react: {
      version: "detect",
    },
  },
};
