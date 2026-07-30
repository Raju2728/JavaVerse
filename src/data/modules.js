/**
 * modules.js
 * Module metadata for all 14 Java learning modules.
 */

export const modules = [
  {
    id: 1,
    title: 'Introduction to Java',
    description: 'History, features, JDK/JRE/JVM, installation, and your first Java program.',
    icon: '☕',
    topicCount: 8,
    color: '#2563EB',
    topics: [
      'Introduction & History',
      'Features of Java',
      'JDK, JRE & JVM',
      'Installation & Setup',
      'Hello World Program',
      'Compilation Process',
      'Java Program Structure',
      'Comments & Documentation',
    ],
  },
  {
    id: 2,
    title: 'Variables & Data Types',
    description: 'Variables, primitive & reference types, operators, type casting, and I/O.',
    icon: '📦',
    topicCount: 5,
    color: '#0EA5E9',
    topics: [
      'Variables',
      'Data Types',
      'Operators',
      'Type Casting',
      'Input & Output',
    ],
  },
  {
    id: 3,
    title: 'Control Flow',
    description: 'Conditional statements, loops, break, continue, and switch.',
    icon: '🔀',
    topicCount: 5,
    color: '#8B5CF6',
    topics: [
      'If-Else Statements',
      'Loops (for, while, do-while)',
      'Break Statement',
      'Continue Statement',
      'Switch Statement',
    ],
  },
  {
    id: 4,
    title: 'Methods',
    description: 'Methods, recursion, method overloading, and command line arguments.',
    icon: '⚙️',
    topicCount: 4,
    color: '#EC4899',
    topics: [
      'Methods (Functions)',
      'Recursion',
      'Method Overloading',
      'Command Line Arguments',
    ],
  },
  {
    id: 5,
    title: 'Arrays',
    description: 'Single & multi-dimensional arrays, searching, and sorting algorithms.',
    icon: '📊',
    topicCount: 4,
    color: '#F59E0B',
    topics: [
      'Arrays',
      '2D Arrays',
      'Searching Algorithms',
      'Sorting Algorithms',
    ],
  },
  {
    id: 6,
    title: 'Strings',
    description: 'String class, StringBuilder, StringBuffer, and string operations.',
    icon: '🔤',
    topicCount: 3,
    color: '#10B981',
    topics: [
      'String Class',
      'StringBuilder',
      'StringBuffer',
    ],
  },
  {
    id: 7,
    title: 'Object-Oriented Programming',
    description: 'Classes, objects, constructors, inheritance, polymorphism, abstraction, encapsulation, interfaces, and packages.',
    icon: '🏗️',
    topicCount: 10,
    color: '#6366F1',
    topics: [
      'OOP Introduction',
      'Classes & Objects',
      'Constructors',
      'Inheritance',
      'Polymorphism',
      'Abstraction',
      'Encapsulation',
      'Interfaces',
      'Packages',
      'OOP Design Principles',
    ],
  },
  {
    id: 8,
    title: 'Exception Handling',
    description: 'Try-catch, finally, throws, throw, and custom exceptions.',
    icon: '🛡️',
    topicCount: 6,
    color: '#EF4444',
    topics: [
      'Exception Handling Basics',
      'Try-Catch Block',
      'Finally Block',
      'Throws Keyword',
      'Throw Keyword',
      'Custom Exceptions',
    ],
  },
  {
    id: 9,
    title: 'Collections Framework',
    description: 'ArrayList, LinkedList, HashSet, HashMap, Queue, Stack, and iterators.',
    icon: '🗃️',
    topicCount: 10,
    color: '#14B8A6',
    topics: [
      'Collections Introduction',
      'ArrayList',
      'LinkedList',
      'HashSet',
      'HashMap',
      'Queue',
      'Stack',
      'PriorityQueue',
      'Iterator',
      'Comparable & Comparator',
    ],
  },
  {
    id: 10,
    title: 'Multithreading',
    description: 'Threads, Runnable, synchronization, and executors.',
    icon: '🧵',
    topicCount: 4,
    color: '#F97316',
    topics: [
      'Thread Basics',
      'Runnable Interface',
      'Synchronization',
      'Executor Framework',
    ],
  },
  {
    id: 11,
    title: 'File Handling',
    description: 'File I/O, BufferedReader, BufferedWriter, and serialization.',
    icon: '📁',
    topicCount: 4,
    color: '#84CC16',
    topics: [
      'File Class',
      'BufferedReader',
      'BufferedWriter',
      'Serialization',
    ],
  },
  {
    id: 12,
    title: 'Java 8+ Features',
    description: 'Lambda expressions, Streams API, Optional, method references, and functional interfaces.',
    icon: '✨',
    topicCount: 5,
    color: '#A855F7',
    topics: [
      'Lambda Expressions',
      'Streams API',
      'Optional Class',
      'Method References',
      'Functional Interfaces',
    ],
  },
  {
    id: 13,
    title: 'JDBC & Database',
    description: 'Database connectivity, CRUD operations, PreparedStatement, and transactions.',
    icon: '🗄️',
    topicCount: 4,
    color: '#06B6D4',
    topics: [
      'JDBC Introduction',
      'Database CRUD Operations',
      'PreparedStatement',
      'Transactions',
    ],
  },
  {
    id: 14,
    title: 'Mini Projects',
    description: 'Build real-world applications: ATM, Bank, Library, Student & Employee Management.',
    icon: '🚀',
    topicCount: 5,
    color: '#22C55E',
    topics: [
      'ATM Machine',
      'Banking System',
      'Library Management',
      'Student Management',
      'Employee Management',
    ],
  },
];

/**
 * Get total topic count across all modules.
 */
export function getTotalTopics() {
  return modules.reduce((sum, m) => sum + m.topicCount, 0);
}

/**
 * Find module by ID.
 */
export function getModuleById(id) {
  return modules.find(m => m.id === id);
}
