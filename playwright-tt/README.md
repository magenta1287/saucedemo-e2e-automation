# Playwright Test Automation Framework

A comprehensive end-to-end test automation framework built with Playwright for testing the TiqToq website (https://www.tiqtoq.co.uk). This framework demonstrates best practices in test automation with a focus on stability, scalability, maintainability, and readability.

## 🏗️ Architecture Overview

### Why Playwright?
- **Unified API**: Single framework for web UI, API, and visual testing
- **Auto-waiting**: Eliminates flaky tests from timing issues
- **Modern Web Support**: Native handling of SPAs, shadow DOM, and dynamic content
- **Developer Experience**: Excellent TypeScript support, debugging tools, and rich reporting
- **Performance**: Faster execution than Selenium with better reliability

### Framework Structure
```
├── tests/
│   ├── functional/          # Business logic tests
│   │   ├── tiqtoqHome.spec.ts      # Homepage functionality
│   │   ├── headerNavigation.spec.ts # Navigation tests
│   │   ├── getInTouch.spec.ts      # Contact form tests
│   │   └── apiDemo.spec.ts         # API endpoint tests
│   ├── non-functional/     # Quality assurance tests
│   │   ├── accessibility.spec.ts   # WCAG compliance
│   │   ├── security.spec.ts        # Security headers
│   │   ├── performance.spec.ts     # Load time metrics
│   │   └── visual.spec.ts          # Visual regression
│   ├── pages/              # Page Object Model
│   │   ├── HomePage.ts
│   │   ├── AboutUsPage.ts
│   │   └── GetInTouchPage.ts
│   └── data/               # Test data
│       └── contactFormData.csv
├── baseTest.ts             # Custom test fixtures
├── playwright.config.ts    # Test configuration
└── azure-pipelines.yml     # CI/CD pipeline
```

## 🧪 Test Coverage

### Functional Tests
- **Homepage**: Hero section display, navigation links
- **Header Navigation**: About Us page navigation and verification
- **Contact Form**: Valid submissions and error handling
- **API Tests**: CRUD operations on JSONPlaceholder API

### Non-Functional Tests
- **Accessibility**: Automated WCAG compliance checking
- **Security**: HTTPS verification and security headers validation
- **Performance**: Page load time measurement (< 3 seconds)
- **Visual**: Screenshot comparison for UI regression detection

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation
```bash
npm install
npx playwright install
```

### Running Tests

#### All Tests
```bash
npx playwright test
```

#### Functional Tests Only
```bash
npx playwright test tests/tiqtoqHome.spec.ts tests/headerNavigation.spec.ts tests/getInTouch.spec.ts tests/apiDemo.spec.ts
```

#### Non-Functional Tests Only
```bash
npx playwright test tests/non-functional/
```

#### Specific Test Types
```bash
# Accessibility tests
npx playwright test --grep "accessibility"

# Visual tests
npx playwright test tests/non-functional/visual.spec.ts
```

#### Update Visual Baselines
```bash
npx playwright test tests/non-functional/visual.spec.ts --update-snapshots
```

### View Reports
```bash
npx playwright show-report
```

## 🔧 Key Decision Points

### 1. Page Object Model Implementation
**Decision**: Used POM with TypeScript interfaces for type safety and reusability.
**Rationale**: Separates test logic from UI interactions, making maintenance easier when UI changes.
**Benefit**: Tests focus on "what" to test, page objects handle "how".

### 2. Test Organization Strategy
**Decision**: Separated functional and non-functional tests into distinct directories.
**Rationale**: Allows selective test execution and clearer test categorization.
**Benefit**: Easier to run smoke tests vs. full regression suites.

### 3. Custom Test Fixtures
**Decision**: Extended Playwright's test with custom fixtures for page objects.
**Rationale**: Dependency injection pattern provides clean test signatures.
**Benefit**: Tests remain readable while page objects are automatically managed.

### 4. Detailed Test Steps
**Decision**: Used `test.step()` for granular test reporting.
**Rationale**: HTML reports show collapsible steps for better debugging.
**Benefit**: Failed tests are easier to diagnose at the step level.

### 5. Visual Test Configuration
**Decision**: Configured with `threshold: 0.5`, `maxDiffPixels: 1000`, animations/caret disabled.
**Rationale**: Balances catching real regressions with avoiding false positives from dynamic content.
**Benefit**: Stable visual tests that tolerate minor rendering variations.

### 6. Accessibility Testing Integration
**Decision**: Integrated Axe-core with Playwright for automated WCAG compliance.
**Rationale**: Catches accessibility issues early in development.
**Benefit**: Ensures inclusive design and compliance with web standards.

### 7. CI/CD Pipeline
**Decision**: Configured Azure Pipelines with matrix testing across environments.
**Rationale**: Automated testing on code changes ensures quality gates.
**Benefit**: Fast feedback and deployment confidence.

### 8. Scalability Considerations
**Decision**: Parallel execution with configurable workers, environment variables for flexibility.
**Rationale**: Framework can scale from local development to enterprise CI/CD.
**Benefit**: Suitable for both small projects and large test suites.

## 📊 Test Results

Current test status (run `npx playwright test`):
- **Total Tests**: 12
- **Functional**: 6 tests
- **Non-Functional**: 6 tests
- **Estimated Runtime**: ~30 seconds

## 🔍 Debugging & Troubleshooting

### Common Issues
- **Visual test failures**: Run `--update-snapshots` to update baselines
- **Flaky tests**: Check network conditions and add explicit waits
- **Accessibility errors**: Review console logs for specific WCAG violations

### Useful Commands
```bash
# Debug mode
npx playwright test --debug

# Headed mode
npx playwright test --headed

# Specific browser
npx playwright test --project=chromium
```

## 🏆 Framework Qualities

### Scalability
- **Parallel Execution**: Configurable workers allow tests to run faster as suite grows
- **Modular Architecture**: Easy to add new page objects, test types, and features
- **Environment Flexibility**: Environment variables enable testing across dev/staging/prod
- **CI/CD Ready**: Azure Pipelines configuration scales with team size and project complexity

### Stability
- **Auto-waiting**: Playwright's intelligent waits eliminate race conditions
- **Robust Selectors**: Combination of semantic locators and fallbacks prevent brittleness
- **Error Handling**: Comprehensive assertions and meaningful error messages
- **Visual Test Tolerance**: Configured thresholds prevent false positives from minor changes

### Maintainability
- **Page Object Model**: UI changes require updates in one place, not scattered across tests
- **Type Safety**: TypeScript prevents runtime errors and improves IDE support
- **Consistent Patterns**: Standardized test structure makes onboarding new developers easy
- **Separation of Concerns**: Clear boundaries between test logic, page interactions, and configuration

### Readability
- **Descriptive Test Names**: Clear, business-focused test titles (e.g., "TC-001: Verify homepage is loaded correctly")
- **Step-by-Step Breakdown**: `test.step()` provides logical test flow in reports
- **Meaningful Comments**: Code explanations for complex assertions and configurations
- **Structured Organization**: Intuitive directory layout with clear naming conventions

## 📈 Future Enhancements

- Add data-driven testing with CSV integration
- Implement test tagging for better filtering
- Add Lighthouse performance audits
- Integrate with test management tools
- Add cross-browser visual comparison

## 🤝 Contributing

1. Follow the established patterns for page objects and test structure
2. Add appropriate test steps for readability
3. Update visual baselines when UI changes
4. Ensure tests pass across all browsers

This framework demonstrates how automation can be both powerful and practical, serving as a solid foundation for maintaining high-quality web applications through comprehensive, reliable automated testing.