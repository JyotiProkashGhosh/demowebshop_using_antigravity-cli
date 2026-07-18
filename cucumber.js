module.exports = {
  default: {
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
    
    // Output formatters: HTML, JSON, and summary console logger
    format: [
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json',
      'message:reports/cucumber-report.ndjson',
      'summary'
    ],
    
    // Snippet interface to generate templates in async-await format
    formatOptions: {
      snippetInterface: 'async-await'
    },
    
    // Parallel executions (defaults to 1, can be adjusted dynamically)
    parallel: 1,
    
    // Suppress publishing of logs to Cucumber's cloud report hosting
    publishQuiet: true
  }
};
