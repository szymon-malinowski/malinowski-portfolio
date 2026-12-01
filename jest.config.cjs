module.exports = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/tests/setup.ts"],
  transform: { "^.+\\.[jt]sx?$": "babel-jest" },
  moduleNameMapper: {
    "\\.(css)$": "<rootDir>/tests/styleMock.js",
    "\\.(jpg|jpeg|png|svg)$": "<rootDir>/tests/fileMock.js",
  },
  testPathIgnorePatterns: ["<rootDir>/.output/", "<rootDir>/node_modules/"],
};
