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
      'html:reports/cucumber-report-crossbrowser.html',
      'json:reports/cucumber-report-crossbrowser.json',
      'summary'
    ],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    parallel: 3,
    publishQuiet: true,
    tags: '@Chrome or @Firefox or @WebKit'
  }
};
