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
      'html:reports/cucumber-report-regression.html',
      'json:reports/cucumber-report-regression.json',
      'summary'
    ],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    parallel: 4,
    publishQuiet: true,
    tags: '@Regression or @Smoke'
  }
};
