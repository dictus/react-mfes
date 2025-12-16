module.exports = {
  testEnvironment: "jsdom",
  moduleNameMapper: {
    "^mfe_app/(.*)$": "<rootDir>/src/__mocks__/mfeAppMock.js"
  },
  setupFilesAfterEnv: ["<rootDir>/setupTests.js"]
};
