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
      'html:reports/cucumber-report-security.html',
      'json:reports/cucumber-report-security.json',
      'summary'
    ],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    parallel: 1, // Security validation run sequentially
    publishQuiet: true,
    tags: '@Security'
  }
};
