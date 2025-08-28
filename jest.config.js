export default {
  testEnvironment: 'jsdom', // Usa o ambiente jsdom
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'], // Arquivo de setup
  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': 'babel-jest', // Transforma arquivos JS/JSX/TS/TSX
  },
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy', // Ignora arquivos de estilo
  },
};