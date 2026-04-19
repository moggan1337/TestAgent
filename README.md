# TestAgent 🧪

[![npm version](https://img.shields.io/npm/v/testagent.svg)](https://www.npmjs.com/package/testagent)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)](https://github.com/example/testagent/actions)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org/)
[![Downloads](https://img.shields.io/npm/dm/testagent.svg)](https://www.npmjs.com/package/testagent)
[![Code Coverage](https://img.shields.io/badge/coverage-85%25-brightgreen.svg)](https://codecov.io/)

> **Automated Testing Framework** - Generate unit tests, integration tests, and end-to-end tests with ease.

TestAgent is a powerful TypeScript library that automates the generation of test suites for your applications. It streamlines the testing workflow by creating comprehensive test templates that developers can customize and extend.

## Table of Contents

- [Features](#features)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Usage Examples](#usage-examples)
  - [Unit Tests](#unit-tests)
  - [Integration Tests](#integration-tests)
  - [End-to-End Tests](#end-to-end-tests)
- [API Reference](#api-reference)
  - [TestGenerator Class](#testgenerator-class)
  - [Methods](#methods)
  - [Configuration Options](#configuration-options)
- [Advanced Usage](#advanced-usage)
- [Best Practices](#best-practices)
- [Contributing](#contributing)
- [License](#license)

---

## Features

TestAgent provides a comprehensive suite of testing capabilities:

| Feature | Description | Status |
|---------|-------------|--------|
| 🧪 **Unit Tests** | Generate function and module-level tests | ✅ Stable |
| 🔗 **Integration Tests** | API and service integration testing | ✅ Stable |
| 🌐 **E2E Tests** | End-to-end browser and API workflows | ✅ Stable |
| 📊 **Test Coverage** | Built-in coverage report generation | 🚧 Coming |
| 🎯 **Mock Generation** | Automatic mock factory creation | 🚧 Coming |
| 📝 **Test Documentation** | Auto-generate test documentation | 🚧 Planned |

### Key Capabilities

- **TypeScript Native**: Full TypeScript support with type-safe test generation
- **Framework Agnostic**: Works with Jest, Mocha, Vitest, and other testing frameworks
- **CLI Interface**: Command-line tool for quick test generation
- **Configurable Templates**: Customize test templates to match your coding standards
- **CI/CD Integration**: Seamless integration with GitHub Actions, GitLab CI, and Jenkins

---

## Installation

### Prerequisites

Before installing TestAgent, ensure you have the following:

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0 (or yarn/pnpm equivalent)
- **TypeScript** >= 5.0.0 (recommended for type safety)

### Install via npm

```bash
npm install testagent
```

### Install via yarn

```bash
yarn add testagent
```

### Install via pnpm

```bash
pnpm add testagent
```

### Development Setup

For development with TypeScript source:

```bash
# Clone the repository
git clone https://github.com/example/testagent.git
cd testagent

# Install dependencies
npm install

# Build the project
npm run build

# Run tests
npm test
```

### Verify Installation

```bash
# Check installed version
npx testagent --version

# View help
npx testagent --help
```

---

## Quick Start

### Basic Usage

```typescript
import { TestGenerator } from 'testagent';

// Initialize the generator
const generator = new TestGenerator();

// Generate a unit test for a function
const unitTest = generator.generateUnit('calculateTotal');
console.log(unitTest);

// Generate an integration test for an API endpoint
const integrationTest = generator.generateIntegration('/api/users');
console.log(integrationTest);
```

### Expected Output

**Unit Test:**
```typescript
describe('calculateTotal', () => {
  it('should work', () => {
    expect(calculateTotal()).toBeDefined();
  });
});
```

**Integration Test:**
```typescript
describe('/api/users', () => {
  it('GET /api/users', async () => {
    const res = await request(app).get('/api/users');
    expect(res.status).toBe(200);
  });
});
```

---

## Usage Examples

### Unit Tests

Unit tests verify that individual functions, modules, or classes work correctly in isolation.

#### Basic Unit Test

```typescript
import { TestGenerator } from 'testagent';

const generator = new TestGenerator();

// Generate test for a simple function
const test = generator.generateUnit('myFunction');
console.log(test);
```

#### Advanced Unit Test with Custom Assertions

```typescript
import { TestGenerator, UnitTestConfig } from 'testagent';

const config: UnitTestConfig = {
  framework: 'jest',
  assertions: ['toBe', 'toEqual', 'toThrow'],
  setup: `
    beforeEach(() => {
      // Reset state before each test
    });
  `,
  teardown: `
    afterEach(() => {
      // Cleanup after each test
    });
  `
};

const generator = new TestGenerator({ config });

const advancedTest = generator.generateUnit('processData', {
  input: { id: 1, name: 'Test' },
  expected: { id: 1, name: 'Processed Test' },
  description: 'should process data correctly'
});

console.log(advancedTest);
```

#### Unit Test for Async Functions

```typescript
import { TestGenerator } from 'testagent';

const generator = new TestGenerator();

const asyncTest = generator.generateUnit('fetchUser', {
  async: true,
  timeout: 5000,
  mock: {
    fetch: jest.fn().mockResolvedValue({ id: 1, name: 'John' })
  }
});

console.log(asyncTest);
```

### Integration Tests

Integration tests verify that different modules or services work correctly together.

#### Basic Integration Test

```typescript
import { TestGenerator } from 'testagent';

const generator = new TestGenerator();

const test = generator.generateIntegration('/api/users');
console.log(test);
```

#### REST API Integration Test

```typescript
import { TestGenerator, IntegrationTestConfig } from 'testagent';

const config: IntegrationTestConfig = {
  baseUrl: 'https://api.example.com',
  headers: {
    'Authorization': 'Bearer token',
    'Content-Type': 'application/json'
  },
  timeout: 10000
};

const generator = new TestGenerator({ config });

// Generate comprehensive API tests
const apiTests = generator.generateIntegration('/api/users', {
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  auth: true,
  validateResponse: true
});

console.log(apiTests);
```

#### Database Integration Test

```typescript
import { TestGenerator } from 'testagent';

const generator = new TestGenerator();

const dbTest = generator.generateIntegration('/api/users', {
  database: {
    setup: `
      await db.query('DELETE FROM users');
      await db.query(\`
        INSERT INTO users (id, name, email)
        VALUES (1, 'Test User', 'test@example.com')
      \`);
    `,
    teardown: `
      await db.query('DELETE FROM users WHERE email = ?', ['test@example.com']);
    `
  }
});

console.log(dbTest);
```

### End-to-End Tests

E2E tests simulate real user interactions to verify the entire application flow.

#### Basic E2E Test

```typescript
import { TestGenerator } from 'testagent';

const generator = new TestGenerator();

const e2eTest = generator.generateE2E('userLoginFlow', {
  steps: [
    { action: 'navigate', url: '/login' },
    { action: 'fill', field: 'email', value: 'user@example.com' },
    { action: 'fill', field: 'password', value: 'password123' },
    { action: 'click', selector: 'button[type="submit"]' },
    { action: 'waitFor', selector: '.dashboard' },
    { action: 'assert', text: 'Welcome' }
  ]
});

console.log(e2eTest);
```

#### E2E Test with Browser Automation

```typescript
import { TestGenerator, E2EConfig } from 'testagent';

const config: E2EConfig = {
  browser: 'chromium',
  headless: true,
  viewport: { width: 1920, height: 1080 },
  slowMo: 100
};

const generator = new TestGenerator({ config });

const browserTest = generator.generateE2E('checkoutFlow', {
  steps: [
    { action: 'navigate', url: '/products' },
    { action: 'click', selector: '.product:first-child .add-to-cart' },
    { action: 'navigate', url: '/cart' },
    { action: 'click', selector: '.checkout-button' },
    { action: 'fill', field: 'cardNumber', value: '4242424242424242' },
    { action: 'fill', field: 'expiry', value: '12/25' },
    { action: 'fill', field: 'cvv', value: '123' },
    { action: 'click', selector: 'button.confirm-purchase' },
    { action: 'waitFor', selector: '.order-confirmation' }
  ],
  screenshots: {
    onFailure: true,
    onStep: false
  }
});

console.log(browserTest);
```

---

## API Reference

### TestGenerator Class

The main class for generating test cases.

#### Constructor

```typescript
import { TestGenerator, TestGeneratorConfig } from 'testagent';

const config: TestGeneratorConfig = {
  framework: 'jest',           // Testing framework
  indent: 2,                   // Indentation spaces
  semicolon: true,             // Use semicolons
  quotes: 'single',            // Quote style
  generateComments: true,      // Include comments
  templatePath: './templates'  // Custom template path
};

const generator = new TestGenerator(config);
```

#### Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `framework` | `string` | `'jest'` | Testing framework (jest, mocha, vitest) |
| `indent` | `number` | `2` | Number of spaces for indentation |
| `semicolon` | `boolean` | `true` | Append semicolons to statements |
| `quotes` | `'single' \| 'double'` | `'single'` | Quote style for strings |
| `generateComments` | `boolean` | `true` | Include helpful comments in output |
| `templatePath` | `string` | `undefined` | Custom template directory path |

### Methods

#### `generateUnit(functionName: string, options?: UnitTestOptions): string`

Generates a unit test for the specified function.

**Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `functionName` | `string` | ✅ | Name of the function to test |
| `options` | `UnitTestOptions` | ❌ | Configuration options |

**UnitTestOptions:**

```typescript
interface UnitTestOptions {
  input?: any;                           // Test input value
  expected?: any;                        // Expected output value
  description?: string;                  // Custom test description
  async?: boolean;                       // Test is async
  timeout?: number;                      // Test timeout in ms
  mock?: Record<string, any>;            // Mock implementations
  skip?: boolean;                        // Skip this test
  only?: boolean;                        // Run only this test
}
```

**Returns:** `string` - Generated test code

**Example:**

```typescript
const test = generator.generateUnit('addNumbers', {
  input: { a: 2, b: 3 },
  expected: 5,
  description: 'should correctly add two numbers'
});
```

#### `generateIntegration(apiPath: string, options?: IntegrationTestOptions): string`

Generates an integration test for the specified API endpoint.

**Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `apiPath` | `string` | ✅ | API endpoint path |
| `options` | `IntegrationTestOptions` | ❌ | Configuration options |

**IntegrationTestOptions:**

```typescript
interface IntegrationTestOptions {
  methods?: string[];                   // HTTP methods to test
  auth?: boolean;                       // Requires authentication
  validateResponse?: boolean;           // Validate response structure
  headers?: Record<string, string>;     // Custom headers
  body?: any;                           // Request body
  database?: {                          // Database setup/teardown
    setup?: string;
    teardown?: string;
  };
  expectedStatus?: number;               // Expected HTTP status
}
```

**Returns:** `string` - Generated test code

**Example:**

```typescript
const test = generator.generateIntegration('/api/products', {
  methods: ['GET', 'POST'],
  auth: true,
  validateResponse: true,
  expectedStatus: 200
});
```

#### `generateE2E(testName: string, options?: E2ETestOptions): string`

Generates an end-to-end test for the specified workflow.

**Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `testName` | `string` | ✅ | Name of the E2E test |
| `options` | `E2ETestOptions` | ❌ | Configuration options |

**E2ETestOptions:**

```typescript
interface E2ETestOptions {
  steps: E2EStep[];                     // Test steps
  beforeEach?: string;                  // Setup before each step
  afterEach?: string;                   // Cleanup after each step
  screenshots?: {                      // Screenshot configuration
    onFailure: boolean;
    onStep: boolean;
  };
  viewport?: { width: number; height: number };
  cookies?: Record<string, string>;     // Initial cookies
}
```

**Returns:** `string` - Generated test code

**Example:**

```typescript
const test = generator.generateE2E('userRegistration', {
  steps: [
    { action: 'navigate', url: '/register' },
    { action: 'fill', field: 'username', value: 'newuser' },
    { action: 'fill', field: 'email', value: 'new@example.com' },
    { action: 'click', selector: 'button[type="submit"]' }
  ],
  screenshots: { onFailure: true, onStep: false }
});
```

### Configuration Options

#### Global Configuration

```typescript
const globalConfig: TestGeneratorConfig = {
  // Framework settings
  framework: 'jest',
  frameworkVersion: '^29.0.0',
  
  // Code style
  indent: 2,
  semicolon: true,
  quotes: 'single',
  trailingComma: true,
  
  // Output settings
  generateComments: true,
  generateImports: true,
  
  // Test settings
  testEnvironment: 'node',
  setupFiles: [],
  testMatch: ['**/*.test.ts'],
  
  // Coverage settings
  collectCoverage: false,
  coverageThreshold: 80
};
```

---

## Advanced Usage

### Custom Templates

Create your own test templates:

```typescript
import { TestGenerator } from 'testagent';
import * as fs from 'fs';
import * as path from 'path';

// Custom unit test template
const customTemplate = `
describe('{{functionName}}', () => {
  {{#if async}}
  it('{{description}}', async () => {
    // Arrange
    const input = {{json input}};
    const expected = {{json expected}};
    
    // Act
    const result = await {{functionName}}(input);
    
    // Assert
    expect(result).toEqual(expected);
  }, {{timeout}});
  {{else}}
  it('{{description}}', () => {
    // Arrange
    const input = {{json input}};
    const expected = {{json expected}};
    
    // Act
    const result = {{functionName}}(input);
    
    // Assert
    expect(result).toEqual(expected);
  });
  {{/if}}
});
`;

const generator = new TestGenerator({
  templatePath: './custom-templates',
  templates: {
    unit: customTemplate
  }
});
```

### Batch Test Generation

Generate multiple tests at once:

```typescript
import { TestGenerator } from 'testagent';

const generator = new TestGenerator();

const functions = [
  'calculateTotal',
  'processPayment',
  'sendEmail',
  'validateInput',
  'formatDate'
];

const batchTests = functions.map(fn => ({
  name: fn,
  test: generator.generateUnit(fn, {
    input: { test: true },
    expected: { success: true }
  })
}));

// Write all tests to files
batchTests.forEach(({ name, test }) => {
  fs.writeFileSync(
    `./tests/${name}.test.ts`,
    test,
    'utf-8'
  );
});
```

### Programmatic API

Use TestAgent programmatically in your build pipeline:

```typescript
import { TestGenerator, TestGeneratorConfig } from 'testagent';
import * as fs from 'fs';
import * as path from 'path';

async function generateProjectTests(sourceDir: string, outputDir: string) {
  const generator = new TestGenerator({
    framework: 'vitest',
    generateComments: true
  });

  // Find all TypeScript source files
  const files = fs.readdirSync(sourceDir)
    .filter(f => f.endsWith('.ts') && !f.endsWith('.d.ts'))
    .map(f => path.join(sourceDir, f));

  for (const file of files) {
    const content = fs.readFileSync(file, 'utf-8');
    const functions = extractExportedFunctions(content);
    
    for (const fn of functions) {
      const test = generator.generateUnit(fn.name, {
        async: fn.isAsync,
        description: `should handle ${fn.name} correctly`
      });
      
      const outputPath = path.join(outputDir, `${fn.name}.test.ts`);
      fs.writeFileSync(outputPath, test);
      console.log(`Generated: ${outputPath}`);
    }
  }
}

generateProjectTests('./src', './tests').catch(console.error);
```

---

## Best Practices

### Test Naming Conventions

Follow these conventions for clear, maintainable tests:

```typescript
// ✅ Good: Descriptive, follows pattern "should [expected behavior]"
describe('calculateTotal', () => {
  it('should return 0 for empty array', () => { /* ... */ });
  it('should sum all items correctly', () => { /* ... */ });
  it('should throw error for invalid input', () => { /* ... */ });
});

// ❌ Avoid: Vague or missing descriptions
describe('calculateTotal', () => {
  it('works', () => { /* ... */ });
  it('test case 1', () => { /* ... */ });
});
```

### Arrange-Act-Assert Pattern

Structure your tests clearly:

```typescript
it('should add items to cart', () => {
  // Arrange
  const cart = new ShoppingCart();
  const product = { id: 1, name: 'Widget', price: 9.99 };
  
  // Act
  cart.addItem(product, 2);
  
  // Assert
  expect(cart.items).toHaveLength(1);
  expect(cart.total).toBe(19.98);
});
```

### Test Isolation

Ensure tests don't depend on each other:

```typescript
beforeEach(() => {
  // Reset state before each test
  cart.clear();
  database.reset();
});

afterEach(() => {
  // Clean up resources
  mockServer.close();
});
```

### Error Handling Tests

Always test error cases:

```typescript
it('should throw error for negative quantities', () => {
  expect(() => {
    cart.addItem(product, -1);
  }).toThrow('Quantity must be positive');
});
```

---

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting pull requests.

### Development Setup

```bash
# Fork and clone the repository
git clone https://github.com/YOUR_USERNAME/testagent.git
cd testagent

# Install dependencies
npm install

# Create a feature branch
git checkout -b feature/amazing-feature

# Make your changes
# ...

# Run tests
npm test

# Build
npm run build

# Submit a pull request
```

### Code Style

We use ESLint and Prettier for code formatting:

```bash
# Lint code
npm run lint

# Format code
npm run format
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

---

## License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2024 TestAgent Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## Support

- 📖 **Documentation**: [https://testagent.dev/docs](https://testagent.dev/docs)
- 💬 **Discord**: [Join our community](https://discord.gg/testagent)
- 🐛 **Issues**: [GitHub Issues](https://github.com/example/testagent/issues)
- 📧 **Email**: support@testagent.dev

---

<div align="center">

**Built with ❤️ by the TestAgent Team**

⭐ Star us on GitHub | 🍴 Fork this project | 📄 Read the Docs

</div>
