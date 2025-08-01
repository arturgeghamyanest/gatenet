const { readGitignoreFiles } = require("eslint-gitignore");

module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  extends: ["eslint:recommended", "plugin:vue/essential"],
  parserOptions: {
    ecmaVersion: 12,
    sourceType: "module",
  },
  plugins: ["vue"],
  ignorePatterns: readGitignoreFiles({ cwd: __dirname }),
  rules: {
    "linebreak-style": ["error", "unix"],
  },
};
