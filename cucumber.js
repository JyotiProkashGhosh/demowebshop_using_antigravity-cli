const common = {
  // Enable TypeScript compilation on-the-fly
  requireModule: [
    'ts-node/register'
  ],
  
  // Look up hooks and step definitions in fixtures, hooks, and step-definitions
  require: [
    'src/fixtures/**/*.ts',
    'src/hooks/**/*.ts',
    'src/tests/step-definitions/**/*.ts'
  ],
  
  // Look up feature files inside src/tests/features
  paths: [
    'src/tests/features/**/*.feature'
  ],
  
  // Snippet interface to generate templates in async-await format
  formatOptions: {
    snippetInterface: 'async-await'
  },
  
  // Suppress publishing of logs to Cucumber's cloud report hosting
  publishQuiet: true
};

module.exports = {
  default: {
    ...common,
    format: [
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json',
      'message:reports/cucumber-report.ndjson',
      'summary'
    ],
    parallel: 1
  },
  smoke: {
    ...common,
    tags: '@Smoke and not @Negative and not @Boundary and not @Security and not @Accessibility',
    format: [
      'html:reports/cucumber-report-smoke.html',
      'json:reports/cucumber-report-smoke.json',
      'summary'
    ],
    parallel: 2
  },
  sanity: {
    ...common,
    tags: '@Sanity or @Smoke',
    format: [
      'html:reports/cucumber-report-sanity.html',
      'json:reports/cucumber-report-sanity.json',
      'summary'
    ],
    parallel: 2
  },
  regression: {
    ...common,
    tags: '@Regression or @Smoke',
    format: [
      'html:reports/cucumber-report-regression.html',
      'json:reports/cucumber-report-regression.json',
      'summary'
    ],
    parallel: 4
  },
  e2e: {
    ...common,
    tags: '@E2E',
    format: [
      'html:reports/cucumber-report-e2e.html',
      'json:reports/cucumber-report-e2e.json',
      'summary'
    ],
    parallel: 2
  },
  crossbrowser: {
    ...common,
    tags: '@Chrome or @Firefox or @WebKit',
    format: [
      'html:reports/cucumber-report-crossbrowser.html',
      'json:reports/cucumber-report-crossbrowser.json',
      'summary'
    ],
    parallel: 3
  },
  accessibility: {
    ...common,
    tags: '@Accessibility',
    format: [
      'html:reports/cucumber-report-accessibility.html',
      'json:reports/cucumber-report-accessibility.json',
      'summary'
    ],
    parallel: 2
  },
  security: {
    ...common,
    tags: '@Security',
    format: [
      'html:reports/cucumber-report-security.html',
      'json:reports/cucumber-report-security.json',
      'summary'
    ],
    parallel: 1
  }
};
