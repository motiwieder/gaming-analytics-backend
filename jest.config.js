module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.(test|spec).ts'],
  moduleFileExtensions: ['ts', 'js', 'json'],
  clearMocks: true,
  collectCoverageFrom: [
    'src/controllers/**/*.ts',
    'src/services/**/*.ts'
  ],
  coverageDirectory: 'coverage',
  moduleNameMapper: {
    '^(.*)\\.js$': '$1',
    '^sqlite3$': '<rootDir>/__mocks__/sqlite3.ts'
  }
};

