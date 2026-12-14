/* global module */
/** @type {import('jest').Config} */
module.exports = {
  preset: "ts-jest",
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  testMatch: [
    "**/tests/**/*.test.(ts|tsx|js|jsx)",
    "**/lib/**/*.test.(ts|tsx|js|jsx)",
    "!**/tests/e2e/**",
  ],
  testPathIgnorePatterns: [
    "/node_modules/",
    // Anchored to <rootDir> (the checkout jest.config.js actually lives in) so this
    // only excludes *nested* worktrees under the main checkout — e.g. .worktrees/foo —
    // and never matches when jest is invoked from inside one of those worktrees
    // themselves (a bare "/.worktrees/" substring match would exclude everything
    // there too, since a worktree's own absolute path always contains that segment).
    "<rootDir>/.worktrees/",
    // Verity keeps a gitignored copy of the working tree here; never run it as tests.
    "<rootDir>/.verity/"
  ],
  // The unified/remark/rehype family is ESM-only; transform it to CJS for Jest.
  transformIgnorePatterns: [
    "/node_modules/(?!(?:unified|bail|trough|vfile|vfile-message|is-plain-obj|devlop|zwitch|ccount|escape-string-regexp|markdown-table|longest-streak|html-void-elements|trim-lines|property-information|space-separated-tokens|comma-separated-tokens|stringify-entities|character-entities-html4|character-entities-legacy|character-entities|character-reference-invalid|decode-named-character-reference|is-alphabetical|is-alphanumerical|is-decimal|is-hexadecimal|parse-entities|micromark[^/]*|mdast-util-[^/]*|hast-util-[^/]*|unist-util-[^/]*|remark-[^/]*|rehype-[^/]*)/)",
  ],
  testTimeout: 120000,
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
  },
  collectCoverageFrom: [
    "app/**/*.{ts,tsx,js,jsx}",
    "lib/**/*.{ts,tsx,js,jsx}",
    "!**/*.d.ts",
    "!**/node_modules/**",
    "!**/*.test.{ts,tsx,js,jsx}",
  ],
  transform: {
    "^.+\\.m?js$": [
      "ts-jest",
      {
        tsconfig: {
          allowJs: true,
          esModuleInterop: true,
          allowSyntheticDefaultImports: true,
        },
        diagnostics: false,
      },
    ],
    "^.+\\.tsx?$": [
      "ts-jest",
      {
        tsconfig: {
          esModuleInterop: true,
          allowSyntheticDefaultImports: true,
          jsx: "react-jsx",
        },
      },
    ],
  },
};
