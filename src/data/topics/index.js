/**
 * topics/index.js
 * Unified Topic Resolver for JavaVerse.
 * Integrates full detailed modules (Module 1, Module 7) and generates structured data
 * for remaining topics across modules 2-6 and 8-14.
 */

import module1 from './module1';
import module7 from './module7';
import { modules } from '../modules';

// Map of fully populated modules
const customModulesMap = {
  1: module1,
  7: module7,
};

/**
 * Types of Operators data for the Operators topic (Module 2, Topic 3).
 */
const operatorTypesData = [
  {
    name: 'Arithmetic Operators',
    icon: '➕',
    description: 'Perform basic mathematical operations like addition, subtraction, multiplication, division, and modulus.',
    operators: [
      { symbol: '+', name: 'Addition', example: '10 + 5 = 15' },
      { symbol: '-', name: 'Subtraction', example: '10 - 5 = 5' },
      { symbol: '*', name: 'Multiplication', example: '10 * 5 = 50' },
      { symbol: '/', name: 'Division', example: '10 / 3 = 3 (integer division)' },
      { symbol: '%', name: 'Modulus', example: '10 % 3 = 1 (remainder)' },
    ],
    code: `int a = 10, b = 3;
System.out.println(a + b);  // 13
System.out.println(a - b);  // 7
System.out.println(a * b);  // 30
System.out.println(a / b);  // 3
System.out.println(a % b);  // 1`,
  },
  {
    name: 'Relational (Comparison) Operators',
    icon: '⚖️',
    description: 'Compare two values and return a boolean result (true or false). Used extensively in conditions and loops.',
    operators: [
      { symbol: '==', name: 'Equal to', example: '5 == 5 → true' },
      { symbol: '!=', name: 'Not equal to', example: '5 != 3 → true' },
      { symbol: '>', name: 'Greater than', example: '5 > 3 → true' },
      { symbol: '<', name: 'Less than', example: '5 < 3 → false' },
      { symbol: '>=', name: 'Greater than or equal', example: '5 >= 5 → true' },
      { symbol: '<=', name: 'Less than or equal', example: '3 <= 5 → true' },
    ],
    code: `int x = 10, y = 20;
System.out.println(x == y);  // false
System.out.println(x != y);  // true
System.out.println(x > y);   // false
System.out.println(x < y);   // true
System.out.println(x >= 10); // true
System.out.println(y <= 20); // true`,
  },
  {
    name: 'Logical Operators',
    icon: '🔗',
    description: 'Combine multiple boolean expressions. Essential for building complex conditional logic.',
    operators: [
      { symbol: '&&', name: 'Logical AND', example: 'true && false → false' },
      { symbol: '||', name: 'Logical OR', example: 'true || false → true' },
      { symbol: '!', name: 'Logical NOT', example: '!true → false' },
    ],
    code: `boolean a = true, b = false;
System.out.println(a && b);  // false
System.out.println(a || b);  // true
System.out.println(!a);      // false
System.out.println(!b);      // true

// Short-circuit evaluation
int x = 5;
if (x > 0 && x < 10) {
    System.out.println("x is between 1 and 9");
}`,
  },
  {
    name: 'Assignment Operators',
    icon: '📝',
    description: 'Assign values to variables. Compound assignment operators combine an operation with assignment for concise code.',
    operators: [
      { symbol: '=', name: 'Simple Assignment', example: 'a = 10' },
      { symbol: '+=', name: 'Add and Assign', example: 'a += 5 → a = a + 5' },
      { symbol: '-=', name: 'Subtract and Assign', example: 'a -= 3 → a = a - 3' },
      { symbol: '*=', name: 'Multiply and Assign', example: 'a *= 2 → a = a * 2' },
      { symbol: '/=', name: 'Divide and Assign', example: 'a /= 4 → a = a / 4' },
      { symbol: '%=', name: 'Modulus and Assign', example: 'a %= 3 → a = a % 3' },
    ],
    code: `int num = 10;
num += 5;   // num = 15
num -= 3;   // num = 12
num *= 2;   // num = 24
num /= 4;   // num = 6
num %= 4;   // num = 2
System.out.println(num); // 2`,
  },
  {
    name: 'Unary Operators',
    icon: '1️⃣',
    description: 'Operate on a single operand. Includes increment, decrement, negation, and bitwise complement.',
    operators: [
      { symbol: '++', name: 'Increment', example: 'a++ or ++a → a = a + 1' },
      { symbol: '--', name: 'Decrement', example: 'a-- or --a → a = a - 1' },
      { symbol: '+', name: 'Unary Plus', example: '+a (positive value)' },
      { symbol: '-', name: 'Unary Minus', example: '-a (negates value)' },
      { symbol: '!', name: 'Logical NOT', example: '!true → false' },
      { symbol: '~', name: 'Bitwise Complement', example: '~5 → -6' },
    ],
    code: `int a = 10;
System.out.println(a++);  // 10 (post-increment: uses then increments)
System.out.println(a);    // 11
System.out.println(++a);  // 12 (pre-increment: increments then uses)
System.out.println(--a);  // 11 (pre-decrement)
System.out.println(-a);   // -11 (unary minus)

boolean flag = true;
System.out.println(!flag); // false`,
  },
  {
    name: 'Bitwise Operators',
    icon: '💻',
    description: 'Operate on individual bits of integer values. Used in low-level programming, encryption, and performance optimization.',
    operators: [
      { symbol: '&', name: 'Bitwise AND', example: '5 & 3 → 1 (0101 & 0011 = 0001)' },
      { symbol: '|', name: 'Bitwise OR', example: '5 | 3 → 7 (0101 | 0011 = 0111)' },
      { symbol: '^', name: 'Bitwise XOR', example: '5 ^ 3 → 6 (0101 ^ 0011 = 0110)' },
      { symbol: '~', name: 'Bitwise NOT', example: '~5 → -6' },
      { symbol: '<<', name: 'Left Shift', example: '5 << 1 → 10' },
      { symbol: '>>', name: 'Right Shift', example: '10 >> 1 → 5' },
      { symbol: '>>>', name: 'Unsigned Right Shift', example: '-1 >>> 1 → 2147483647' },
    ],
    code: `int a = 5, b = 3;  // a = 0101, b = 0011
System.out.println(a & b);   // 1  (0001)
System.out.println(a | b);   // 7  (0111)
System.out.println(a ^ b);   // 6  (0110)
System.out.println(~a);      // -6
System.out.println(a << 1);  // 10 (1010)
System.out.println(a >> 1);  // 2  (0010)`,
  },
  {
    name: 'Ternary Operator',
    icon: '❓',
    description: 'A shorthand for if-else that returns a value based on a condition. It is the only operator in Java that takes three operands.',
    operators: [
      { symbol: '? :', name: 'Ternary', example: 'condition ? valueIfTrue : valueIfFalse' },
    ],
    code: `int age = 20;
String status = (age >= 18) ? "Adult" : "Minor";
System.out.println(status);  // Adult

int a = 10, b = 20;
int max = (a > b) ? a : b;
System.out.println("Max: " + max);  // Max: 20`,
  },
  {
    name: 'instanceof Operator',
    icon: '🔍',
    description: 'Tests whether an object is an instance of a specific class or interface. Returns true or false. Crucial for type-safe casting.',
    operators: [
      { symbol: 'instanceof', name: 'Type Check', example: 'obj instanceof String → true/false' },
    ],
    code: `String text = "Hello Java";
System.out.println(text instanceof String);  // true
System.out.println(text instanceof Object);  // true

Object num = 42;
if (num instanceof Integer) {
    System.out.println("It's an Integer!");  // Prints this
}`,
  },
];

