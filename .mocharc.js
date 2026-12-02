process.env.TS_NODE_PROJECT = './test/it/tsconfig.json';

let config = {
  require: [
    'ts-node/register',
    'tsconfig-paths/register'
  ],
  extension: [
    'ts', 'js'
  ],
  timeout: 0,
  // Node >= 22.18 strips TS types natively and rejects `import x = require()`; let ts-node compile instead
  'node-option': ['no-experimental-strip-types'],
};

if (process.env.TEST_TYPE === 'it') {
  config = {
    ...config,
    reporter: 'mocha-multi-reporters',
    reporterOptions: 'configFile=.mocha-multi-it.json',
    retries: 2,
  };
} else if (process.env.TEST_TYPE === 'unit') {
  config = {
    ...config,
    reporter: 'mocha-multi-reporters',
    reporterOptions: 'configFile=.mocha-multi-unit.json',
  };
}

module.exports = config;
