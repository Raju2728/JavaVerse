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
 * Dynamic Topic Generator for remaining modules to ensure 100% complete schema.
 */
function generateFallbackTopic(moduleObj, topicTitle, topicIndex) {
  const topicId = topicIndex + 1;
  const modId = moduleObj.id;

  return {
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