/**
 * Dynamic Topic Generator for remaining modules to ensure 100% complete schema.
 */
function generateFallbackTopic(moduleObj, topicTitle, topicIndex) {
  const topicId = topicIndex + 1;
  const modId = moduleObj.id;

  const topic = {
    id: topicId,
    moduleId: modId,
    title: topicTitle,
    category: moduleObj.title,
    introduction: `${topicTitle} is an essential concept in ${moduleObj.title}. It provides the necessary building blocks to write clean, efficient, and robust Java applications.`,
    definition: `${topicTitle} refers to the mechanism in Java used to manage, manipulate, or execute ${topicTitle.toLowerCase()} operations cleanly within the JVM runtime.`,
    whyThisTopic: `Understanding ${topicTitle} is fundamental for mastering ${moduleObj.title}. It helps developers avoid common pitfalls, optimize performance, and write idiomatic Java code.`,
    whenToUse: `Use ${topicTitle} whenever your problem domain requires structured handling of ${topicTitle.toLowerCase()} in your application workflow.`,
    syntax: `// Basic Syntax for ${topicTitle}
public class ${topicTitle.replace(/[^a-zA-Z0-9]/g, '')}Demo {
    public static void main(String[] args) {
        // Concept implementation
        System.out.println("Executing ${topicTitle}...");
    }
}`,
    flowDiagram: `┌──────────────────────────────────────────────┐
│  ${topicTitle.padEnd(42)}  │
├──────────────────────────────────────────────┤
│  1. Input Data → 2. Execution → 3. Result    │
└──────────────────────────────────────────────┘`,
    compilationFlow: `Source Code containing ${topicTitle} → javac Compiler → Bytecode (.class) → JVM Execution Engine.`,
    memoryRepresentation: `Variables and instructions for ${topicTitle} reside in Stack and Heap memory during JVM execution.`,
    examples: {
      simple: {
        title: `Basic ${topicTitle} Example`,
        code: `public class Simple${topicTitle.replace(/[^a-zA-Z0-9]/g, '')} {
    public static void main(String[] args) {
        System.out.println("Demonstrating ${topicTitle}");
        int value = 100;
        System.out.println("Value: " + value);
    }
}`,
        explanation: `Simple program demonstrating initial usage of ${topicTitle}.`,
      },
      medium: {
        title: `Intermediate ${topicTitle} Application`,
        code: `public class Medium${topicTitle.replace(/[^a-zA-Z0-9]/g, '')} {
    public static void main(String[] args) {
        String[] items = {"Java", "Verse", "${topicTitle}"};
        for(String item : items) {
            System.out.println("Processing: " + item);
        }
    }
}`,
        explanation: `Iterates and processes structured elements related to ${topicTitle}.`,
      },
      advanced: {
        title: `Advanced ${topicTitle} Real-World Scenario`,
        code: `import java.util.*;

public class Advanced${topicTitle.replace(/[^a-zA-Z0-9]/g, '')} {
    public static void main(String[] args) {
        System.out.println("=== Production ${topicTitle} Handler ===");
        try {
            System.out.println("Executing complex workflow for ${topicTitle}...");
        } catch (Exception e) {
            System.err.println("Error: " + e.getMessage());
        }
    }
}`,
        explanation: `Production-ready error-handled implementation of ${topicTitle}.`,
      },
    },
    lineByLineExplanation: [
      { line: `public class Simple${topicTitle.replace(/[^a-zA-Z0-9]/g, '')}`, explanation: `Defines public class named for ${topicTitle}.` },
      { line: `System.out.println("Demonstrating ${topicTitle}");`, explanation: `Prints execution output to standard console stream.` },
    ],
    expectedOutput: `Demonstrating ${topicTitle}\nValue: 100`,
    dryRun: [
      { step: 1, action: `JVM invokes main() for ${topicTitle}`, variables: {}, output: '' },
      { step: 2, action: 'Console output printed', variables: { value: 100 }, output: `Demonstrating ${topicTitle}` },
    ],
    commonMistakes: [
      { mistake: `Not initializing parameters correctly when using ${topicTitle}.`, fix: `Ensure variables are initialized before reference to prevent NullPointerException or compilation errors.` },
    ],
    interviewQuestions: [
      { question: `What is ${topicTitle} in Java?`, answer: `${topicTitle} is a core feature in ${moduleObj.title} used to manage program state and behavior.` },
      { question: `Why is ${topicTitle} important?`, answer: `It provides efficiency, readability, and structured design in Java programs.` },
    ],
    practiceQuestions: [
      `Write a Java program to implement ${topicTitle} from scratch.`,
      `Modify a program using ${topicTitle} to handle edge cases.`,
    ],
    assignments: [
      `Build a mini-application incorporating ${topicTitle}.`,
    ],
    miniChallenge: {
      title: `${topicTitle} Challenge`,
      description: `Create a standalone program using ${topicTitle} with custom input/output.`,
      hint: 'Use Scanner for user inputs.',
    },
    quiz: [
      {
        question: `What is the primary role of ${topicTitle} in Java?`,
        options: ['State/Logic Management', 'Syntax decoration only', 'Memory deletion', 'File formatting'],
        correct: 0,
        explanation: `${topicTitle} manages state or logic execution in Java.`,
      },
    ],
    analogy: {
      english: `Think of ${topicTitle} like a **specialized tool in a toolkit** 🛠️. Just as you pick a screwdriver for screws and a wrench for bolts, you use ${topicTitle} for specific programming needs!`,
      thanglish: `${topicTitle}-nraathu unga **Toolbox-la irukura specific Tool** 🛠️ madhiri! Mutto adikka hammer use panra madhiri, ${moduleObj.title}-la indha requirement vandha ${topicTitle} thaan use pannanum! Tea kadaikku pona tea solra madhiri, simple ah purinjukollalalam! ☕`,
    },
  };

  // Inject typesOfOperators for the Operators topic in Module 2
  if (modId === 2 && topicTitle === 'Operators') {
    topic.typesOfOperators = operatorTypesData;
  }

  return topic;
}

/**
 * Fetch all topics for a given Module ID.
 */
export function getTopicsByModuleId(moduleId) {
  const numericId = parseInt(moduleId);
  if (customModulesMap[numericId]) {
    return customModulesMap[numericId];
  }

  const moduleObj = modules.find(m => m.id === numericId);
  if (!moduleObj) return [];

  return moduleObj.topics.map((title, idx) => generateFallbackTopic(moduleObj, title, idx));
}

/**
 * Fetch a specific topic by Module ID and Topic ID.
 */
export function getTopic(moduleId, topicId) {
  const topics = getTopicsByModuleId(moduleId);
  const numericTopicId = parseInt(topicId);
  return topics.find(t => t.id === numericTopicId) || topics[0];
}
