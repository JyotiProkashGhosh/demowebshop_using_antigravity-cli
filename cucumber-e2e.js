module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: [
      'src/fixtures/**/*.ts',
      'src/hooks/**/*.ts',
      'src/tests/step-definitions/**/*.ts'
    ],
    paths: ['src/tests/features/**/*.feature'],
    format: [
      'html:reports/cucumber-report-e2e.html',
      'json:reports/cucumber-report-e2e.json',
      'summary'
    ],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    parallel: 2,
    publishQuiet: true,
    tags: '@E2E'
  }
};
