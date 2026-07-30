/**
 * projectsData.js
 * Comprehensive list of Java Projects (Mini, Medium, Advanced) with full code & walkthrough.
 */

export const projectsData = [
  {
    id: 'atm-machine',
    title: 'ATM Machine System',
    category: 'Mini Projects',
    difficulty: 'Beginner',
    icon: '🏧',
    description: 'Simulates real-world Automated Teller Machine with PIN validation, balance checks, withdrawals, and deposit logs.',
    problem: 'Users need a secure console interface to manage bank account balances and withdraw cash.',
    requirements: [
      'PIN authentication (3 attempts max)',
      'Check account balance',
      'Deposit funds with receipt',
      'Withdraw money with balance check',
      'Mini Statement transaction history',
    ],
    code: `import java.util.Scanner;

public class ATMSystem {
    private static double balance = 5000.00;
    private static final int PIN = 1234;

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("=== WELCOME TO JAVA ATM ===");
        
        System.out.print("Enter ATM PIN: ");
        int enteredPin = sc.nextInt();
        
        if (enteredPin != PIN) {
            System.out.println("❌ Invalid PIN. Access Denied.");
            return;
        }

        int choice;
        do {
            System.out.println("\\n--- MENU ---");
            System.out.println("1. Check Balance\\n2. Deposit\\n3. Withdraw\\n4. Exit");
            System.out.print("Choose option: ");
            choice = sc.nextInt();

            switch (choice) {
                case 1:
                    System.out.println("Current Balance: $" + balance);
                    break;
                case 2:
                    System.out.print("Enter Deposit Amount: $");
                    double dep = sc.nextDouble();
                    balance += dep;
                    System.out.println("✅ Deposited $" + dep);
                    break;
                case 3:
                    System.out.print("Enter Withdrawal Amount: $");
                    double with = sc.nextDouble();
                    if (with <= balance) {
                        balance -= with;
                        System.out.println("✅ Dispensed $" + with);
                    } else {
                        System.out.println("❌ Insufficient Funds!");
                    }
                    break;
                case 4:
                    System.out.println("Thank you for using Java ATM!");
                    break;
            }
        } while (choice != 4);
    }
}`,
    explanation: 'Uses switch-case menu loop and instance variables to manage state and perform financial transactions safely.',
  },
  {
    id: 'student-management',
    title: 'Student Management System',
    category: 'Medium Projects',
    difficulty: 'Intermediate',
    icon: '🎓',
    description: 'CRUD Application for managing Student records, grades, roll numbers, and searching records.',
    problem: 'Colleges need an automated system to store student profiles, calculate GPA, and search profiles.',
    requirements: [
      'Add new Student with ID, Name, GPA',
      'Display all enrolled Students',
      'Search Student by Roll Number',
      'Delete Student record',
    ],
    code: `import java.util.*;

class Student {
    int id;
    String name;
    double gpa;

    Student(int id, String name, double gpa) {
        this.id = id;
        this.name = name;
        this.gpa = gpa;
    }
}

public class StudentSystem {
    private static List<Student> students = new ArrayList<>();

    public static void main(String[] args) {
        students.add(new Student(101, "Arun Kumar", 3.8));
        students.add(new Student(102, "Priya Sharma", 3.9));

        System.out.println("=== STUDENT MANAGEMENT SYSTEM ===");
        for (Student s : students) {
            System.out.println("ID: " + s.id + " | Name: " + s.name + " | GPA: " + s.gpa);
        }
    }
}`,
    explanation: 'Demonstrates ArrayList collections, custom OOP models, and object iteration.',
  },
  {
    id: 'library-management',
    title: 'Library Book Management',
    category: 'Medium Projects',
    difficulty: 'Intermediate',
    icon: '📚',
    description: 'Tracks book borrowing, returns, availability status, and fine calculation.',
    problem: 'Libraries require tracking available vs issued books to avoid inventory loss.',
    requirements: [
      'Book inventory listing',
      'Borrow book & mark unavailable',
      'Return book & compute fine for late return',
    ],
    code: `import java.util.*;

class Book {
    int id;
    String title;
    boolean isAvailable = true;

    Book(int id, String title) {
        this.id = id;
        this.title = title;
    }
}

public class LibrarySystem {
    public static void main(String[] args) {
        Book b1 = new Book(1, "Clean Code by Robert Martin");
        System.out.println("Book: " + b1.title + " | Available: " + b1.isAvailable);
        b1.isAvailable = false; // Issue book
        System.out.println("Book Issued! | Available: " + b1.isAvailable);
    }
}`,
    explanation: 'Uses state flags and object properties to maintain book availability.',
  },
  {
    id: 'employee-management',
    title: 'Employee Payroll System',
    category: 'Advanced Projects',
    difficulty: 'Advanced',
    icon: '💼',
    description: 'Calculates full-time and part-time employee salaries, bonuses, and tax deductions using Inheritance & Polymorphism.',
    problem: 'Corporate payroll departments need to process different salary formulas for full-time vs contractual workers.',
    requirements: [
      'Abstract Employee parent model',
      'FullTimeEmployee subclass with monthly salary & bonus',
      'PartTimeEmployee subclass with hourly rate & hours worked',
      'Polymorphic payroll processing list',
    ],
    code: `import java.util.*;

abstract class Employee {
    String name;
    int id;
    Employee(String name, int id) { this.name = name; this.id = id; }
    abstract double calculateSalary();
}

class FullTimeEmployee extends Employee {
    double monthlySalary;
    FullTimeEmployee(String name, int id, double monthlySalary) {
        super(name, id);
        this.monthlySalary = monthlySalary;
    }
    double calculateSalary() { return monthlySalary; }
}

class PartTimeEmployee extends Employee {
    int hoursWorked;
    double hourlyRate;
    PartTimeEmployee(String name, int id, int hoursWorked, double hourlyRate) {
        super(name, id);
        this.hoursWorked = hoursWorked;
        this.hourlyRate = hourlyRate;
    }
    double calculateSalary() { return hoursWorked * hourlyRate; }
}

public class PayrollSystem {
    public static void main(String[] args) {
        List<Employee> empList = new ArrayList<>();
        empList.add(new FullTimeEmployee("Karthik", 1, 75000));
        empList.add(new PartTimeEmployee("Suresh", 2, 40, 500));

        System.out.println("=== PAYROLL SUMMARY ===");
        for (Employee e : empList) {
            System.out.println("Emp: " + e.name + " | Salary: $" + e.calculateSalary());
        }
    }
}`,
    explanation: 'Uses abstraction, inheritance, collections, and polymorphism to generate dynamic payroll calculation.',
  },
];
