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
      'html:reports/cucumber-report-accessibility.html',
      'json:reports/cucumber-report-accessibility.json',
      'summary'
    ],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    parallel: 2,
    publishQuiet: true,
    tags: '@Accessibility'
  }
};
