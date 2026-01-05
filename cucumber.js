module.exports = {
  default: {
    require: [
      'tests/stepdefinitions/*.steps.ts',
      'tests/support/**/*.ts'
    ],
    requireModule: ['ts-node/register'],
    paths: ['tests/features/*.feature'],
    format: ['progress'],
    publishQuiet: true,
    timeout: 60 * 1000 
  }
};