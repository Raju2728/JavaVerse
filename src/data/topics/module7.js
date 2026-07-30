/**
 * module7.js
 * Complete content for Module 7: Object-Oriented Programming (OOP)
 * Showcase module with complete 20-section content for all OOP topics.
 */

const module7 = [
  {
    id: 1,
    moduleId: 7,
    title: 'OOP Introduction',
    category: 'Object-Oriented Programming',
    introduction: 'Object-Oriented Programming (OOP) is a programming paradigm based on the concept of "objects", which contain data (fields) and code (methods). Java is inherently object-oriented, meaning almost everything in Java revolves around classes and objects.',
    definition: 'OOP is a design methodology that structures software around data/objects rather than functions and logic. The 4 main pillars of OOP are Encapsulation, Inheritance, Polymorphism, and Abstraction.',
    whyThisTopic: 'OOP models real-world entities naturally, leading to modular, reusable, scalable, and maintainable software. It is the fundamental architecture of modern enterprise software development.',
    whenToUse: 'Use OOP for medium-to-large software projects, enterprise applications, systems requiring code reusability, modular design, and team collaboration.',
    syntax: `// Basic OOP Paradigm Syntax
class EntityName {
    // 1. Data (Fields/Attributes)
    private String name;
    
    // 2. Behavior (Methods)
    public void performAction() {
        System.out.println("Action performed");
    }
}`,
    flowDiagram: `┌───────────────────────────────────────────┐
│              4 Pillars of OOP             │
├──────────────┬──────────────┬─────────────┴─────────────┐
│ Encapsulation│ Inheritance  │ Polymorphism│ Abstraction │
│ (Data Hiding)│(Code Re-use) │(Many Forms) │ (Hiding     │
│              │              │             │  Details)   │
└──────────────┴──────────────┴─────────────┴─────────────┘`,
    compilationFlow: 'OOP source files (.java) → compiled to Bytecode (.class) → Loaded by JVM ClassLoader → Instantiated into Memory Heap at Runtime.',
    memoryRepresentation: 'Classes reside in the Method Area. Created objects reside in Heap Memory. Variables holding object references live in Stack Memory.',
    examples: {
      simple: {
        title: 'Basic Class and Object',
        code: `class Car {
    String brand = "Tesla";
    int speed = 120;

    void drive() {
        System.out.println(brand + " is driving at " + speed + " km/h");
    }
}

public class Main {
    public static void main(String[] args) {
        Car myCar = new Car();
        myCar.drive();
    }
}`,
        explanation: 'Creates a simple Car class and instantiates an object to invoke its drive method.',
      },
      medium: {
        title: 'OOP with State and Behavior',
        code: `class BankAccount {
    String owner;
    double balance;

    BankAccount(String owner, double initialBalance) {
        this.owner = owner;
        this.balance = initialBalance;
    }

    void deposit(double amount) {
        balance += amount;
        System.out.println(owner + " deposited $" + amount + ". New Balance: $" + balance);
    }
}

public class BankDemo {
    public static void main(String[] args) {
        BankAccount acc1 = new BankAccount("Arun", 5000);
        acc1.deposit(1500);
    }
}`,
        explanation: 'Models a real-world BankAccount object holding state and operations.',
      },
      advanced: {
        title: 'Full OOP Model',
        code: `abstract class SmartDevice {
    String brand;
    SmartDevice(String brand) { this.brand = brand; }
    abstract void turnOn();
}

class SmartPhone extends SmartDevice {
    SmartPhone(String brand) { super(brand); }
    void turnOn() { System.out.println(brand + " Smartphone Booting Up..."); }
}

public class DeviceDemo {
    public static void main(String[] args) {
        SmartDevice phone = new SmartPhone("Samsung");
        phone.turnOn();
    }
}`,
        explanation: 'Demonstrates abstraction, inheritance, and polymorphism working in harmony.',
      },
    },
    lineByLineExplanation: [
      { line: 'abstract class SmartDevice', explanation: 'Defines an abstract blueprint that cannot be directly instantiated.' },
      { line: 'class SmartPhone extends SmartDevice', explanation: 'Inherits properties and methods from SmartDevice.' },
      { line: 'SmartDevice phone = new SmartPhone(...)', explanation: 'Polymorphic reference creation.' },
    ],
    expectedOutput: 'Samsung Smartphone Booting Up...',
    dryRun: [
      { step: 1, action: 'Main method called', variables: {}, output: '' },
      { step: 2, action: 'SmartPhone object created in Heap', variables: { brand: 'Samsung' }, output: '' },
      { step: 3, action: 'turnOn() executed', variables: {}, output: 'Samsung Smartphone Booting Up...' },
    ],
    commonMistakes: [
      { mistake: 'Treating procedural code like OOP by putting everything inside static main method.', fix: 'Break down problem domain into entities/classes with state and behavior.' },
    ],
    interviewQuestions: [
      { question: 'What are the 4 main principles of OOP?', answer: 'Encapsulation, Inheritance, Polymorphism, Abstraction.' },
    ],
    practiceQuestions: [
      'Define a Laptop class with attributes brand, ram, price and method displaySpec().',
    ],
    assignments: [
      'Design a Library System class hierarchy using OOP concepts.',
    ],
    miniChallenge: {
      title: 'Smart Home OOP System',
      description: 'Model a Smart Home system with Light, Fan, and AC classes derived from an Appliance parent class.',
      hint: 'Use abstraction for appliance toggle feature.',
    },
    quiz: [
      {
        question: 'Which OOP pillar is responsible for code reusability?',
        options: ['Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction'],
        correct: 1,
        explanation: 'Inheritance allows a child class to inherit fields and methods from a parent class.',
      },
    ],
    analogy: {
      english: 'Class is an **Apartment Blueprint** 📐, Object is the **Actual Apartment** 🏢 built from that blueprint. Constructor is the builder preparing the flat before you move in!',
      thanglish: 'Class-nraathu **Apartment Blueprint** 📐. Object-nraathu antha blueprint vechu kattiya **Real Apartment** 🏢! Engineer blueprint vachu ethana apartment venum naalum kattalaam. Blueprint oruthu thaan (Class), actual flats naria (Objects)!',
    },
  },
  {
    id: 2,
    moduleId: 7,
    title: 'Classes & Objects',
    category: 'Object-Oriented Programming',
    introduction: 'Classes and Objects are the building blocks of Java. A Class defines the structure and behavior, while an Object is a specific runtime instance created from that class.',
    definition: 'Class is a user-defined blueprint/template. Object is a runtime instance of a class that occupies memory space in Heap.',
    whyThisTopic: 'Without understanding how to create and instantiate classes, you cannot build object-oriented applications in Java.',
    whenToUse: 'Whenever you want to represent entities like User, Product, Employee, Invoice, etc.',
    syntax: `// Class definition
class Student {
    // Fields
    int id;
    String name;

    // Method
    void study() {
        System.out.println(name + " is studying.");
    }
}

// Object Creation
Student s1 = new Student();`,
    flowDiagram: `┌──────────────────────────┐
│      Class Blueprint     │
└────────────┬─────────────┘
             │ new keyword
   ┌─────────┴─────────┐
   ▼                   ▼
┌──────────────┐   ┌──────────────┐
│  Object 1    │   │  Object 2    │
│ (Heap Mem 1) │   │ (Heap Mem 2) │
└──────────────┘   └──────────────┘`,
    compilationFlow: 'Student.java → javac → Student.class → JVM loads Student.class → `new Student()` allocates memory on Heap.',
    memoryRepresentation: 'Stack holds reference variable `s1` (memory address). Heap holds actual Object instance attributes (id, name).',
    examples: {
      simple: {
        title: 'Instantiating Multiple Objects',
        code: `class Dog {
    String name;
    void bark() {
        System.out.println(name + " says Woof!");
    }
}

public class DogDemo {
    public static void main(String[] args) {
        Dog d1 = new Dog();
        d1.name = "Tommy";
        Dog d2 = new Dog();
        d2.name = "Bruno";

        d1.bark();
        d2.bark();
    }
}`,
        explanation: 'Two separate objects `d1` and `d2` are instantiated from the single `Dog` class blueprint.',
      },
      medium: {
        title: 'Object Interacting with Methods',
        code: `class Calculator {
    int add(int a, int b) { return a + b; }
    int multiply(int a, int b) { return a * b; }
}

public class CalcTest {
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        System.out.println("Add: " + calc.add(5, 10));
        System.out.println("Multiply: " + calc.multiply(4, 5));
    }
}`,
        explanation: 'Object invoking utility methods to perform logic.',
      },
      advanced: {
        title: 'Array of Objects',
        code: `class Employee {
    int id;
    String name;
    Employee(int id, String name) { this.id = id; this.name = name; }
}

public class EmpArray {
    public static void main(String[] args) {
        Employee[] list = new Employee[2];
        list[0] = new Employee(101, "Kavya");
        list[1] = new Employee(102, "Suresh");

        for(Employee e : list) {
            System.out.println("ID: " + e.id + ", Name: " + e.name);
        }
    }
}`,
        explanation: 'Stores multiple Object references inside an Array.',
      },
    },
    lineByLineExplanation: [
      { line: 'Dog d1 = new Dog();', explanation: '`new` keyword allocates memory in Heap, calls constructor, and assigns memory address to reference variable `d1`.' },
    ],
    expectedOutput: `Tommy says Woof!\nBruno says Woof!`,
    dryRun: [
      { step: 1, action: 'Dog reference d1 created in Stack', variables: { d1: 'null' }, output: '' },
      { step: 2, action: 'Heap memory allocated for d1', variables: { d1: '0x100' }, output: '' },
      { step: 3, action: 'd1.bark() executes', variables: {}, output: 'Tommy says Woof!' },
    ],
    commonMistakes: [
      { mistake: 'Trying to access instance variable before instantiating with `new` keyword (NullPointerException).', fix: 'Always initialize objects using `new ClassName()` before access.' },
    ],
    interviewQuestions: [
      { question: 'What is the difference between Class and Object?', answer: 'Class is a logical entity/blueprint (no memory consumed). Object is a physical entity created at runtime (consumes Heap memory).' },
    ],
    practiceQuestions: [
      'Create a Book class with title, author, price and display details of 3 books.',
    ],
    assignments: [
      'Model an E-commerce Cart system using Product and Cart classes.',
    ],
    miniChallenge: {
      title: 'Mobile Spec Object',
      description: 'Create a Mobile class with brand, model, price, ram and print phone specs.',
      hint: 'Instantiate 3 phone objects and display specs.',
    },
    quiz: [
      {
        question: 'Where are objects created in Java memory?',
        options: ['Stack', 'Heap', 'Method Area', 'PC Register'],
        correct: 1,
        explanation: 'All objects in Java are dynamically allocated on the Heap.',
      },
    ],
    analogy: {
      english: 'Class = **Cake Recipe** 📜, Object = **Actual Delicious Cake** 🎂. You can make 100 cakes from 1 recipe!',
      thanglish: 'Class-nraathu **Cake Recipe Book** 📜. Object-nraathu antha recipe vechu seidha **Yummy Cake** 🎂. Oru single recipe vachu ethana cake venum naalum pannalaam!',
    },
  },
  {
    id: 3,
    moduleId: 7,
    title: 'Constructors',
    category: 'Object-Oriented Programming',
    introduction: 'A constructor is a special block of code called automatically when an object is created. It is used to initialize the state of the object.',
    definition: 'Constructors have the same name as their class and no explicit return type. Types: Default Constructor, No-Arg Constructor, and Parameterized Constructor.',
    whyThisTopic: 'Constructors ensure objects are properly initialized before they are used in the application.',
    whenToUse: 'Whenever you need to assign initial values to object fields upon instantiation.',
    syntax: `class Person {
    String name;

    // Parameterized Constructor
    Person(String name) {
        this.name = name;
    }
}`,
    flowDiagram: `┌─────────────────────────────────┐
│   ` + '`new Person("Deepak")`' + `         │
└────────────────┬────────────────┘
                 │
                 ▼
┌─────────────────────────────────┐
│   Constructor Executed          │
│   Initializes fields in Heap    │
└─────────────────────────────────┘`,
    compilationFlow: 'Compiler generates a default no-arg constructor if no explicit constructor is defined in code.',
    memoryRepresentation: 'Constructor call frame is pushed to Stack during `new` execution, initializes Heap fields, then pops off Stack.',
    examples: {
      simple: {
        title: 'Default vs Parameterized Constructor',
        code: `class Bike {
    String model;
    Bike() { model = "Splendor"; }
    Bike(String m) { model = m; }
}

public class BikeDemo {
    public static void main(String[] args) {
        Bike b1 = new Bike();
        Bike b2 = new Bike("KTM Duke");
        System.out.println(b1.model);
        System.out.println(b2.model);
    }
}`,
        explanation: 'Demonstrates constructor overloading with default and custom values.',
      },
      medium: {
        title: 'Constructor Chaining with this()',
        code: `class Account {
    int accNo;
    String type;
    Account() {
        this(1001, "Savings"); // Calls parameterized constructor
    }
    Account(int accNo, String type) {
        this.accNo = accNo;
        this.type = type;
    }
}

public class AccDemo {
    public static void main(String[] args) {
        Account a = new Account();
        System.out.println(a.accNo + " - " + a.type);
    }
}`,
        explanation: 'Demonstrates constructor chaining using `this()`.',
      },
      advanced: {
        title: 'Copy Constructor Pattern',
        code: `class Product {
    String name;
    double price;

    Product(String name, double price) {
        this.name = name;
        this.price = price;
    }

    // Copy Constructor
    Product(Product p) {
        this.name = p.name;
        this.price = p.price;
    }
}

public class CopyDemo {
    public static void main(String[] args) {
        Product p1 = new Product("Phone", 25000);
        Product p2 = new Product(p1);
        System.out.println("Copied Product: " + p2.name + " - Rs." + p2.price);
    }
}`,
        explanation: 'Creates a clone object by copying properties from another instance.',
      },
    },
    lineByLineExplanation: [
      { line: 'this(1001, "Savings");', explanation: '`this()` calls another constructor within the same class (Constructor Chaining). Must be the first statement.' },
    ],
    expectedOutput: `Splendor\nKTM Duke`,
    dryRun: [
      { step: 1, action: '`new Bike()` invoked', variables: {}, output: '' },
      { step: 2, action: 'Default constructor sets model = Splendor', variables: { model: 'Splendor' }, output: '' },
    ],
    commonMistakes: [
      { mistake: 'Writing return type for constructor (e.g. `public void Bike()`).', fix: 'Constructors must NOT have any return type, not even void. If given void, it becomes a regular method!' },
    ],
    interviewQuestions: [
      { question: 'Can a constructor be static, final, or abstract?', answer: 'No. Constructors belong to instances, so static, final, and abstract modifiers are not allowed.' },
    ],
    practiceQuestions: ['Write a Student class with 3 overloaded constructors.'],
    assignments: ['Implement a Bank system with constructor chaining.'],
    miniChallenge: {
      title: 'Vehicle Initializer',
      description: 'Create a Vehicle class with 3 constructors for cars, bikes, and trucks.',
      hint: 'Use parameters for capacity and wheels.',
    },
    quiz: [
      {
        question: 'What happens if you do not write any constructor in your class?',
        options: [
          'Code won\'t compile',
          'Java compiler automatically inserts a default no-arg constructor',
          'Program crashes at runtime',
          'Object cannot be created',
        ],
        correct: 1,
        explanation: 'Java provides a default no-arg constructor automatically if you do not define any constructor.',
      },
    ],
    analogy: {
      english: 'Constructor is **Apartment Readying Before Owner Enters** 🔑. Cleaning, painting, setting up keys before you step inside.',
      thanglish: 'Constructor-nraathu **House Key Handover & Cleaning** 🔑! Neenga veetukul porathuku munnadi (Object use panradhuku munnadi) cleaning panni keys hand over panradhu thaan Constructor job!',
    },
  },
  {
    id: 4,
    moduleId: 7,
    title: 'Inheritance',
    category: 'Object-Oriented Programming',
    introduction: 'Inheritance allows a child class to acquire properties and methods from a parent class using the `extends` keyword.',
    definition: 'Inheritance establishes an IS-A relationship between Parent (Super) class and Child (Sub) class, promoting code reuse.',
    whyThisTopic: 'Eliminates code duplication by sharing common fields and methods in a parent superclass.',
    whenToUse: 'When entities share common behavior (e.g., Dog and Cat are both Animals).',
    syntax: `class Animal {
    void eat() { System.out.println("Eating..."); }
}

class Dog extends Animal {
    void bark() { System.out.println("Barking..."); }
}`,
    flowDiagram: `┌───────────────────┐
│   Animal (Parent) │  eat()
└─────────┬─────────┘
          │ extends
┌─────────▼─────────┐
│    Dog (Child)    │  bark() + eat()
└───────────────────┘`,
    compilationFlow: 'Child class bytecode contains references to Superclass symbols resolved at runtime by JVM.',
    memoryRepresentation: 'Single memory block allocated in Heap for Child object which encapsulates both Parent and Child fields.',
    examples: {
      simple: {
        title: 'Single Inheritance',
        code: `class Vehicle {
    double speed = 60;
}
class Car extends Vehicle {
    int doors = 4;
}

public class SingleDemo {
    public static void main(String[] args) {
        Car c = new Car();
        System.out.println("Speed: " + c.speed + " km/h, Doors: " + c.doors);
    }
}`,
        explanation: 'Car inherits speed field from Vehicle.',
      },
      medium: {
        title: 'Multilevel Inheritance & super keyword',
        code: `class Person {
    String name;
    Person(String name) { this.name = name; }
}

class Employee extends Person {
    double salary;
    Employee(String name, double salary) {
        super(name); // Call parent constructor
        this.salary = salary;
    }
}

class Developer extends Employee {
    String language;
    Developer(String name, double salary, String lang) {
        super(name, salary);
        this.language = lang;
    }
}

public class MultiDemo {
    public static void main(String[] args) {
        Developer dev = new Developer("Surya", 85000, "Java");
        System.out.println(dev.name + " works with " + dev.language);
    }
}`,
        explanation: 'Demonstrates Multilevel inheritance hierarchy Person → Employee → Developer.',
      },
      advanced: {
        title: 'Hierarchical Inheritance',
        code: `class Shape {
    void draw() { System.out.println("Drawing Shape"); }
}
class Circle extends Shape {
    void area() { System.out.println("Circle Area = pi * r^2"); }
}
class Rectangle extends Shape {
    void area() { System.out.println("Rect Area = l * b"); }
}

public class HierDemo {
    public static void main(String[] args) {
        Circle c = new Circle();
        c.draw();
        c.area();
    }
}`,
        explanation: 'Multiple subclasses (Circle, Rectangle) extending a single superclass (Shape).',
      },
    },
    lineByLineExplanation: [
      { line: 'super(name);', explanation: '`super()` invokes parent class constructor. Must be the first line in child constructor.' },
    ],
    expectedOutput: `Speed: 60.0 km/h, Doors: 4`,
    dryRun: [
      { step: 1, action: 'Car object allocated in Heap', variables: { speed: 60, doors: 4 }, output: '' },
    ],
    commonMistakes: [
      { mistake: 'Trying multiple class inheritance in Java (`class C extends A, B`).', fix: 'Java does NOT support Multiple Inheritance with classes to prevent Diamond Problem. Use Interfaces instead!' },
    ],
    interviewQuestions: [
      { question: 'Why is multiple inheritance not supported with classes in Java?', answer: 'To avoid ambiguity and Diamond Problem where two parent classes have identical method signatures.' },
    ],
    practiceQuestions: ['Implement an Employee and Manager inheritance model.'],
    assignments: ['Build a Banking account hierarchy (SavingsAccount, CurrentAccount extending Account).'],
    miniChallenge: {
      title: 'Gaming Character Hierarchy',
      description: 'Create Warrior and Mage extending Character parent class.',
      hint: 'Include health, attack power, and special abilities.',
    },
    quiz: [
      {
        question: 'Which keyword is used to inherit a class in Java?',
        options: ['implements', 'extends', 'inherits', 'super'],
        correct: 1,
        explanation: '`extends` keyword is used for class inheritance in Java.',
      },
    ],
    analogy: {
      english: 'Inheritance = **Child Gets Parent Property** 🏡. You inherit your father\'s house and add your own floor!',
      thanglish: 'Inheritance-nraathu **Appa soththu Pillaiki** 🏡! Appa veetta neenga kooda onnum seiyama eduthukulaam (reusability), venumna mela extra floor katti kooda pesalaam (extending)!',
    },
  },
  {
    id: 5,
    moduleId: 7,
    title: 'Polymorphism',
    category: 'Object-Oriented Programming',
    introduction: 'Polymorphism means "many forms". It allows one interface or method to perform different actions based on context.',
    definition: 'Two types of Polymorphism: 1. Compile-time Polymorphism (Method Overloading) 2. Runtime Polymorphism (Method Overriding).',
    whyThisTopic: 'Enables flexible, dynamic runtime behavior where a subclass can provide its specific implementation of a parent method.',
    whenToUse: 'When different objects respond to the same action in unique ways (e.g., Sound made by Animal: Cat says Meow, Dog says Woof).',
    syntax: `// Method Overriding (Runtime Polymorphism)
class Animal {
    void makeSound() { System.out.println("Animal makes sound"); }
}
class Cat extends Animal {
    @Override
    void makeSound() { System.out.println("Cat says Meow!"); }
}`,
    flowDiagram: `             ┌────────────────┐
             │ Method Call    │ animal.makeSound()
             └───────┬────────┘
                     │ JVM Dynamic Method Lookup
         ┌───────────┴───────────┐
         ▼                       ▼
┌──────────────────┐    ┌──────────────────┐
│ Dog: Woof!       │    │ Cat: Meow!       │
└──────────────────┘    └──────────────────┘`,
    compilationFlow: 'Method overloading resolved at Compile-time (static binding). Method overriding resolved at Runtime by JVM (dynamic binding).',
    memoryRepresentation: 'Virtual Method Table (vtable) inside Method Area keeps track of overridden method memory pointers.',
    examples: {
      simple: {
        title: 'Compile-Time Polymorphism (Overloading)',
        code: `class MathUtils {
    int add(int a, int b) { return a + b; }
    double add(double a, double b) { return a + b; }
}

public class OverloadDemo {
    public static void main(String[] args) {
        MathUtils m = new MathUtils();
        System.out.println(m.add(5, 10));
        System.out.println(m.add(2.5, 3.5));
    }
}`,
        explanation: 'Same method name `add`, different argument types.',
      },
      medium: {
        title: 'Runtime Polymorphism (Overriding)',
        code: `class Payment {
    void pay() { System.out.println("Generic Payment"); }
}
class UPI extends Payment {
    void pay() { System.out.println("Paid via Google Pay UPI"); }
}
class CreditCard extends Payment {
    void pay() { System.out.println("Paid via HDFC Credit Card"); }
}

public class PolyDemo {
    public static void main(String[] args) {
        Payment p1 = new UPI();
        Payment p2 = new CreditCard();

        p1.pay();
        p2.pay();
    }
}`,
        explanation: 'Dynamic method dispatch selecting appropriate `pay()` method at runtime.',
      },
      advanced: {
        title: 'Polymorphic Arguments & Collections',
        code: `class Notification {
    void send() { System.out.println("Base Notification"); }
}
class SMS extends Notification {
    void send() { System.out.println("SMS Sent to Mobile"); }
}
class Email extends Notification {
    void send() { System.out.println("Email Sent to Inbox"); }
}

public class NotifService {
    static void notifyUser(Notification n) {
        n.send(); // Polymorphic invocation
    }

    public static void main(String[] args) {
        notifyUser(new SMS());
        notifyUser(new Email());
    }
}`,
        explanation: 'Method accepting base class parameter processing any derived notification type seamlessly.',
      },
    },
    lineByLineExplanation: [
      { line: 'Payment p1 = new UPI();', explanation: 'Superclass reference variable `p1` holding Subclass object `UPI`.' },
      { line: 'p1.pay();', explanation: 'JVM checks actual object type on Heap at runtime and invokes `UPI.pay()`.' },
    ],
    expectedOutput: `Paid via Google Pay UPI\nPaid via HDFC Credit Card`,
    dryRun: [
      { step: 1, action: 'p1 created holding UPI object', variables: {}, output: '' },
      { step: 2, action: 'Dynamic dispatch calls UPI pay()', variables: {}, output: 'Paid via Google Pay UPI' },
    ],
    commonMistakes: [
      { mistake: 'Attempting to override private or static methods.', fix: 'Static and private methods CANNOT be overridden because static methods use static binding and private methods are not inherited.' },
    ],
    interviewQuestions: [
      { question: 'What is Dynamic Method Dispatch?', answer: 'It is a mechanism by which a call to an overridden method is resolved at runtime rather than compile time.' },
    ],
    practiceQuestions: ['Create a Shape class hierarchy with calculateArea() overridden in Circle and Square.'],
    assignments: ['Build a polymorphic Tax Calculator system.'],
    miniChallenge: {
      title: 'Audio Player Simulator',
      description: 'Create Audio, Video, and Podcast classes overriding play() method of Media class.',
      hint: 'Demonstrate with media array.',
    },
    quiz: [
      {
        question: 'Which type of binding occurs during Method Overriding?',
        options: ['Static Binding', 'Dynamic Binding', 'Early Binding', 'Compile-time Binding'],
        correct: 1,
        explanation: 'Method Overriding uses Dynamic (Late) binding at runtime.',
      },
    ],
    analogy: {
      english: 'Polymorphism = **Universal TV Remote** 📺. Pressing the "Power Button" turns on TV, Soundbar, or Setup box depending on target device!',
      thanglish: 'Polymorphism-nraathu **Universal Remote Power Button** 📺. Remote-la irukura button onnu thaan, aana TV kitta kaatuna TV On aagum, AC kitta kaatuna AC On aagum! Same action, different behaviors!',
    },
  },
  {
    id: 6,
    moduleId: 7,
    title: 'Abstraction',
    category: 'Object-Oriented Programming',
    introduction: 'Abstraction is the concept of hiding complex internal implementation details and showing only essential features to the user.',
    definition: 'Achieved in Java using 1. Abstract Classes (0 to 100% abstraction) 2. Interfaces (100% abstraction).',
    whyThisTopic: 'Reduces complexity by allowing users to interact with high-level interfaces without worrying about background complexity.',
    whenToUse: 'When you want to define a contract for what a system should do, leaving details to concrete subclasses.',
    syntax: `abstract class Vehicle {
    // Abstract method (no body)
    abstract void startEngine();

    // Concrete method
    void fillFuel() {
        System.out.println("Fuel Filled");
    }
}`,
    flowDiagram: `┌───────────────────────────────────┐
│ Abstract Class / Interface        │ (What to do - Contract)
└─────────────────┬─────────────────┘
                  │ Implements / Extends
┌─────────────────▼─────────────────┐
│ Subclass Implementation          │ (How to do - Hidden Details)
└───────────────────────────────────┘`,
    compilationFlow: 'Abstract classes compiled to `.class` files, but JVM throws error if code attempts direct instantiation using `new`.',
    memoryRepresentation: 'Abstract class fields and methods loaded to Method Area; instances of concrete subclasses created on Heap.',
    examples: {
      simple: {
        title: 'Abstract Class and Subclass',
        code: `abstract class Bank {
    abstract double getInterestRate();
}

class SBI extends Bank {
    double getInterestRate() { return 6.5; }
}

class HDFC extends Bank {
    double getInterestRate() { return 7.2; }
}

public class AbsDemo {
    public static void main(String[] args) {
        Bank b = new SBI();
        System.out.println("SBI Interest Rate: " + b.getInterestRate() + "%");
    }
}`,
        explanation: 'Bank abstract class defines contract `getInterestRate()`, SBI provides implementation.',
      },
      medium: {
        title: 'Abstract Class with Constructor & Concrete Methods',
        code: `abstract class Database {
    String dbName;
    Database(String name) { this.dbName = name; }
    
    void connect() { System.out.println("Connected to " + dbName); }
    abstract void executeQuery(String query);
}

class MySQL extends Database {
    MySQL() { super("MySQL Server"); }
    void executeQuery(String query) {
        System.out.println("Executing SQL in MySQL: " + query);
    }
}

public class DbDemo {
    public static void main(String[] args) {
        Database db = new MySQL();
        db.connect();
        db.executeQuery("SELECT * FROM users");
    }
}`,
        explanation: 'Mix of concrete methods, constructors, and abstract methods inside Abstract Class.',
      },
      advanced: {
        title: 'Complete Abstraction Layer Design',
        code: `abstract class CloudStorage {
    abstract void uploadFile(String fileName);
    abstract void downloadFile(String fileName);
}

class AWSDrive extends CloudStorage {
    void uploadFile(String fileName) { System.out.println("Uploaded " + fileName + " to AWS S3 Bucket"); }
    void downloadFile(String fileName) { System.out.println("Downloaded " + fileName + " from AWS S3"); }
}

public class CloudTest {
    public static void main(String[] args) {
        CloudStorage storage = new AWSDrive();
        storage.uploadFile("document.pdf");
    }
}`,
        explanation: 'Hides cloud SDK complexities behind high-level CloudStorage abstraction.',
      },
    },
    lineByLineExplanation: [
      { line: 'abstract class Bank', explanation: '`abstract` keyword prevents instantiation of Bank directly.' },
      { line: 'abstract double getInterestRate();', explanation: 'Abstract method declaration without method body (ends with semicolon).' },
    ],
    expectedOutput: `SBI Interest Rate: 6.5%`,
    dryRun: [
      { step: 1, action: 'SBI object created holding Bank reference', variables: {}, output: '' },
      { step: 2, action: 'getInterestRate() returns 6.5', variables: {}, output: 'SBI Interest Rate: 6.5%' },
    ],
    commonMistakes: [
      { mistake: 'Trying to instantiate abstract class (`Bank b = new Bank();`).', fix: 'Abstract classes CANNOT be instantiated directly. Instantiate a concrete subclass instead.' },
    ],
    interviewQuestions: [
      { question: 'Can an abstract class have a constructor?', answer: 'Yes! Abstract class constructors are called when a child class object is instantiated via super().' },
    ],
    practiceQuestions: ['Design an Appliance abstract class with turnOn() abstract method.'],
    assignments: ['Build an Abstraction layer for a Multi-Payment Gateway (Stripe, Razorpay, PayPal).'],
    miniChallenge: {
      title: 'Automobile Abstract Model',
      description: 'Create Vehicle abstract class with startEngine() and stopEngine().',
      hint: 'Implement in ElectricCar and DieselCar.',
    },
    quiz: [
      {
        question: 'Can you create an instance of an abstract class?',
        options: ['Yes', 'No', 'Only if it has no abstract methods', 'Only inside static block'],
        correct: 1,
        explanation: 'Abstract classes cannot be directly instantiated.',
      },
    ],
    analogy: {
      english: 'Abstraction = **Car Accelerator & Steering** 🚗. You push the pedal to move; you don\'t need to know fuel injection mechanics!',
      thanglish: 'Abstraction-nraathu **ATM Machine Screen** 🏧! Money deposit/withdraw panna screen button amukuna podhum! Kulla processor epdi counting pannudhu, cash vault epdi open aagudhunra internal details ungalku thevai illa!',
    },
  },
  {
    id: 7,
    moduleId: 7,
    title: 'Encapsulation',
    category: 'Object-Oriented Programming',
    introduction: 'Encapsulation is the technique of wrapping data (variables) and code (methods) together into a single unit and restricting direct access to object components.',
    definition: 'Encapsulation is data hiding achieved by making fields `private` and exposing public `getter` and `setter` methods.',
    whyThisTopic: 'Protects internal object state from unauthorized modification and ensures data validation.',
    whenToUse: 'Always! Good Java code practice dictates private variables with getter/setter accessors.',
    syntax: `class User {
    // Private data
    private String password;

    // Getter
    public String getPassword() { return "*****"; }

    // Setter with validation
    public void setPassword(String pass) {
        if (pass.length() >= 8) this.password = pass;
    }
}`,
    flowDiagram: `┌──────────────────────────────────────────────┐
│  Encapsulated Class                          │
│   ┌──────────────────────────────────────┐   │
│   │ PRIVATE FIELDS (Data Hidden)         │   │
│   └──────────────────▲───────────────────┘   │
│                      │ Control Access        │
│   ┌──────────────────┴───────────────────┐   │
│   │ PUBLIC GETTERS & SETTERS             │   │
│   └──────────────────────────────────────┘   │
└──────────────────────▲───────────────────────┘
                       │ Safe Interaction
                 External Code`,
    compilationFlow: 'Compiler enforces access modifiers (private, public, protected) at compile-time.',
    memoryRepresentation: 'Fields still exist inside object instance on Heap, but compiler blocks direct symbol dereferencing from outside classes.',
    examples: {
      simple: {
        title: 'Encapsulated Employee Model',
        code: `class Employee {
    private double salary;

    public double getSalary() {
        return salary;
    }

    public void setSalary(double s) {
        if (s > 0) {
            this.salary = s;
        }
    }
}

public class EncapDemo {
    public static void main(String[] args) {
        Employee emp = new Employee();
        emp.setSalary(50000);
        System.out.println("Salary: Rs." + emp.getSalary());
    }
}`,
        explanation: 'Data member `salary` protected behind validation in setter.',
      },
      medium: {
        title: 'Read-Only and Write-Only Properties',
        code: `class Student {
    private final String rollNo = "2025-CS-001"; // Read-Only
    private String email; // Read-Write

    public String getRollNo() { return rollNo; }
    
    public void setEmail(String email) { this.email = email; }
    public String getEmail() { return email; }
}

public class ReadOnlyTest {
    public static void main(String[] args) {
        Student s = new Student();
        System.out.println("Roll No: " + s.getRollNo());
    }
}`,
        explanation: 'Roll number is read-only because it has getter but no setter.',
      },
      advanced: {
        title: 'Secure Banking Encapsulation',
        code: `class SecureAccount {
    private String accountNumber;
    private double balance;

    public SecureAccount(String accNo, double initBalance) {
        this.accountNumber = accNo;
        if(initBalance >= 500) this.balance = initBalance;
    }

    public void withdraw(double amount, String pin) {
        if("1234".equals(pin) && balance >= amount) {
            balance -= amount;
            System.out.println("Withdrawal Successful. Remaining: $" + balance);
        } else {
            System.out.println("Transaction Failed: Invalid PIN or Insufficient Funds!");
        }
    }
}

public class BankEncap {
    public static void main(String[] args) {
        SecureAccount acc = new SecureAccount("ACC789", 2000);
        acc.withdraw(500, "1234");
    }
}`,
        explanation: 'Protects balance from direct illegal modification.',
      },
    },
    lineByLineExplanation: [
      { line: 'private double salary;', explanation: '`private` keyword restricts access exclusively to code inside Employee class.' },
      { line: 'if (s > 0) this.salary = s;', explanation: 'Setter acts as a security guard validating input before mutating state.' },
    ],
    expectedOutput: `Salary: Rs.50000.0`,
    dryRun: [
      { step: 1, action: 'emp object initialized', variables: { salary: 0.0 }, output: '' },
      { step: 2, action: 'setSalary(50000) called, validation passes', variables: { salary: 50000.0 }, output: '' },
    ],
    commonMistakes: [
      { mistake: 'Making fields `public` for convenience.', fix: 'Making fields public breaches encapsulation. Always keep fields private and use methods for access.' },
    ],
    interviewQuestions: [
      { question: 'What is the main benefit of Encapsulation?', answer: 'Data hiding, security, validation control, and flexibility to change internal implementation without breaking client code.' },
    ],
    practiceQuestions: ['Encapsulate a UserProfile class with age, email, and password validation.'],
    assignments: ['Create a fully encapsulated Medical Record System.'],
    miniChallenge: {
      title: 'Smart Wallet Encapsulation',
      description: 'Build a Wallet class with private cash balance and PIN protection.',
      hint: 'Add addFunds() and payBill() with authentication.',
    },
    quiz: [
      {
        question: 'Which access modifier is primarily used to achieve Encapsulation for class variables?',
        options: ['public', 'private', 'protected', 'default'],
        correct: 1,
        explanation: 'Fields are marked `private` so they cannot be accessed directly from outside the class.',
      },
    ],
    analogy: {
      english: 'Encapsulation = **Medical Capsule** 💊. The bitter medicine inside is hidden within the capsule shell.',
      thanglish: 'Encapsulation-nraathu **Capsule Tablet** 💊! Kulla kasappaana marundhu (private data) irukkum, aana veliya outer shell (public methods) thuvaichu irukku! Unagaluku marundhu kedaikkum, aana kasappu theriyaadhu!',
    },
  },
  {
    id: 8,
    moduleId: 7,
    title: 'Interfaces',
    category: 'Object-Oriented Programming',
    introduction: 'An Interface is a 100% abstract blueprint containing static constants and abstract method declarations that classes implement.',
    definition: 'Defined using `interface` keyword and implemented using `implements` keyword. Supports Multiple Inheritance in Java!',
    whyThisTopic: 'Interfaces define clear boundaries and contracts between independent components in decoupled architectures.',
    whenToUse: 'When unrelated classes need to provide common functionality (e.g., Printable interface for Document, Image, Invoice).',
    syntax: `interface Printable {
    void print(); // public abstract by default
}

class Invoice implements Printable {
    public void print() {
        System.out.println("Printing Invoice...");
    }
}`,
    flowDiagram: `┌───────────────────────────────┐
│     interface Printable       │
└───────────────┬───────────────┘
                │ implements
        ┌───────┴───────┐
        ▼               ▼
┌───────────────┐┌───────────────┐
│   Document    ││    Invoice    │
└───────────────┘└───────────────┘`,
    compilationFlow: 'Interfaces compile to `.class` files. All interface fields are implicitly `public static final`.',
    memoryRepresentation: 'Interface type reference holds pointer to concrete implementing class object in Heap.',
    examples: {
      simple: {
        title: 'Basic Interface Implementation',
        code: `interface Animal {
    void sound();
}

class Dog implements Animal {
    public void sound() { System.out.println("Dog barks"); }
}

public class InterDemo {
    public static void main(String[] args) {
        Animal a = new Dog();
        a.sound();
    }
}`,
        explanation: 'Dog implements Animal interface contract.',
      },
      medium: {
        title: 'Multiple Inheritance via Interfaces',
        code: `interface Camera {
    void takePhoto();
}
interface GPS {
    void getCoordinates();
}

class Smartphone implements Camera, GPS {
    public void takePhoto() { System.out.println("Photo Captured!"); }
    public void getCoordinates() { System.out.println("Lat: 13.0827, Long: 80.2707"); }
}

public class MultiInterDemo {
    public static void main(String[] args) {
        Smartphone phone = new Smartphone();
        phone.takePhoto();
        phone.getCoordinates();
    }
}`,
        explanation: 'Smartphone class implementing multiple interfaces, solving multiple inheritance barrier.',
      },
      advanced: {
        title: 'Java 8+ Default and Static Methods in Interfaces',
        code: `interface SmartVehicle {
    void drive();
    
    // Default Method (Java 8+)
    default void gpsNavigation() {
        System.out.println("Standard GPS Route Navigation Activated");
    }

    // Static Method (Java 8+)
    static void serviceCheck() {
        System.out.println("Performing Vehicle Diagnostics");
    }
}

class Tesla implements SmartVehicle {
    public void drive() { System.out.println("Autonomous Driving Enabled"); }
}

public class Java8Inter {
    public static void main(String[] args) {
        SmartVehicle.serviceCheck();
        Tesla t = new Tesla();
        t.drive();
        t.gpsNavigation();
    }
}`,
        explanation: 'Demonstrates modern Java 8+ features inside interfaces.',
      },
    },
    lineByLineExplanation: [
      { line: 'class Smartphone implements Camera, GPS', explanation: 'Class can implement multiple comma-separated interfaces.' },
      { line: 'public void takePhoto()', explanation: 'Methods implemented from interfaces MUST be marked `public` explicitly.' },
    ],
    expectedOutput: `Photo Captured!\nLat: 13.0827, Long: 80.2707`,
    dryRun: [
      { step: 1, action: 'Smartphone object created', variables: {}, output: '' },
      { step: 2, action: 'takePhoto() executed', variables: {}, output: 'Photo Captured!' },
    ],
    commonMistakes: [
      { mistake: 'Forgetting `public` keyword when implementing interface method in concrete class.', fix: 'Interface methods are `public` by default; reducing access visibility in implementing class causes compile error.' },
    ],
    interviewQuestions: [
      { question: 'What is the difference between Abstract Class and Interface in Java?', answer: 'Abstract classes can have instance variables and constructors; interfaces have only static final constants. Classes can extend only 1 abstract class but implement multiple interfaces.' },
    ],
    practiceQuestions: ['Create a Drawable interface implemented by Circle and Rectangle.'],
    assignments: ['Design a Plugin architecture using Interfaces.'],
    miniChallenge: {
      title: 'Smart Home Contract Interface',
      description: 'Define Switchable interface with turnOn() and turnOff(). Implement in Fan and TubeLight.',
      hint: 'Use interface reference array to turn on all appliances.',
    },
    quiz: [
      {
        question: 'Can a class implement more than one interface in Java?',
        options: ['Yes', 'No', 'Only up to 2 interfaces', 'Only if interfaces are empty'],
        correct: 0,
        explanation: 'Java supports multiple inheritance through interfaces.',
      },
    ],
    analogy: {
      english: 'Interface = **TV Remote Rules / Wall Socket** 🔌. Wall socket defines holes (contract); any plug (TV, Charger, Fridge) that fits can draw power!',
      thanglish: 'Interface-nraathu **Switch Board Plug Socket** 🔌! Plug-la 3-pins irukanoom nraathu Interface Contract rule. Antha 3-pin plug irundha TV, Fridge, Iron box epo vena lum maattikalaam (Implementation)!',
    },
  },
  {
    id: 9,
    moduleId: 7,
    title: 'Packages',
    category: 'Object-Oriented Programming',
    introduction: 'A Package is a container/folder used to group related classes, interfaces, and sub-packages together in Java.',
    definition: 'Declared using `package` keyword at the top of Java file. Helps prevent naming collisions and controls class visibility.',
    whyThisTopic: 'Keeps large projects organized into modular namespaces (e.g. `com.company.project.model`, `com.company.project.service`).',
    whenToUse: 'Every real-world project should use packages to structure source code files.',
    syntax: `// Package declaration
package com.javaverse.models;

// Import statement
import java.util.List;

public class User {
    // Code
}`,
    flowDiagram: `┌──────────────────────────────────────────────┐
│           src/ (Root Directory)              │
│  └── com/                                    │
│      └── javaverse/                          │
│          ├── models/                         │
│          │   └── User.java                   │
│          └── services/                       │
│              └── UserService.java            │
└──────────────────────────────────────────────┘`,
    compilationFlow: '`javac -d . User.java` creates directory structure automatically based on package statement.',
    memoryRepresentation: 'Fully Qualified Class Name (FQCN) e.g. `com.javaverse.models.User` used by JVM ClassLoader.',
    examples: {
      simple: {
        title: 'Built-in vs Custom Package Import',
        code: `// Importing built-in utility package
import java.util.Scanner;
import java.util.Date;

public class PkgDemo {
    public static void main(String[] args) {
        Date d = new Date();
        System.out.println("Current Date & Time: " + d);
    }
}`,
        explanation: 'Imports standard JDK package classes `java.util.Date`.',
      },
      medium: {
        title: 'Using Sub-Packages and Wildcards',
        code: `import java.util.*; // Imports all classes in java.util package

public class WildcardDemo {
    public static void main(String[] args) {
        List<String> items = new ArrayList<>();
        items.add("Java");
        items.add("Python");
        System.out.println("Languages: " + items);
    }
}`,
        explanation: 'Demonstrates wildcard import `java.util.*`.',
      },
      advanced: {
        title: 'Package Access Control (Protected and Default)',
        code: `/* 
  File 1: com/app/security/AccessHelper.java
  package com.app.security;
  public class AccessHelper {
      protected static void logSecurityEvent() {
          System.out.println("Security Log Recorded");
      }
  }
*/

public class AccessTest {
    public static void main(String[] args) {
        System.out.println("Package structure controls modular architecture.");
    }
}`,
        explanation: 'Demonstrates package encapsulation and protected modifier semantics across package boundaries.',
      },
    },
    lineByLineExplanation: [
      { line: 'import java.util.*;', explanation: 'Wildcard import brings all public classes from `java.util` into current namespace.' },
    ],
    expectedOutput: `Languages: [Java, Python]`,
    dryRun: [
      { step: 1, action: 'Date class loaded from java.util package', variables: {}, output: '' },
    ],
    commonMistakes: [
      { mistake: 'Placing package statement below import statements.', fix: '`package` statement MUST be the first non-comment line in a Java source file.' },
    ],
    interviewQuestions: [
      { question: 'What is `java.lang` package?', answer: 'It is the default package automatically imported in every Java program (contains String, System, Math, Object, etc.).' },
    ],
    practiceQuestions: ['Create a package structure for a College Management System.'],
    assignments: ['Organize an E-commerce application into controller, model, service, and repository packages.'],
    miniChallenge: {
      title: 'Namespace Resolver',
      description: 'Create two classes with the exact same name `Date` in two custom packages and resolve conflict in main using FQCN.',
      hint: 'Use full path `com.pkg1.Date` and `com.pkg2.Date`.',
    },
    quiz: [
      {
        question: 'Which package is imported by default in all Java programs?',
        options: ['java.util', 'java.io', 'java.lang', 'java.net'],
        correct: 2,
        explanation: '`java.lang` package is automatically imported into every Java program.',
      },
    ],
    analogy: {
      english: 'Package = **Folder / Zip Container** 📁. Storing files in specific folders (Music, Photos, Work) keeps your desktop clean!',
      thanglish: 'Package-nraathu **Phone Gallery Folders** 📁! WhatsApp Images, Camera Photos, Downloads-nu thani thani folder-la vaacha dhaan confuse aagathau! Adhu mari Java classes-a folder-la pirichu vaikiradhu thaan Package!',
    },
  },
  {
    id: 10,
    moduleId: 7,
    title: 'OOP Design Principles',
    category: 'Object-Oriented Programming',
    introduction: 'OOP Design Principles (SOLID) are a set of best practice guidelines for designing scalable, maintainable, and robust object-oriented software systems.',
    definition: 'SOLID stands for: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion principles.',
    whyThisTopic: 'Mastering design principles elevates a beginner programmer to a Senior Software Architect.',
    whenToUse: 'In enterprise application development, architecture design, and code refactoring.',
    syntax: `// Single Responsibility Principle (SRP)
class InvoicePrinter {
    void print(Invoice inv) { /* printing logic */ }
}
class InvoiceRepository {
    void saveToDb(Invoice inv) { /* DB logic */ }
}`,
    flowDiagram: `┌──────────────────────────────────────────────┐
│             SOLID Principles                 │
├─────┬─────┬─────┬─────┬──────────────────────┤
│  S  │  O  │  L  │  I  │  D                   │
│ Single│Open/│Liskov│Interface│Dependency      │
│ Resp.│Closed│Subst.│Segreg.│Inversion         │
└─────┴─────┴─────┴─────┴──────────────────────┘`,
    compilationFlow: 'SOLID principles guide class hierarchy and dependencies at architectural design level.',
    memoryRepresentation: 'Promotes decoupled references enabling easy dependency injection at runtime.',
    examples: {
      simple: {
        title: 'Single Responsibility Principle (SRP)',
        code: `class User {
    String name;
    User(String n) { this.name = n; }
}

// Separate Responsibility for Saving
class UserRepository {
    void save(User u) {
        System.out.println("Saved " + u.name + " to Database");
    }
}

public class SrpDemo {
    public static void main(String[] args) {
        User u = new User("Rahul");
        UserRepository repo = new UserRepository();
        repo.save(u);
    }
}`,
        explanation: 'Each class has one responsibility: User holds state, UserRepository handles DB.',
      },
      medium: {
        title: 'Open/Closed Principle (OCP)',
        code: `interface DiscountStrategy {
    double applyDiscount(double price);
}

class RegularDiscount implements DiscountStrategy {
    public double applyDiscount(double price) { return price * 0.90; }
}

class FestivalDiscount implements DiscountStrategy {
    public double applyDiscount(double price) { return price * 0.70; }
}

public class OcpDemo {
    public static void main(String[] args) {
        DiscountStrategy festival = new FestivalDiscount();
        System.out.println("Festival Price: $" + festival.applyDiscount(1000));
    }
}`,
        explanation: 'Open for extension (new discounts), closed for modification.',
      },
      advanced: {
        title: 'Dependency Inversion Principle (DIP)',
        code: `interface MessageService {
    void sendMessage(String msg);
}

class EmailService implements MessageService {
    public void sendMessage(String msg) { System.out.println("Email Sent: " + msg); }
}

class NotificationManager {
    private MessageService service;
    
    // Dependency Injection via constructor
    NotificationManager(MessageService service) {
        this.service = service;
    }

    void notifyClient(String msg) {
        service.sendMessage(msg);
    }
}

public class DipDemo {
    public static void main(String[] args) {
        NotificationManager manager = new NotificationManager(new EmailService());
        manager.notifyClient("Welcome to JavaVerse!");
    }
}`,
        explanation: 'High-level class depends on abstraction (`MessageService`), not concrete class (`EmailService`).',
      },
    },
    lineByLineExplanation: [
      { line: 'NotificationManager(MessageService service)', explanation: 'Depends on interface abstraction achieving Loose Coupling.' },
    ],
    expectedOutput: `Festival Price: $700.0\nEmail Sent: Welcome to JavaVerse!`,
    dryRun: [
      { step: 1, action: 'EmailService injected into NotificationManager', variables: {}, output: '' },
      { step: 2, action: 'notifyClient calls sendMessage()', variables: {}, output: 'Email Sent: Welcome to JavaVerse!' },
    ],
    commonMistakes: [
      { mistake: 'Creating monolithic "God Classes" that handle UI, DB logic, business rules, and logging altogether.', fix: 'Refactor code to obey Single Responsibility Principle.' },
    ],
    interviewQuestions: [
      { question: 'What is SOLID in Java design?', answer: 'SOLID is an acronym for five design principles that make software designs more understandable, flexible, and maintainable.' },
    ],
    practiceQuestions: ['Refactor a messy single-class shopping system into SRP compliant classes.'],
    assignments: ['Design an extensible Payment Engine utilizing SOLID design principles.'],
    miniChallenge: {
      title: 'SOLID Refactoring Challenge',
      description: 'Separate notification, database, and authentication operations from a single UserSystem class into SOLID components.',
      hint: 'Use interfaces and separate service classes.',
    },
    quiz: [
      {
        question: 'What does the "S" in SOLID stand for?',
        options: [
          'Single Responsibility Principle',
          'Static Binding Principle',
          'Service Architecture Principle',
          'Sequential Execution Principle',
        ],
        correct: 0,
        explanation: 'S stands for Single Responsibility Principle.',
      },
    ],
    analogy: {
      english: 'SOLID Principles = **Modular Building Blocks / Lego** 🧱. Each Lego piece has one role and snaps together without gluing!',
      thanglish: 'SOLID Principles-nraathu **Hospital Multi-Specialist Doctors** 👨‍⚕️! Cardialogist irudhayathuku mattum, Dentist paluku mattum! Oru single doctor-ae ella surgery-um panna thunivadhillai. Software-layum oru class thaan ella job-um seiya koodaadhu!',
    },
  },
];

export default module7;
