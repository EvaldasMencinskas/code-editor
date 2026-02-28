import {
  AnnotationType,
  CodeAnnotation,
  SupportedLanguage
} from '@gTypes/client/code-editor';

export const exampleCode: Record<SupportedLanguage, string> = {
  javascript: `// Welcome to the Code Editor Demo!
function fibonacci(n) {
  if (n <= 1) {
    return n;
  }
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const result = fibonacci(10);
console.log("Fibonacci of 10 is:", result);

// This function has some issues
function calculateTotal(items) {
  let total = 0;
  for (let i = 0; i <= items.length; i++) {
    total += items[i].price;
  }
  return total;
}`,
  typescript: `// TypeScript Example
interface User {
  id: number;
  name: string;
  email: string;
}

function getUserById(id: number): User | undefined {
  const users: User[] = [
    { id: 1, name: 'John', email: 'john@example.com' },
    { id: 2, name: 'Jane', email: 'jane@example.com' }
  ];
  return users.find(user => user.id === id);
}

// Type error: string is not assignable to number
const userId: number = "123";
console.log(getUserById(userId));`,
  python: `# Python Example
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

result = fibonacci(10)
print(f"Fibonacci of 10 is: {result}")

# This function has issues
def calculate_total(items):
    total = 0
    for i in range(len(items) + 1):  # IndexError!
        total += items[i]['price']
    return total

# Unused function
def unused_helper():
    pass`,
  html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sample Page</title>
</head>
<body>
    <header>
        <h1>Welcome to My Website</h1>
        <nav>
            <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
            </ul>
        </nav>
    </header>
    
    <!-- Missing closing tag -->
    <div class="content">
        <p>This is some content.
    </div>
</body>
</html>`,
  css: `/* CSS Example */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.button {
  background-color: #007bff;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.button:hover {
  background-color: #0056b3;
}

/* Invalid property */
.error-example {
  background-colour: red;
  paddingg: 10px;
}`,
  json: `{
  "name": "my-project",
  "version": "1.0.0",
  "description": "A sample project",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "test": "jest"
  },
  "dependencies": {
    "express": "^4.18.2",
    "react": "^18.2.0"
  },
  "devDependencies": {
    "jest": "^29.5.0",
    "typescript": "^5.0.0"
  }
}`
};

export const initialAnnotations: Record<SupportedLanguage, CodeAnnotation[]> = {
  javascript: [
    {
      id: '1',
      type: 'warning' as AnnotationType,
      startLine: 2,
      endLine: 2,
      message: 'Recursive function without memoization',
      title: 'Performance Issue'
    },
    {
      id: '2',
      type: 'error' as AnnotationType,
      startLine: 15,
      endLine: 17,
      message:
        'Loop condition uses <= instead of <, which will cause an error when accessing items[items.length]',
      title: 'Array Index Out of Bounds'
    }
  ],
  typescript: [
    {
      id: '1',
      type: 'error' as AnnotationType,
      startLine: 17,
      endLine: 17,
      message: 'Type "string" is not assignable to type "number"',
      title: 'Type Error'
    }
  ],
  python: [
    {
      id: '1',
      type: 'error' as AnnotationType,
      startLine: 12,
      endLine: 12,
      message: 'Range exceeds list bounds, will cause IndexError',
      title: 'Index Error'
    },
    {
      id: '2',
      type: 'warning' as AnnotationType,
      startLine: 17,
      endLine: 18,
      message: 'Function defined but never used',
      title: 'Unused Code'
    }
  ],
  html: [
    {
      id: '1',
      type: 'error' as AnnotationType,
      startLine: 20,
      endLine: 20,
      message: 'Missing closing tag for <p> element',
      title: 'Unclosed Tag'
    }
  ],
  css: [
    {
      id: '1',
      type: 'error' as AnnotationType,
      startLine: 22,
      endLine: 23,
      message: 'Invalid CSS property names',
      title: 'Invalid Properties'
    }
  ],
  json: []
};
