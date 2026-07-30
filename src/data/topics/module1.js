/**
 * module1.js
 * Complete content for Module 1: Introduction to Java
 * 8 topics with full 20-section content each.
 */

const module1 = [
  {
    id: 1,
    moduleId: 1,
    title: 'Introduction & History of Java',
    category: 'Getting Started',
    introduction: 'Java is one of the most popular programming languages in the world, powering everything from Android apps to enterprise web applications, banking systems, and even Mars rovers. Created by James Gosling at Sun Microsystems in 1995, Java was designed with the philosophy of "Write Once, Run Anywhere" (WORA). Today, over 3 billion devices run Java, making it one of the most in-demand skills in the tech industry.',
    definition: 'Java is a high-level, class-based, object-oriented programming language designed to have as few implementation dependencies as possible. It is a general-purpose language that compiles to platform-independent bytecode, which runs on the Java Virtual Machine (JVM).',
    whyThisTopic: 'Understanding Java\'s history and core philosophy helps you appreciate why certain design decisions were made. It gives context to Java\'s platform independence, security model, and object-oriented nature — all of which influence how you write Java code.',
    whenToUse: 'Java is ideal for enterprise applications, Android development, web backends (Spring Boot), microservices, big data processing (Hadoop), desktop applications, scientific computing, and anywhere platform independence is crucial.',
    syntax: `// Every Java program needs at least one class
public class MyFirstProgram {
    // main method - entry point of the program
    public static void main(String[] args) {
        System.out.println("Hello, Java World!");
    }
}`,
    flowDiagram: `┌─────────────────────┐
│    Write .java      │
│    Source Code       │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  javac Compiler     │
│  (Compilation)      │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  .class Bytecode    │
│  (Platform-neutral) │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  JVM interprets     │
│  & executes code    │
└─────────────────────┘`,
    compilationFlow: 'Source Code (.java) → javac compiler → Bytecode (.class) → JVM → Machine Code → Output',
    memoryRepresentation: 'When you run a Java program, the JVM allocates memory in several areas: Method Area (stores class info), Heap (stores objects), Stack (stores method calls and local variables), and PC Register (tracks current instruction).',
    examples: {
      simple: {
        title: 'Basic Hello World',
        code: `public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
        explanation: 'The simplest Java program. It defines a class, a main method (entry point), and prints a message to the console.',
      },
      medium: {
        title: 'Program with Variables',
        code: `public class JavaIntro {
    public static void main(String[] args) {
        String language = "Java";
        int yearCreated = 1995;
        String creator = "James Gosling";
        
        System.out.println("Language: " + language);
        System.out.println("Created in: " + yearCreated);
        System.out.println("Creator: " + creator);
        System.out.println(language + " is " + (2025 - yearCreated) + " years old!");
    }
}`,
        explanation: 'This program uses variables to store data about Java and prints formatted information.',
      },
      advanced: {
        title: 'Multi-class Program',
        code: `public class JavaHistory {
    static String name = "Java";
    static String[] versions = {"Java 1.0", "Java 5", "Java 8", "Java 11", "Java 17", "Java 21"};
    
    public static void displayHistory() {
        System.out.println("=== " + name + " Evolution ===");
        for (int i = 0; i < versions.length; i++) {
            System.out.println((i + 1) + ". " + versions[i]);
        }
    }
    
    public static void main(String[] args) {
        System.out.println("Welcome to " + name + " Programming!");
        displayHistory();
        System.out.println("\\nTotal major versions: " + versions.length);
    }
}`,
        explanation: 'A more complex program using arrays, loops, and static methods to display Java version history.',
      },
    },
    lineByLineExplanation: [
      { line: 'public class HelloWorld {', explanation: '"public" means accessible from anywhere. "class" defines a blueprint. "HelloWorld" is the class name (must match filename).' },
      { line: 'public static void main(String[] args) {', explanation: '"public" = accessible, "static" = no object needed, "void" = returns nothing, "main" = entry point, "String[] args" = command line arguments.' },
      { line: 'System.out.println("Hello, World!");', explanation: '"System" is a built-in class, "out" is the output stream, "println" prints text and moves to next line.' },
    ],
    expectedOutput: `Hello, World!`,
    dryRun: [
      { step: 1, action: 'JVM finds main() method', variables: {}, output: '' },
      { step: 2, action: 'Executes System.out.println("Hello, World!")', variables: {}, output: 'Hello, World!' },
      { step: 3, action: 'main() method ends, program terminates', variables: {}, output: 'Hello, World!' },
    ],
    commonMistakes: [
      { mistake: 'Filename doesn\'t match class name', fix: 'If class is "HelloWorld", file must be "HelloWorld.java"' },
      { mistake: 'Missing semicolon at end of statement', fix: 'Every statement in Java must end with a semicolon (;)' },
      { mistake: 'Using "System.out.Println" (capital P)', fix: 'Java is case-sensitive. Use "println" (lowercase p)' },
      { mistake: 'Forgetting the main method signature', fix: 'Must be exactly: public static void main(String[] args)' },
    ],
    interviewQuestions: [
      { question: 'What is Java?', answer: 'Java is a high-level, class-based, object-oriented programming language designed to be platform-independent through the use of bytecode and JVM.' },
      { question: 'Who created Java and when?', answer: 'Java was created by James Gosling at Sun Microsystems in 1995. It was originally called "Oak" and later renamed to "Java".' },
      { question: 'What does "Write Once, Run Anywhere" mean?', answer: 'Java code is compiled to bytecode that runs on JVM. Since JVM is available for all major platforms, the same bytecode runs everywhere without recompilation.' },
      { question: 'Is Java a compiled or interpreted language?', answer: 'Java is both. Source code is compiled to bytecode by javac, then the JVM interprets (or JIT-compiles) the bytecode to machine code.' },
    ],
    practiceQuestions: [
      'Write a Java program that prints your name, age, and college name.',
      'Create a program that prints "I love Java!" 5 times using a loop.',
      'Write a program that calculates and prints the sum of 10 + 20 + 30.',
    ],
    assignments: [
      'Research and list 10 real-world applications that use Java.',
      'Write a short essay (5 sentences) on why Java is platform-independent.',
      'Create a Java program that prints a pattern of stars (triangle).',
    ],
    miniChallenge: {
      title: 'Java Timeline',
      description: 'Create a Java program that prints a formatted timeline of Java versions from 1.0 to 21, with the year each version was released.',
      hint: 'Use System.out.println() for each version or use arrays and a loop.',
    },
    quiz: [
      {
        question: 'Who created the Java programming language?',
        options: ['Dennis Ritchie', 'James Gosling', 'Guido van Rossum', 'Bjarne Stroustrup'],
        correct: 1,
        explanation: 'James Gosling created Java at Sun Microsystems in 1995.',
      },
      {
        question: 'What was Java originally called?',
        options: ['Coffee', 'Oak', 'Mocha', 'Green'],
        correct: 1,
        explanation: 'Java was originally named "Oak" after an oak tree outside Gosling\'s office. It was later renamed to "Java" (inspired by Java coffee).',
      },
      {
        question: 'What does WORA stand for?',
        options: ['Write Once Read Always', 'Write Once Run Anywhere', 'Work On Real Applications', 'Write Object Run Application'],
        correct: 1,
        explanation: 'WORA = "Write Once, Run Anywhere" — Java\'s core philosophy of platform independence.',
      },
      {
        question: 'Which company originally developed Java?',
        options: ['Microsoft', 'Google', 'Sun Microsystems', 'Apple'],
        correct: 2,
        explanation: 'Java was developed by Sun Microsystems (later acquired by Oracle in 2010).',
      },
      {
        question: 'What is the file extension for Java source code?',
        options: ['.class', '.java', '.jav', '.javac'],
        correct: 1,
        explanation: 'Java source files use the .java extension. The compiled bytecode uses .class extension.',
      },
    ],
    analogy: {
      english: 'Think of Java as a **universal translator**. Imagine you write a letter in one language (Java source code). A translator (javac compiler) converts it into a universal language (bytecode) that any country\'s translator (JVM) can understand and convert to their local language (machine code). This is why Java works on Windows, Mac, Linux — anywhere there\'s a JVM!',
      thanglish: 'Java oru **universal translator** madhiri! Nee oru letter ezhudhuvaai (Java source code). Oru translator (javac compiler) adha universal language-la convert pannum (bytecode). Apuram evlo country pona-lum, anga oru local translator (JVM) irukku, avan adha anga-kku pura language-la maathiduvaaan (machine code). Adhu naala dhaan Java Windows, Mac, Linux — enga vendaalum velai seiyadhu! Tea saapdu, code pannu, tension-e illa! ☕',
    },
  },
  {
    id: 2,
    moduleId: 1,
    title: 'Features of Java',
    category: 'Getting Started',
    introduction: 'Java has several features that made it revolutionary when it was released and continue to make it relevant today. These features include platform independence, object-orientation, robustness, security, multithreading, and more. Understanding these features helps you leverage Java\'s full potential.',
    definition: 'Java\'s features are the design principles and capabilities built into the language that make it suitable for building reliable, scalable, and secure applications across platforms.',
    whyThisTopic: 'Knowing Java\'s features helps you understand what makes it different from other languages, why companies choose Java for critical systems, and how to take advantage of these features in your programs.',
    whenToUse: 'These features are always at play when you write Java. Platform independence when deploying, OOP when designing systems, robustness when handling errors, security when building web apps, multithreading when building concurrent systems.',
    syntax: `// Demonstrating multiple Java features
public class JavaFeatures {
    public static void main(String[] args) {
        // Platform Independent - runs on any OS with JVM
        System.out.println("Platform: " + System.getProperty("os.name"));
        
        // Object-Oriented - everything is in a class
        // Robust - automatic garbage collection
        // Secure - no explicit pointers
        // Multithreaded - concurrent execution
        Thread t = new Thread(() -> System.out.println("Running in a thread!"));
        t.start();
    }
}`,
    flowDiagram: `┌──────────────────────────────────────┐
│         Java Features                │
├──────────────────────────────────────┤
│  ☕ Simple          🔒 Secure         │
│  🏗️ Object-Oriented 🧵 Multithreaded │
│  🌍 Platform-Free   🏃 High Perf     │
│  💪 Robust          📦 Portable      │
│  🔀 Distributed     🔄 Dynamic       │
└──────────────────────────────────────┘`,
    compilationFlow: 'Java features work together during the entire lifecycle: OOP at design time, robustness at compile time, platform independence at runtime, security throughout.',
    memoryRepresentation: 'Automatic Memory Management: Java uses Garbage Collection to automatically free unused memory. No manual malloc/free like C/C++. This is part of Java\'s "Robust" feature.',
    examples: {
      simple: {
        title: 'Platform Independence Demo',
        code: `public class PlatformDemo {
    public static void main(String[] args) {
        System.out.println("OS: " + System.getProperty("os.name"));
        System.out.println("Java Version: " + System.getProperty("java.version"));
        System.out.println("This code runs on ANY platform!");
    }
}`,
        explanation: 'This program runs identically on Windows, Mac, and Linux without any code changes.',
      },
      medium: {
        title: 'OOP & Robustness Features',
        code: `public class RobustDemo {
    public static void main(String[] args) {
        // Robust: Exception handling
        try {
            int result = 10 / 0;
        } catch (ArithmeticException e) {
            System.out.println("Error caught: " + e.getMessage());
        }
        
        // Robust: Automatic garbage collection
        String text = new String("Hello");
        text = null; // GC will clean this up
        System.out.println("Java handles memory automatically!");
    }
}`,
        explanation: 'Demonstrates Java\'s robustness through exception handling and automatic memory management.',
      },
      advanced: {
        title: 'Multithreading Feature',
        code: `public class MultithreadDemo {
    public static void main(String[] args) {
        // Creating multiple threads
        for (int i = 1; i <= 3; i++) {
            final int threadNum = i;
            Thread t = new Thread(() -> {
                System.out.println("Thread " + threadNum + " is running");
                try { Thread.sleep(1000); } catch (InterruptedException e) {}
                System.out.println("Thread " + threadNum + " finished");
            });
            t.start();
        }
        System.out.println("Main thread continues...");
    }
}`,
        explanation: 'Creates 3 threads that run concurrently, demonstrating Java\'s built-in multithreading support.',
      },
    },
    lineByLineExplanation: [
      { line: 'System.getProperty("os.name")', explanation: 'Gets the operating system name from JVM system properties.' },
      { line: 'try { ... } catch (...) { ... }', explanation: 'Exception handling block — catches runtime errors gracefully instead of crashing.' },
      { line: 'new Thread(() -> ...)', explanation: 'Creates a new thread using a lambda expression (Java 8+).' },
    ],
    expectedOutput: `OS: Windows 11
Java Version: 21.0.1
This code runs on ANY platform!`,
    dryRun: [
      { step: 1, action: 'JVM starts, loads PlatformDemo class', variables: {}, output: '' },
      { step: 2, action: 'System.getProperty("os.name") returns OS name', variables: { os: 'Windows 11' }, output: 'OS: Windows 11' },
      { step: 3, action: 'System.getProperty("java.version") returns version', variables: { version: '21.0.1' }, output: 'Java Version: 21.0.1' },
    ],
    commonMistakes: [
      { mistake: 'Thinking Java is completely interpreted', fix: 'Java is compiled to bytecode first, then JIT-compiled to machine code by JVM.' },
      { mistake: 'Confusing platform independence with no setup needed', fix: 'You still need JVM installed on each platform, but the code doesn\'t change.' },
      { mistake: 'Thinking Java is slow because of JVM', fix: 'Modern JVM with JIT compilation makes Java performance comparable to C++ for most tasks.' },
    ],
    interviewQuestions: [
      { question: 'List the main features of Java.', answer: 'Simple, Object-Oriented, Platform Independent, Secure, Robust, Multithreaded, Architectural Neutral, Portable, High Performance, Distributed, Dynamic.' },
      { question: 'Why is Java platform independent?', answer: 'Java code compiles to bytecode that runs on JVM. Since JVM is available for all platforms, the same bytecode runs everywhere.' },
      { question: 'How is Java secure?', answer: 'Java has no pointers (prevents memory access hacks), runs in JVM sandbox, has a Security Manager, bytecode verifier, and classloader security.' },
      { question: 'What makes Java robust?', answer: 'Strong type checking, exception handling, automatic garbage collection, no pointers, and runtime checking.' },
    ],
    practiceQuestions: [
      'List all 12 features of Java and write one sentence about each.',
      'Write a program that demonstrates at least 3 Java features.',
      'Compare Java features with C++ features in a table format.',
    ],
    assignments: [
      'Create a presentation covering all Java features with examples.',
      'Write a Java program that demonstrates exception handling (robustness).',
      'Research: Why do banks and financial systems prefer Java?',
    ],
    miniChallenge: {
      title: 'Feature Showcase',
      description: 'Write a single Java program that demonstrates at least 5 different features of Java (OOP, platform independence, multithreading, robustness, portability).',
      hint: 'Combine class definition, exception handling, thread creation, and system property access in one program.',
    },
    quiz: [
      {
        question: 'Which feature allows Java to run on different operating systems?',
        options: ['Robustness', 'Platform Independence', 'Multithreading', 'Security'],
        correct: 1,
        explanation: 'Platform Independence means Java bytecode runs on any OS that has a JVM installed.',
      },
      {
        question: 'How does Java achieve automatic memory management?',
        options: ['Manual deallocation', 'Garbage Collection', 'Reference counting only', 'Stack allocation only'],
        correct: 1,
        explanation: 'Java\'s Garbage Collector automatically identifies and frees unused objects from heap memory.',
      },
      {
        question: 'Why doesn\'t Java have pointers?',
        options: ['Too complex', 'Security and robustness', 'Not needed', 'Performance reasons'],
        correct: 1,
        explanation: 'Removing pointers prevents unauthorized memory access and makes Java more secure and robust.',
      },
    ],
    analogy: {
      english: 'Java\'s features are like a **Swiss Army Knife** 🔪. It has multiple tools (features) built into one handle (language). The knife (Platform Independence) works anywhere, the screwdriver (OOP) helps you build things, the scissors (Multithreading) let you cut multiple things at once, and the safety lock (Security) prevents accidents. All-in-one, ready for any situation!',
      thanglish: 'Java features ellaam oru **Swiss Army Knife** madhiri! Oru single knife-la blade, screwdriver, scissors, opener — ellaam irukku. Adhu madhiri Java-la OOP, Security, Multithreading — ellaam built-in-aa varudhu. Knife enga ponaalum velai seiyadhu (Platform Independence), blade nalla cut pannum (High Performance), lock irundhaa safe (Security). Oru language-la full power! 💪 "Jack of all trades, master of ALL" — adhu dhaan Java!',
    },
  },
  {
    id: 3,
    moduleId: 1,
    title: 'JDK, JRE & JVM',
    category: 'Getting Started',
    introduction: 'To run Java programs, you need to understand three key components: JDK (Java Development Kit), JRE (Java Runtime Environment), and JVM (Java Virtual Machine). These form a layered architecture where JVM is inside JRE, and JRE is inside JDK. Understanding this hierarchy is fundamental to knowing how Java works.',
    definition: 'JDK is the full development toolkit (compiler + tools + JRE). JRE is the runtime environment (libraries + JVM). JVM is the virtual machine that executes Java bytecode on any platform.',
    whyThisTopic: 'Understanding JDK/JRE/JVM is essential for setting up your development environment, debugging issues, understanding how your code runs, and answering interview questions. It\'s one of the most commonly asked topics.',
    whenToUse: 'You need JDK when developing Java applications (writing + compiling). You need JRE when running Java applications (just execution). JVM works automatically inside JRE.',
    syntax: `// Check your Java setup from command line:
// javac -version    (JDK - compiler)
// java -version     (JRE/JVM - runtime)

public class JdkJreJvmDemo {
    public static void main(String[] args) {
        System.out.println("JVM Vendor: " + System.getProperty("java.vm.vendor"));
        System.out.println("JVM Name: " + System.getProperty("java.vm.name"));
        System.out.println("Java Home: " + System.getProperty("java.home"));
    }
}`,
    flowDiagram: `┌─────────────────────────────────────────────┐
│                   JDK                        │
│  ┌──────────────────────────────────────┐    │
│  │  javac (Compiler)                    │    │
│  │  javadoc, jar, jdb (Tools)           │    │
│  ├──────────────────────────────────────┤    │
│  │              JRE                      │    │
│  │  ┌──────────────────────────────┐    │    │
│  │  │  Java Class Libraries        │    │    │
│  │  │  (rt.jar, java.lang, etc.)   │    │    │
│  │  ├──────────────────────────────┤    │    │
│  │  │           JVM                │    │    │
│  │  │  ┌────────────────────────┐  │    │    │
│  │  │  │ ClassLoader            │  │    │    │
│  │  │  │ Bytecode Verifier      │  │    │    │
│  │  │  │ Execution Engine       │  │    │    │
│  │  │  │  ├─ Interpreter        │  │    │    │
│  │  │  │  └─ JIT Compiler       │  │    │    │
│  │  │  │ Garbage Collector      │  │    │    │
│  │  │  └────────────────────────┘  │    │    │
│  │  └──────────────────────────────┘    │    │
│  └──────────────────────────────────────┘    │
└─────────────────────────────────────────────┘`,
    compilationFlow: 'Developer writes .java → JDK\'s javac compiles to .class bytecode → JRE provides libraries → JVM loads, verifies, and executes bytecode',
    memoryRepresentation: `JVM Memory Areas:
┌──────────────────────────────────────┐
│ Method Area (class data, static vars)│
├──────────────────────────────────────┤
│ Heap (objects, instance variables)   │
├──────────────────────────────────────┤
│ Stack (method calls, local vars)     │
├──────────────────────────────────────┤
│ PC Register (current instruction)    │
├──────────────────────────────────────┤
│ Native Method Stack                  │
└──────────────────────────────────────┘`,
    examples: {
      simple: {
        title: 'Check Java Environment',
        code: `public class JavaEnv {
    public static void main(String[] args) {
        System.out.println("Java Version: " + System.getProperty("java.version"));
        System.out.println("JVM Name: " + System.getProperty("java.vm.name"));
        System.out.println("OS: " + System.getProperty("os.name"));
    }
}`,
        explanation: 'This program reads JVM system properties to display the Java environment info.',
      },
      medium: {
        title: 'Memory Information',
        code: `public class MemoryInfo {
    public static void main(String[] args) {
        Runtime runtime = Runtime.getRuntime();
        long maxMemory = runtime.maxMemory() / (1024 * 1024);
        long totalMemory = runtime.totalMemory() / (1024 * 1024);
        long freeMemory = runtime.freeMemory() / (1024 * 1024);
        
        System.out.println("=== JVM Memory Info ===");
        System.out.println("Max Memory: " + maxMemory + " MB");
        System.out.println("Total Memory: " + totalMemory + " MB");
        System.out.println("Free Memory: " + freeMemory + " MB");
        System.out.println("Used Memory: " + (totalMemory - freeMemory) + " MB");
    }
}`,
        explanation: 'Uses Runtime class to display JVM memory allocation details.',
      },
      advanced: {
        title: 'Classloader Demo',
        code: `public class ClassLoaderDemo {
    public static void main(String[] args) {
        // Display classloader hierarchy
        ClassLoader classLoader = ClassLoaderDemo.class.getClassLoader();
        System.out.println("Class Loader: " + classLoader);
        System.out.println("Parent: " + classLoader.getParent());
        
        // Bootstrap classloader returns null
        System.out.println("String ClassLoader: " + String.class.getClassLoader());
        
        System.out.println("\\n=== JVM Specs ===");
        System.out.println("Spec Version: " + System.getProperty("java.vm.specification.version"));
        System.out.println("VM Info: " + System.getProperty("java.vm.info"));
    }
}`,
        explanation: 'Demonstrates JVM\'s ClassLoader hierarchy — one of JVM\'s core components that loads .class files.',
      },
    },
    lineByLineExplanation: [
      { line: 'Runtime runtime = Runtime.getRuntime()', explanation: 'Gets the Runtime object associated with the current JVM instance.' },
      { line: 'runtime.maxMemory()', explanation: 'Returns the maximum amount of memory the JVM will attempt to use.' },
      { line: 'ClassLoaderDemo.class.getClassLoader()', explanation: 'Gets the classloader that loaded this class into the JVM.' },
    ],
    expectedOutput: `Java Version: 21.0.1
JVM Name: Java HotSpot(TM) 64-Bit Server VM
OS: Windows 11`,
    dryRun: [
      { step: 1, action: 'JVM loads JavaEnv class using ClassLoader', variables: {}, output: '' },
      { step: 2, action: 'Reads java.version system property', variables: { version: '21.0.1' }, output: 'Java Version: 21.0.1' },
      { step: 3, action: 'Reads java.vm.name system property', variables: { vmName: 'HotSpot' }, output: 'JVM Name: Java HotSpot(TM) 64-Bit Server VM' },
    ],
    commonMistakes: [
      { mistake: 'Installing only JRE for development', fix: 'You need JDK for development (includes compiler). JRE is only for running programs.' },
      { mistake: 'Confusing JDK and JRE', fix: 'JDK = Development Kit (compile + run). JRE = Runtime only (run). JDK includes JRE.' },
      { mistake: 'Thinking JVM runs .java files directly', fix: 'JVM runs .class bytecode files. You must compile .java to .class first using javac.' },
    ],
    interviewQuestions: [
      { question: 'What is the difference between JDK, JRE, and JVM?', answer: 'JDK = Development Kit (compiler + tools + JRE). JRE = Runtime Environment (libraries + JVM). JVM = Virtual Machine that executes bytecode. JDK ⊃ JRE ⊃ JVM.' },
      { question: 'What are the JVM memory areas?', answer: 'Method Area, Heap, Stack, PC Register, and Native Method Stack.' },
      { question: 'What is JIT compiler?', answer: 'Just-In-Time compiler converts frequently used bytecode to native machine code at runtime for better performance.' },
      { question: 'Is JVM platform independent?', answer: 'No! JVM itself is platform-dependent (different JVM for Windows, Mac, Linux). But Java bytecode is platform-independent because JVM abstracts the differences.' },
    ],
    practiceQuestions: [
      'Draw the JDK → JRE → JVM hierarchy diagram from memory.',
      'Write a program to display all JVM memory areas and their current usage.',
      'Explain the role of ClassLoader in JVM with an example.',
    ],
    assignments: [
      'Compare JDK from Oracle vs OpenJDK. List differences.',
      'Research: What happens step-by-step when JVM executes a .class file?',
      'Install both JDK 17 and JDK 21 on your machine. Switch between them and verify using java -version.',
    ],
    miniChallenge: {
      title: 'JVM Inspector',
      description: 'Create a program that displays all important JVM properties including version, vendor, memory, classloaders, and OS information in a formatted table.',
      hint: 'Use System.getProperty() and Runtime.getRuntime() methods.',
    },
    quiz: [
      {
        question: 'Which one contains the Java compiler (javac)?',
        options: ['JVM', 'JRE', 'JDK', 'JIT'],
        correct: 2,
        explanation: 'JDK (Java Development Kit) contains the javac compiler, along with JRE and development tools.',
      },
      {
        question: 'What does JVM stand for?',
        options: ['Java Virtual Manager', 'Java Virtual Machine', 'Java Version Module', 'Java Verified Memory'],
        correct: 1,
        explanation: 'JVM = Java Virtual Machine. It executes Java bytecode on any platform.',
      },
      {
        question: 'Which JVM component converts bytecode to machine code at runtime?',
        options: ['ClassLoader', 'Garbage Collector', 'JIT Compiler', 'Bytecode Verifier'],
        correct: 2,
        explanation: 'JIT (Just-In-Time) Compiler converts frequently executed bytecode to native machine code for performance.',
      },
    ],
    analogy: {
      english: 'Think of it like a **kitchen setup**. JDK is the **entire kitchen** (stove, utensils, ingredients, recipes). JRE is the **stove + gas** (you can cook/run but can\'t create new recipes). JVM is the **fire/flame** that actually cooks the food (executes code). You need all three to cook, but a customer (end user) only needs the stove (JRE) to heat up pre-made food (run programs).',
      thanglish: 'Kitchen example-la sonna: JDK = **full kitchen** (stove, vessels, masala, recipe book). JRE = **stove + gas mattum** (samaiyal pannalaam, aana pudhu recipe create panna mudiyaadhu). JVM = **thee/neruppu** (actual-aa samaikuradhu). Nee cook pannum bodhu full kitchen vendrum (JDK). Customer food heat panna stove podhum (JRE). Aana actual-aa samaikkuradhu neruppu dhaan (JVM)! 🔥 Simple-aa sonna: JDK > JRE > JVM — big box inside medium box inside small box madhiri!',
    },
  },
  {
    id: 4,
    moduleId: 1,
    title: 'Installation & Setup',
    category: 'Getting Started',
    introduction: 'Before writing Java programs, you need to install the JDK and configure your development environment. This topic covers downloading JDK, setting up environment variables (JAVA_HOME, PATH), choosing an IDE, and verifying your installation.',
    definition: 'Java installation involves downloading the JDK package for your operating system, installing it, configuring system environment variables so you can run javac and java commands from anywhere, and optionally setting up an IDE.',
    whyThisTopic: 'A properly configured Java environment is the foundation for all Java development. Without correct setup, you can\'t compile or run programs.',
    whenToUse: 'Do this once when setting up a new machine. Revisit when updating Java versions or troubleshooting compilation issues.',
    syntax: `// Terminal commands to verify installation
// javac -version
// java -version
// echo %JAVA_HOME%  (Windows)
// echo $JAVA_HOME   (Mac/Linux)`,
    flowDiagram: `┌─────────────────┐     ┌─────────────────┐
│  Download JDK   │────▶│  Install JDK    │
│  (oracle.com)   │     │  (Run installer)│
└─────────────────┘     └────────┬────────┘
                                 │
                                 ▼
                        ┌─────────────────┐
                        │  Set JAVA_HOME  │
                        │  Set PATH       │
                        └────────┬────────┘
                                 │
                                 ▼
                        ┌─────────────────┐
                        │  Verify:        │
                        │  javac -version │
                        │  java -version  │
                        └────────┬────────┘
                                 │
                                 ▼
                        ┌─────────────────┐
                        │  Choose IDE     │
                        │  (IntelliJ/VS)  │
                        └─────────────────┘`,
    compilationFlow: 'Download → Install → Set JAVA_HOME → Add to PATH → Verify → Write Code',
    memoryRepresentation: 'Installation doesn\'t directly affect memory. But understanding where JDK is installed (e.g., C:\\Program Files\\Java\\jdk-21) helps in configuring JAVA_HOME and troubleshooting.',
    examples: {
      simple: {
        title: 'Verify Installation',
        code: `public class VerifyInstall {
    public static void main(String[] args) {
        System.out.println("✅ Java is working!");
        System.out.println("Version: " + System.getProperty("java.version"));
        System.out.println("Vendor: " + System.getProperty("java.vendor"));
        System.out.println("Home: " + System.getProperty("java.home"));
    }
}`,
        explanation: 'Run this after installation to verify everything is set up correctly.',
      },
      medium: {
        title: 'System Information Display',
        code: `public class SystemInfo {
    public static void main(String[] args) {
        String[] properties = {
            "java.version", "java.vendor", "java.home",
            "os.name", "os.version", "os.arch",
            "user.name", "user.dir"
        };
        
        System.out.println("╔══════════════════════════════════════╗");
        System.out.println("║        SYSTEM INFORMATION            ║");
        System.out.println("╠══════════════════════════════════════╣");
        for (String prop : properties) {
            System.out.printf("║ %-15s: %-20s ║%n", prop, System.getProperty(prop));
        }
        System.out.println("╚══════════════════════════════════════╝");
    }
}`,
        explanation: 'Displays a formatted table of system and Java environment properties.',
      },
      advanced: {
        title: 'Environment Checker Tool',
        code: `public class EnvChecker {
    public static void main(String[] args) {
        System.out.println("=== Java Environment Checker ===\\n");
        
        // Check Java version
        String version = System.getProperty("java.version");
        int majorVersion = Integer.parseInt(version.split("\\\\.")[0]);
        
        System.out.println("Java Version: " + version);
        System.out.println("Status: " + (majorVersion >= 17 ? "✅ Up to date" : "⚠️ Consider upgrading"));
        
        // Check memory
        Runtime rt = Runtime.getRuntime();
        System.out.println("\\nMax Memory: " + (rt.maxMemory() / 1024 / 1024) + " MB");
        System.out.println("Available Processors: " + rt.availableProcessors());
        
        // Check JAVA_HOME
        String javaHome = System.getenv("JAVA_HOME");
        System.out.println("\\nJAVA_HOME: " + (javaHome != null ? javaHome : "❌ NOT SET"));
    }
}`,
        explanation: 'A diagnostic tool that checks Java version, memory, processors, and environment variable configuration.',
      },
    },
    lineByLineExplanation: [
      { line: 'System.getProperty("java.version")', explanation: 'Reads the Java version from JVM system properties.' },
      { line: 'System.getenv("JAVA_HOME")', explanation: 'Reads the JAVA_HOME environment variable from the OS.' },
      { line: 'Runtime.getRuntime().availableProcessors()', explanation: 'Returns the number of CPU cores available to the JVM.' },
    ],
    expectedOutput: `✅ Java is working!
Version: 21.0.1
Vendor: Oracle Corporation
Home: C:\\Program Files\\Java\\jdk-21`,
    dryRun: [
      { step: 1, action: 'Program starts, main() called', variables: {}, output: '' },
      { step: 2, action: 'Prints confirmation message', variables: {}, output: '✅ Java is working!' },
      { step: 3, action: 'Reads and prints system properties', variables: { version: '21.0.1' }, output: 'Version: 21.0.1' },
    ],
    commonMistakes: [
      { mistake: 'Not setting JAVA_HOME environment variable', fix: 'Set JAVA_HOME to JDK installation folder (e.g., C:\\Program Files\\Java\\jdk-21)' },
      { mistake: 'Adding JRE path instead of JDK path to PATH', fix: 'Add JDK\'s bin folder to PATH: %JAVA_HOME%\\bin' },
      { mistake: 'Having multiple Java versions conflicting', fix: 'Ensure JAVA_HOME points to the version you want. Use "java -version" to verify.' },
    ],
    interviewQuestions: [
      { question: 'How do you set up Java on a new machine?', answer: 'Download JDK from Oracle/AdoptOpenJDK, install it, set JAVA_HOME environment variable, add %JAVA_HOME%\\bin to PATH, verify with javac -version and java -version.' },
      { question: 'What is JAVA_HOME?', answer: 'JAVA_HOME is an environment variable that points to the JDK installation directory. It\'s used by many tools (Maven, Gradle, IDEs) to locate the JDK.' },
      { question: 'What is the PATH variable used for?', answer: 'PATH tells the OS where to find executable files. Adding JDK\'s bin directory to PATH lets you run javac and java from any directory.' },
    ],
    practiceQuestions: [
      'Install JDK 21 and verify the installation with a Hello World program.',
      'Write the steps to set JAVA_HOME on your operating system.',
      'Create a Java program that checks if the installation is correct.',
    ],
    assignments: [
      'Install JDK and write a document with screenshots of each step.',
      'Set up IntelliJ IDEA or VS Code with Java extensions.',
      'Write a comparison of popular Java IDEs (IntelliJ, Eclipse, VS Code).',
    ],
    miniChallenge: {
      title: 'Setup Validator',
      description: 'Create a Java program that validates your entire setup: checks Java version (must be 17+), verifies JAVA_HOME is set, displays available memory, and shows a green/red status for each check.',
      hint: 'Use System.getProperty(), System.getenv(), and Runtime methods.',
    },
    quiz: [
      {
        question: 'What environment variable should point to JDK installation?',
        options: ['PATH', 'JAVA_HOME', 'CLASSPATH', 'JDK_PATH'],
        correct: 1,
        explanation: 'JAVA_HOME should point to the root directory of your JDK installation.',
      },
      {
        question: 'Which command verifies JDK compiler installation?',
        options: ['java -version', 'javac -version', 'jvm -version', 'jdk -version'],
        correct: 1,
        explanation: 'javac -version checks the compiler. java -version checks the runtime.',
      },
    ],
    analogy: {
      english: 'Installing Java is like **setting up a new kitchen**. Downloading JDK is like buying all the kitchen equipment. Setting JAVA_HOME is like registering your kitchen address so delivery services (other tools) can find it. Adding to PATH is like putting your kitchen on Google Maps so you can find it from anywhere in the city (any terminal location).',
      thanglish: 'Java install pannuradhu **pudhu kitchen setup** panna madhiri. JDK download pannuradhu = kitchen equipment vaangaradhu. JAVA_HOME set pannuradhu = kitchen address register pannuradhu (Zomato, Swiggy ellaam address theriyanum). PATH-la add pannuradhu = Google Maps-la kitchen address podradhu — enga irundhaalum (any folder from terminal) kitchen-ku poi samaikkalaam! 🍳 Address illa-na Zomato (Maven, IntelliJ) unna kandupidikka mudiyaadhu!',
    },
  },
  {
    id: 5,
    moduleId: 1,
    title: 'Hello World Program',
    category: 'Getting Started',
    introduction: 'The "Hello World" program is the traditional first program in any language. In Java, it introduces you to the basic structure: class definition, main method, and console output. While simple, it teaches fundamental concepts like public access, static methods, and the println statement.',
    definition: 'A Hello World program is the simplest possible program that outputs text to the screen. In Java, it requires a class definition with a main method that serves as the program\'s entry point.',
    whyThisTopic: 'It\'s your first step into Java programming. Understanding every part of this simple program builds the foundation for everything else.',
    whenToUse: 'As a starting template for any new Java program. The main method structure remains the same in every Java application.',
    syntax: `public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
    flowDiagram: `┌───────────────────┐
│ HelloWorld.java   │  (Source File)
└────────┬──────────┘
         │  javac HelloWorld.java
         ▼
┌───────────────────┐
│ HelloWorld.class  │  (Bytecode)
└────────┬──────────┘
         │  java HelloWorld
         ▼
┌───────────────────┐
│  JVM Execution    │
│  → finds main()  │
│  → runs println  │
└────────┬──────────┘
         │
         ▼
┌───────────────────┐
│  Console Output:  │
│  Hello, World!    │
└───────────────────┘`,
    compilationFlow: 'HelloWorld.java → javac → HelloWorld.class → java → JVM → main() → println → "Hello, World!"',
    memoryRepresentation: 'When this program runs: Class "HelloWorld" is loaded into Method Area. main() frame is pushed onto the Stack. The String "Hello, World!" is created in the String Pool (part of Heap).',
    examples: {
      simple: {
        title: 'Classic Hello World',
        code: `public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
        explanation: 'The classic first program. Every word has meaning: public (accessible), class (blueprint), static (no object needed), void (returns nothing), main (entry point).',
      },
      medium: {
        title: 'Personalized Greeting',
        code: `public class Greeting {
    public static void main(String[] args) {
        String name = "JavaVerse Learner";
        int year = 2025;
        
        System.out.println("╔════════════════════════════╗");
        System.out.println("║    Welcome to JavaVerse!   ║");
        System.out.println("╠════════════════════════════╣");
        System.out.println("║  Hello, " + name + "!");
        System.out.println("║  Year: " + year);
        System.out.println("║  Let's learn Java! ☕      ║");
        System.out.println("╚════════════════════════════╝");
    }
}`,
        explanation: 'Extends Hello World with variables and string concatenation for a personalized output.',
      },
      advanced: {
        title: 'Interactive Hello World',
        code: `import java.util.Scanner;

public class InteractiveHello {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        
        System.out.print("What is your name? ");
        String name = scanner.nextLine();
        
        System.out.print("What is your age? ");
        int age = scanner.nextInt();
        
        System.out.println("\\n🎉 Hello, " + name + "!");
        System.out.println("You are " + age + " years old.");
        System.out.println("You'll be " + (age + 5) + " when you master Java!");
        
        scanner.close();
    }
}`,
        explanation: 'Takes user input using Scanner, demonstrating input/output in Java.',
      },
    },
    lineByLineExplanation: [
      { line: 'public class HelloWorld {', explanation: 'Defines a public class named HelloWorld. Class name MUST match the filename.' },
      { line: 'public static void main(String[] args) {', explanation: 'The entry point. JVM looks for this exact signature to start the program. public=accessible, static=class-level, void=no return, args=command line arguments.' },
      { line: 'System.out.println("Hello, World!");', explanation: 'System=built-in class, out=standard output stream (PrintStream), println=print line and add newline.' },
      { line: '}', explanation: 'Closes the main method.' },
      { line: '}', explanation: 'Closes the HelloWorld class.' },
    ],
    expectedOutput: 'Hello, World!',
    dryRun: [
      { step: 1, action: 'JVM loads HelloWorld.class into Method Area', variables: {}, output: '' },
      { step: 2, action: 'JVM finds main(String[] args) method', variables: { args: '[]' }, output: '' },
      { step: 3, action: 'Creates main() stack frame, pushes to Stack', variables: {}, output: '' },
      { step: 4, action: 'Executes System.out.println("Hello, World!")', variables: {}, output: 'Hello, World!' },
      { step: 5, action: 'main() ends, stack frame popped, program exits', variables: {}, output: '' },
    ],
    commonMistakes: [
      { mistake: 'Using lowercase "string" instead of "String"', fix: 'String is a class name in Java, always starts with uppercase S.' },
      { mistake: 'File name not matching class name', fix: 'File must be HelloWorld.java if class is HelloWorld.' },
      { mistake: 'Forgetting semicolons', fix: 'Every statement must end with ; (semicolon).' },
      { mistake: 'Using System.out.Println (capital P)', fix: 'It\'s println (all lowercase). Java is case-sensitive!' },
      { mistake: 'Missing curly braces', fix: 'Every opening { must have a matching closing }.' },
    ],
    interviewQuestions: [
      { question: 'What is the significance of main() method in Java?', answer: 'main() is the entry point of any Java application. JVM calls this method to start program execution. It must be public, static, void, and accept String[] args.' },
      { question: 'Can we run a Java program without main method?', answer: 'No, since Java 8+. Before Java 7, you could use a static initializer block, but since Java 8, the main method is mandatory for application entry.' },
      { question: 'Why is main method static?', answer: 'So JVM can call it without creating an object of the class. If main weren\'t static, JVM would need to instantiate the class first.' },
      { question: 'Can we overload the main method?', answer: 'Yes, but JVM will always call public static void main(String[] args). Other overloaded versions are treated as normal methods.' },
    ],
    practiceQuestions: [
      'Write a Hello World program with your name.',
      'Create a program that prints 5 lines of different text.',
      'Write a program that uses both print() and println().',
    ],
    assignments: [
      'Modify Hello World to accept a name from command line arguments and greet that person.',
      'Write a program that displays an ASCII art pattern.',
      'Create a program that prints a multiplication table for the number 5.',
    ],
    miniChallenge: {
      title: 'ASCII Art Name',
      description: 'Create a Java program that prints your name in large ASCII art letters using * or # characters.',
      hint: 'Use multiple System.out.println() calls to form each letter row by row.',
    },
    quiz: [
      {
        question: 'What is the correct signature of the main method?',
        options: [
          'public void main(String args)',
          'public static void main(String[] args)',
          'static void main(String args[])',
          'public static int main(String[] args)',
        ],
        correct: 1,
        explanation: 'The correct signature is: public static void main(String[] args). All keywords are mandatory.',
      },
      {
        question: 'What does System.out.println() do?',
        options: ['Reads input', 'Prints and moves to next line', 'Prints without newline', 'Creates a file'],
        correct: 1,
        explanation: 'println() prints the text and adds a newline. print() prints without newline.',
      },
      {
        question: 'What file extension does Java source code use?',
        options: ['.class', '.javac', '.java', '.jvm'],
        correct: 2,
        explanation: 'Source code uses .java extension. Compiled bytecode uses .class extension.',
      },
    ],
    analogy: {
      english: 'Think of a Java program like a **stage play** 🎭. The class (HelloWorld) is the play script. The main method is the director saying "Action!" — it\'s where everything starts. System.out.println is the actor speaking their line. Without a director (main), nobody knows when to start. Without the script (class), there\'s nothing to perform!',
      thanglish: 'Java program oru **stage drama** madhiri! Class (HelloWorld) = drama script. main() method = director "Action!" solradhu — enga aarambikanum-nu solraaru. System.out.println() = actor dialogue pesuradhu. Director (main) illana yaarukkum theriyaadhu enga start pannanum. Script (class) illaana drama-ve nadakkadhu! 🎭 "Lights, Camera, main()!" 😄',
    },
  },
  {
    id: 6,
    moduleId: 1,
    title: 'Compilation Process',
    category: 'Getting Started',
    introduction: 'Understanding how Java compiles and executes code is crucial. Unlike C/C++ which compile directly to machine code, Java uses a two-step process: first compiling to platform-independent bytecode, then the JVM converts bytecode to machine code at runtime. This is what makes Java "Write Once, Run Anywhere".',
    definition: 'Java compilation is a two-phase process: (1) The javac compiler converts .java source files into .class bytecode files, (2) The JVM\'s execution engine (interpreter + JIT compiler) converts bytecode to native machine code for execution.',
    whyThisTopic: 'Understanding compilation helps you debug errors (compile-time vs runtime), optimize performance, understand the build process, and answer fundamental interview questions.',
    whenToUse: 'Every time you write and run Java code. Understanding this process helps when dealing with build tools (Maven, Gradle), CI/CD pipelines, and debugging classpath issues.',
    syntax: `// Compilation commands
// Step 1: Compile
// javac MyProgram.java
//
// Step 2: Run
// java MyProgram
//
// With package:
// javac -d . com/example/MyProgram.java
// java com.example.MyProgram`,
    flowDiagram: `┌──────────────┐   javac    ┌──────────────┐   java    ┌──────────────┐
│  MyApp.java  │──────────▶│ MyApp.class  │─────────▶│     JVM      │
│  (Source)    │           │ (Bytecode)   │          │              │
└──────────────┘           └──────────────┘          │  ┌────────┐  │
                                                     │  │ClassLdr│  │
   Human-readable           Platform-neutral         │  ├────────┤  │
   Java code                instructions             │  │Verifier│  │
                                                     │  ├────────┤  │
                                                     │  │Interp. │  │
                                                     │  ├────────┤  │
                                                     │  │  JIT   │  │
                                                     │  ├────────┤  │
                                                     │  │  GC    │  │
                                                     │  └────────┘  │
                                                     └──────┬───────┘
                                                            │
                                                     ┌──────▼───────┐
                                                     │Machine Code  │
                                                     │(OS Specific) │
                                                     └──────────────┘`,
    compilationFlow: '.java → Lexical Analysis → Syntax Analysis → Semantic Analysis → Bytecode Generation → .class → ClassLoader → Bytecode Verifier → Interpreter/JIT → Machine Code → CPU',
    memoryRepresentation: 'During compilation (javac), the compiler uses its own memory to parse and generate bytecode. During execution (java), the JVM allocates: Method Area (class data), Heap (objects), Stack (per thread), PC Register, and Native Method Stack.',
    examples: {
      simple: {
        title: 'Basic Compilation',
        code: `// Save as: CompileDemo.java
// Compile: javac CompileDemo.java
// Run: java CompileDemo

public class CompileDemo {
    public static void main(String[] args) {
        System.out.println("This code was compiled to bytecode!");
        System.out.println("Then JVM executed the bytecode.");
    }
}`,
        explanation: 'Demonstrates the basic compile-and-run workflow.',
      },
      medium: {
        title: 'Compile-time vs Runtime',
        code: `public class ErrorDemo {
    public static void main(String[] args) {
        // This would be a COMPILE-TIME error (uncomment to see):
        // int x = "hello";  // Type mismatch
        
        // This is a RUNTIME error:
        int a = 10;
        int b = 0;
        try {
            int result = a / b;  // ArithmeticException at runtime
        } catch (ArithmeticException e) {
            System.out.println("Runtime Error: " + e.getMessage());
        }
        
        System.out.println("Program continues after handling error!");
    }
}`,
        explanation: 'Shows the difference between compile-time errors (caught by javac) and runtime errors (caught by JVM).',
      },
      advanced: {
        title: 'Bytecode Investigation',
        code: `// Compile: javac BytecodeDemo.java
// View bytecode: javap -c BytecodeDemo.class

public class BytecodeDemo {
    public static int add(int a, int b) {
        return a + b;
    }
    
    public static void main(String[] args) {
        int result = add(10, 20);
        System.out.println("Result: " + result);
        
        // You can view bytecode using:
        // javap -c BytecodeDemo.class
        // This shows JVM instructions like:
        // iload_0, iload_1, iadd, ireturn
    }
}`,
        explanation: 'Shows how to inspect the actual bytecode generated using javap, revealing how JVM instructions work.',
      },
    },
    lineByLineExplanation: [
      { line: 'javac CompileDemo.java', explanation: 'Invokes the Java compiler to convert source code to bytecode (.class file).' },
      { line: 'java CompileDemo', explanation: 'Invokes the JVM to load and execute the bytecode. Note: no .class extension needed.' },
      { line: 'javap -c BytecodeDemo.class', explanation: 'Disassembles the bytecode to human-readable JVM instructions.' },
    ],
    expectedOutput: `This code was compiled to bytecode!
Then JVM executed the bytecode.`,
    dryRun: [
      { step: 1, action: 'javac reads CompileDemo.java, checks syntax', variables: {}, output: '' },
      { step: 2, action: 'javac generates CompileDemo.class (bytecode)', variables: {}, output: '' },
      { step: 3, action: 'java command starts JVM', variables: {}, output: '' },
      { step: 4, action: 'ClassLoader loads CompileDemo.class', variables: {}, output: '' },
      { step: 5, action: 'Bytecode Verifier checks bytecode validity', variables: {}, output: '' },
      { step: 6, action: 'Execution engine runs main()', variables: {}, output: 'This code was compiled to bytecode!' },
    ],
    commonMistakes: [
      { mistake: 'Running "java CompileDemo.java" (adding .java)', fix: 'Use "javac" with .java extension and "java" without any extension.' },
      { mistake: 'Running "java CompileDemo.class" (adding .class)', fix: 'Just use "java CompileDemo" — no file extension needed.' },
      { mistake: 'Compiling before saving the file', fix: 'Always save your .java file before running javac.' },
      { mistake: 'Confusing compile-time and runtime errors', fix: 'Compile-time errors prevent .class creation. Runtime errors happen during execution.' },
    ],
    interviewQuestions: [
      { question: 'Explain the Java compilation process.', answer: 'Source code (.java) → javac compiler → Bytecode (.class) → JVM ClassLoader → Bytecode Verifier → Execution Engine (Interpreter + JIT) → Machine Code → CPU execution.' },
      { question: 'What is bytecode?', answer: 'Bytecode is platform-independent intermediate code stored in .class files. It\'s not machine code — it\'s JVM instructions that any JVM can execute.' },
      { question: 'What is the difference between compiler and interpreter in Java?', answer: 'javac compiler converts entire source to bytecode at once. JVM interpreter converts bytecode to machine code line by line. JIT compiler optimizes frequently used bytecode to native code.' },
    ],
    practiceQuestions: [
      'Compile and run a Java program from the command line.',
      'Create a compile-time error and a runtime error intentionally, and explain the difference.',
      'Use javap to view the bytecode of a simple program.',
    ],
    assignments: [
      'Write a document explaining each phase of Java compilation with diagrams.',
      'Compile a program with the -verbose flag and analyze the output.',
      'Research: What optimizations does the JIT compiler perform?',
    ],
    miniChallenge: {
      title: 'Error Classifier',
      description: 'Write a Java program that contains comments showing 5 different compile-time errors and 5 different runtime errors (commented out). For each, explain what error it would produce and why.',
      hint: 'Compile-time: syntax, type mismatch. Runtime: division by zero, null pointer, array index out of bounds.',
    },
    quiz: [
      {
        question: 'What does the javac command do?',
        options: ['Runs Java programs', 'Compiles .java to .class', 'Creates Java projects', 'Debugs Java code'],
        correct: 1,
        explanation: 'javac is the Java compiler that converts source code (.java) to bytecode (.class).',
      },
      {
        question: 'What type of file does javac produce?',
        options: ['.exe file', '.class file', '.obj file', '.bin file'],
        correct: 1,
        explanation: 'javac produces .class files containing platform-independent bytecode.',
      },
    ],
    analogy: {
      english: 'Java compilation is like **subtitling a movie** 🎬. The original script (.java) is written in the director\'s language. The subtitle team (javac) translates it into universal subtitles (bytecode/.class). Now, in any country (any OS), the local theater\'s projector (JVM) can display those subtitles in the local language (machine code). The movie (logic) stays the same, only the subtitle rendering changes per theater!',
      thanglish: 'Java compilation oru **movie subtitle** process madhiri! Director oru script ezhudhuvaaru (.java file). Subtitle team (javac compiler) adha universal subtitle-la maaththum (.class bytecode). Ippo edhaavathu country-la (Windows, Mac, Linux) theater-la (JVM) podum bodhu, anga-kku therinja language-la subtitle kaattum (machine code). Movie same dhaan, subtitle rendering mattum country-ku country maaidum! 🎬 Adhu naala dhaan "Write Once, Run Anywhere"! Simple, illaya? 😎',
    },
  },
  {
    id: 7,
    moduleId: 1,
    title: 'Java Program Structure',
    category: 'Getting Started',
    introduction: 'Every Java program follows a specific structure. Understanding this structure is essential before writing any Java code. A Java program consists of package declarations, import statements, class definitions, variables, methods, and the main method. This organization keeps Java code clean, modular, and maintainable.',
    definition: 'Java program structure is the organized layout of a Java source file, consisting of (in order): package declaration (optional), import statements (optional), class declaration (required), class body with fields and methods, and the main method (for executable classes).',
    whyThisTopic: 'Every Java file you write follows this structure. Knowing it prevents confusion and helps you organize larger programs with multiple classes and packages.',
    whenToUse: 'Every single time you create a new Java file. This structure is mandatory and enforced by the compiler.',
    syntax: `// 1. Package Declaration (optional, must be first line)
package com.javaverse.basics;

// 2. Import Statements (optional)
import java.util.Scanner;
import java.util.ArrayList;

// 3. Class Declaration (required)
public class ProgramStructure {
    
    // 4. Class Variables (Fields)
    static String appName = "JavaVerse";
    
    // 5. Constructor
    public ProgramStructure() {
        // initialization code
    }
    
    // 6. Methods
    public static void greet(String name) {
        System.out.println("Hello, " + name + "!");
    }
    
    // 7. Main Method (entry point)
    public static void main(String[] args) {
        greet(appName);
    }
}`,
    flowDiagram: `┌─────────────────────────────────────┐
│         Java Source File            │
├─────────────────────────────────────┤
│  1. package declaration             │
│     package com.example;            │
├─────────────────────────────────────┤
│  2. import statements               │
│     import java.util.*;             │
├─────────────────────────────────────┤
│  3. class declaration               │
│     public class MyClass {          │
│  ┌─────────────────────────────┐    │
│  │  4. fields (variables)      │    │
│  ├─────────────────────────────┤    │
│  │  5. constructors            │    │
│  ├─────────────────────────────┤    │
│  │  6. methods                 │    │
│  ├─────────────────────────────┤    │
│  │  7. main() method           │    │
│  └─────────────────────────────┘    │
│     }                               │
└─────────────────────────────────────┘`,
    compilationFlow: 'Package → Imports → Class → Fields → Constructors → Methods → Main → Execution',
    memoryRepresentation: 'Package info and class structure go into Method Area. Static fields go into Method Area. Instance fields go into Heap (when objects are created). Method calls go into Stack.',
    examples: {
      simple: {
        title: 'Minimal Java Program',
        code: `public class MinimalProgram {
    public static void main(String[] args) {
        System.out.println("Minimal but complete!");
    }
}`,
        explanation: 'The absolute minimum: a class and a main method. Package and imports are optional.',
      },
      medium: {
        title: 'Well-Structured Program',
        code: `import java.time.LocalDate;

public class StructuredProgram {
    // Fields
    static String appName = "JavaVerse";
    static String version = "1.0";
    
    // Methods
    public static void printHeader() {
        System.out.println("=========================");
        System.out.println("  " + appName + " v" + version);
        System.out.println("  Date: " + LocalDate.now());
        System.out.println("=========================");
    }
    
    public static void printInfo() {
        System.out.println("This is a structured Java program.");
        System.out.println("It has fields, methods, and main().");
    }
    
    // Entry point
    public static void main(String[] args) {
        printHeader();
        printInfo();
    }
}`,
        explanation: 'A properly structured program with imports, fields, methods, and main method.',
      },
      advanced: {
        title: 'Multi-Component Structure',
        code: `import java.util.ArrayList;
import java.util.List;

public class StudentManager {
    // Fields
    private List<String> students;
    private String department;
    
    // Constructor
    public StudentManager(String department) {
        this.department = department;
        this.students = new ArrayList<>();
    }
    
    // Methods
    public void addStudent(String name) {
        students.add(name);
        System.out.println("Added: " + name);
    }
    
    public void displayAll() {
        System.out.println("\\n=== " + department + " Students ===");
        for (int i = 0; i < students.size(); i++) {
            System.out.println((i + 1) + ". " + students.get(i));
        }
        System.out.println("Total: " + students.size());
    }
    
    // Main method
    public static void main(String[] args) {
        StudentManager cs = new StudentManager("Computer Science");
        cs.addStudent("Arun");
        cs.addStudent("Priya");
        cs.addStudent("Karthik");
        cs.displayAll();
    }
}`,
        explanation: 'Complete program structure with fields, constructor, multiple methods, and main — following proper Java conventions.',
      },
    },
    lineByLineExplanation: [
      { line: 'package com.javaverse.basics;', explanation: 'Declares the package this class belongs to. Organizes classes into namespaces.' },
      { line: 'import java.util.Scanner;', explanation: 'Imports the Scanner class from java.util package to use in this file.' },
      { line: 'public class ProgramStructure {', explanation: 'Declares a public class. Only one public class per file, name must match filename.' },
      { line: 'static String appName = "JavaVerse";', explanation: 'A static field (class variable) shared across all instances.' },
      { line: 'public static void main(String[] args) {', explanation: 'The entry point method. JVM starts execution here.' },
    ],
    expectedOutput: `=========================
  JavaVerse v1.0
  Date: 2025-01-15
=========================
This is a structured Java program.
It has fields, methods, and main().`,
    dryRun: [
      { step: 1, action: 'JVM loads StructuredProgram class, initializes static fields', variables: { appName: 'JavaVerse', version: '1.0' }, output: '' },
      { step: 2, action: 'main() calls printHeader()', variables: {}, output: '=========================\n  JavaVerse v1.0\n  ...' },
      { step: 3, action: 'main() calls printInfo()', variables: {}, output: 'This is a structured Java program.' },
    ],
    commonMistakes: [
      { mistake: 'Putting code outside a class', fix: 'In Java, ALL code must be inside a class. No global functions.' },
      { mistake: 'Multiple public classes in one file', fix: 'Only ONE public class per .java file, and its name must match the filename.' },
      { mistake: 'Package declaration not being the first line', fix: 'package statement must be the very first line (before imports).' },
    ],
    interviewQuestions: [
      { question: 'What is the structure of a Java program?', answer: 'Package declaration → Import statements → Class declaration → Fields → Constructors → Methods → Main method.' },
      { question: 'Can a Java file have multiple classes?', answer: 'Yes, but only ONE can be public, and its name must match the filename. Other classes can be non-public (default access).' },
      { question: 'What is a package in Java?', answer: 'A package is a namespace that organizes classes into groups. It prevents naming conflicts and controls access. Example: java.util, java.io.' },
    ],
    practiceQuestions: [
      'Write a Java program with all 7 structural components labeled with comments.',
      'Create a program with 2 classes in the same file.',
      'Write a program using 3 different import statements.',
    ],
    assignments: [
      'Create a proper program structure for a "Calculator" application.',
      'Research: What is the default package? What are its limitations?',
      'Compare Java program structure with Python and C program structures.',
    ],
    miniChallenge: {
      title: 'Full Structure Template',
      description: 'Create a complete Java program template that includes: package, imports, class with fields, constructor, 3 methods, and main method. The program should manage a list of books (add, remove, display).',
      hint: 'Use ArrayList for the book list, and create proper methods for each operation.',
    },
    quiz: [
      {
        question: 'What must be the first statement in a Java file?',
        options: ['import statement', 'class declaration', 'package declaration', 'main method'],
        correct: 2,
        explanation: 'If present, the package declaration must be the very first line of a Java source file.',
      },
      {
        question: 'How many public classes can be in a single .java file?',
        options: ['Unlimited', 'Two', 'One', 'Zero'],
        correct: 2,
        explanation: 'Only one public class per file, and its name must match the filename exactly.',
      },
    ],
    analogy: {
      english: 'Java program structure is like a **formal letter** ✉️. Package = Return address (where this letter comes from). Imports = References/Attachments (things you need). Class = The letter envelope. Fields = The subject line. Methods = The body paragraphs. Main = The opening line where you start reading. Everything has a specific place, just like a formal letter format!',
      thanglish: 'Java program structure oru **formal letter** madhiri! Package = return address (letter enga irundhuu varudhu). Import = attachments (venndiya documents). Class = envelope (muzhuu letter). Fields = subject line. Methods = body paragraphs. Main = "Dear Sir" — enga start pannanum-nu. Formal letter-la wrong order-la ezhudha koodaadhu, adhae madhiri Java-la-yum structure follow pannanum! ✉️ Order mukkiyam, illa-na letter reject, code-um reject! 😄',
    },
  },
  {
    id: 8,
    moduleId: 1,
    title: 'Comments & Documentation',
    category: 'Getting Started',
    introduction: 'Comments are notes in your code that the compiler ignores. They help you and other developers understand what the code does. Java supports single-line (//) and multi-line (/* */) comments, plus special Javadoc comments (/** */) for generating API documentation automatically.',
    definition: 'Comments are non-executable text in source code used for documentation, explanation, and code organization. Javadoc comments are special comments that can be processed by the javadoc tool to generate HTML documentation.',
    whyThisTopic: 'Good comments make code maintainable and team-friendly. Javadoc is the industry standard for Java API documentation. Well-documented code is a mark of professional development.',
    whenToUse: 'Always. Comment complex logic, public methods, class purposes, and anything that isn\'t immediately obvious. Use Javadoc for all public classes and methods.',
    syntax: `// Single-line comment — for brief notes

/* Multi-line comment
   spans multiple lines
   useful for longer explanations */

/**
 * Javadoc comment — generates HTML docs.
 * @param name The person's name
 * @return A greeting string
 * @author JavaVerse
 * @version 1.0
 */
public static String greet(String name) {
    return "Hello, " + name;
}`,
    flowDiagram: `┌──────────────────────────────────┐
│         Comment Types            │
├──────────────────────────────────┤
│                                  │
│  // Single line                  │
│  Quick notes, end-of-line        │
│                                  │
│  /* Multi-line */                │
│  Block explanations              │
│                                  │
│  /** Javadoc */                  │
│  API documentation               │
│  → javadoc tool → HTML docs      │
│                                  │
└──────────────────────────────────┘`,
    compilationFlow: 'Comments are removed during lexical analysis phase of compilation. They have zero impact on the .class bytecode file.',
    memoryRepresentation: 'Comments do NOT exist in compiled code. They are completely stripped by the compiler. Zero memory impact at runtime.',
    examples: {
      simple: {
        title: 'Basic Comments',
        code: `public class CommentDemo {
    public static void main(String[] args) {
        // This is a single-line comment
        System.out.println("Hello!"); // Inline comment
        
        /* This is a 
           multi-line comment */
        System.out.println("Comments are helpful!");
    }
}`,
        explanation: 'Shows both single-line (//) and multi-line (/* */) comments in action.',
      },
      medium: {
        title: 'Javadoc Comments',
        code: `/**
 * Calculator class provides basic math operations.
 * 
 * @author JavaVerse Team
 * @version 1.0
 * @since 2025
 */
public class Calculator {
    
    /**
     * Adds two integers and returns the result.
     * 
     * @param a First number
     * @param b Second number
     * @return Sum of a and b
     */
    public static int add(int a, int b) {
        return a + b;
    }
    
    /**
     * Main method — entry point of the program.
     * @param args Command line arguments (not used)
     */
    public static void main(String[] args) {
        int result = add(10, 20);
        System.out.println("10 + 20 = " + result);
    }
}`,
        explanation: 'Professional Javadoc-documented class with @author, @param, @return, and @version tags.',
      },
      advanced: {
        title: 'Well-Documented Program',
        code: `/**
 * StudentReport generates formatted grade reports.
 * 
 * <p>This class demonstrates proper Java documentation
 * including all standard Javadoc tags.</p>
 * 
 * @author JavaVerse Team
 * @version 2.0
 * @see java.util.Arrays
 */
public class StudentReport {
    
    /** Maximum possible score */
    private static final int MAX_SCORE = 100;
    
    /**
     * Calculates the grade based on score.
     * 
     * @param score Student's score (0-100)
     * @return Grade as a String (A, B, C, D, F)
     * @throws IllegalArgumentException if score is out of range
     */
    public static String getGrade(int score) {
        if (score < 0 || score > MAX_SCORE) {
            throw new IllegalArgumentException("Score must be 0-" + MAX_SCORE);
        }
        
        // Grade calculation using if-else ladder
        if (score >= 90) return "A";
        else if (score >= 80) return "B";
        else if (score >= 70) return "C";
        else if (score >= 60) return "D";
        else return "F";
    }
    
    public static void main(String[] args) {
        int[] scores = {95, 82, 71, 65, 45};
        
        System.out.println("=== Student Grade Report ===");
        for (int score : scores) {
            System.out.println("Score: " + score + " → Grade: " + getGrade(score));
        }
    }
}`,
        explanation: 'Production-quality documentation with exception documentation, field docs, and @see references.',
      },
    },
    lineByLineExplanation: [
      { line: '// Single-line comment', explanation: 'Everything after // on that line is ignored by the compiler.' },
      { line: '/* Multi-line */', explanation: 'Everything between /* and */ is ignored, can span multiple lines.' },
      { line: '/** Javadoc */', explanation: 'Special comment processed by javadoc tool. Starts with /** (two stars).' },
      { line: '@param name', explanation: 'Javadoc tag documenting a method parameter.' },
      { line: '@return', explanation: 'Javadoc tag documenting what the method returns.' },
    ],
    expectedOutput: `Hello!
Comments are helpful!`,
    dryRun: [
      { step: 1, action: 'Compiler reads source, ignores all comments', variables: {}, output: '' },
      { step: 2, action: 'Executes first println', variables: {}, output: 'Hello!' },
      { step: 3, action: 'Skips multi-line comment, executes second println', variables: {}, output: 'Comments are helpful!' },
    ],
    commonMistakes: [
      { mistake: 'Nesting multi-line comments /* /* */ */', fix: 'Multi-line comments cannot be nested. Use single-line comments inside.' },
      { mistake: 'Over-commenting obvious code', fix: 'Don\'t comment: int i = 0; // set i to 0. Comment WHY, not WHAT.' },
      { mistake: 'Outdated comments that don\'t match code', fix: 'Update comments when you change the code. Wrong comments are worse than no comments.' },
    ],
    interviewQuestions: [
      { question: 'What are the types of comments in Java?', answer: 'Single-line (//), Multi-line (/* */), and Javadoc (/** */). Only Javadoc comments are processed by the javadoc tool.' },
      { question: 'What is Javadoc?', answer: 'Javadoc is a tool that generates HTML API documentation from /** */ comments in Java source code. It processes special tags like @param, @return, @author.' },
      { question: 'Do comments affect program performance?', answer: 'No. Comments are completely removed during compilation. They have zero impact on bytecode or runtime performance.' },
    ],
    practiceQuestions: [
      'Add proper comments to a previous program you wrote.',
      'Write Javadoc comments for a Calculator class with add, subtract, multiply, divide methods.',
      'Generate HTML documentation using the javadoc command.',
    ],
    assignments: [
      'Document a 50+ line program using all three comment types.',
      'Learn 5 Javadoc tags (@param, @return, @throws, @see, @since) and use them.',
      'Research: How do professional Java projects (like Spring) structure their Javadoc?',
    ],
    miniChallenge: {
      title: 'Documentation Master',
      description: 'Take any program from a previous topic and add complete Javadoc documentation to every class, field, and method. Then generate the HTML docs using javadoc command.',
      hint: 'Use: javadoc -d docs MyClass.java to generate HTML documentation.',
    },
    quiz: [
      {
        question: 'Which comment type generates API documentation?',
        options: ['// comment', '/* comment */', '/** comment */', '#comment'],
        correct: 2,
        explanation: 'Javadoc comments (/** */) are processed by the javadoc tool to generate HTML documentation.',
      },
      {
        question: 'Do comments affect the compiled bytecode?',
        options: ['Yes, they increase file size', 'Yes, they slow execution', 'No, they are removed during compilation', 'No, but they stay in .class files'],
        correct: 2,
        explanation: 'Comments are stripped during compilation. They don\'t exist in the .class bytecode file.',
      },
    ],
    analogy: {
      english: 'Comments are like **sticky notes** 📝 on a recipe book. The oven (compiler) only reads the recipe (code), not your notes. Single-line comments are small sticky notes. Multi-line comments are full pages of notes. Javadoc is like a professional index at the back of the cookbook that helps everyone find recipes easily!',
      thanglish: 'Comments = **sticky notes** madhiri recipe book-la! Oven (compiler) recipe mattum padiikkum (code), unnadhu sticky notes padiikkaadhu. Single-line comment = oru chinna note. Multi-line comment = oru full page note. Javadoc = cookbook-oda professional index page — ellarukkum recipe-a easy-aa thedi padiikka help pannum! 📝 Nalla cook (developer) eppovumae notes ezhudhuvaaru. Adhae madhiri nalla developer comments ezhudhuvaaru! 👨‍🍳',
    },
  },
];

export default module1;
