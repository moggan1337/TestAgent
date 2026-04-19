# TestAgent 🧪

**Automated Testing** - Unit, integration, E2E.

## Features

- **🧪 Unit Tests** - Function testing
- **🔗 Integration** - API testing
- **🌐 E2E** - End-to-end

## Installation

```bash
npm install testagent
```

## Usage

```typescript
import { TestGenerator } from 'testagent';

const gen = new TestGenerator();

// Unit test
const unitTest = gen.generateUnit('calculateTotal');
console.log(unitTest);

// Integration test
const intTest = gen.generateIntegration('/api/users');
console.log(intTest);
```

## License

MIT
