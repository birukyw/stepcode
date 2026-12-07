import b1 from './j1.6.1.md?raw';
import b2 from './j1.6.2.md?raw';
import b3 from './j1.6.3.md?raw';
import b4 from './j1.6.4.md?raw';
import b5 from './j1.6.5.md?raw';
import b6 from './j1.6.6.md?raw';
import projectBody from './project.md?raw';

export default {
  lessons: {
    'j1.6.1': {
      body: b1,
      starter: {
        java: `// ==> Main.java
public class Main {
    public static void main(String[] args) {
        Dog rex = new Dog();
        rex.name = "Rex";
        rex.age = 3;
        rex.bark();

        Dog other = rex;
        other.age = 10;
        System.out.println(rex.age);
    }
}

// ==> Dog.java
public class Dog {
    String name;
    int age;

    void bark() {
        System.out.println(name + " says woof!");
    }
}
`,
      },
    },
    'j1.6.2': {
      body: b2,
      starter: {
        java: `class Pizza {
    String size;
    String topping;

    Pizza(String size, String topping) {
        this.size = size;
        this.topping = topping;
    }

    Pizza() {
        this("medium", "cheese");
    }

    void describe() {
        System.out.println(size + " " + topping);
    }
}

public class Main {
    public static void main(String[] args) {
        new Pizza("large", "mushroom").describe();
        new Pizza().describe();
    }
}
`,
      },
    },
    'j1.6.3': {
      body: b3,
      starter: {
        java: `class Account {
    private double balance;

    void deposit(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("deposit must be positive");
        }
        balance += amount;
    }

    double getBalance() {
        return balance;
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Account();
        a.deposit(50);
        System.out.println(a.getBalance());
        // a.balance = -5000;   // try removing the // : it will not compile
    }
}
`,
      },
    },
    'j1.6.4': {
      body: b4,
      starter: {
        java: `class Student {
    static int enrolled = 0;
    String name;

    Student(String name) {
        this.name = name;
        enrolled++;
    }

    static String letter(int percent) {
        return percent >= 90 ? "A" : percent >= 75 ? "B" : "C";
    }
}

public class Main {
    public static void main(String[] args) {
        new Student("Ada");
        new Student("Bo");
        System.out.println(Student.enrolled);
        System.out.println(Student.letter(82));
    }
}
`,
      },
    },
    'j1.6.5': {
      body: b5,
      starter: {
        java: `import java.util.Objects;

class Point {
    private final int x;
    private final int y;

    Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Point other = (Point) o;
        return x == other.x && y == other.y;
    }

    @Override
    public int hashCode() {
        return Objects.hash(x, y);
    }

    @Override
    public String toString() {
        return "(" + x + ", " + y + ")";
    }
}

public class Main {
    public static void main(String[] args) {
        Point a = new Point(3, 4);
        Point b = new Point(3, 4);
        System.out.println(a + " " + (a == b) + " " + a.equals(b));
    }
}
`,
      },
    },
    'j1.6.6': {
      body: b6,
      starter: {
        java: `record Point(int x, int y) {
}

public class Main {
    public static void main(String[] args) {
        Point p = new Point(3, 4);
        System.out.println(p + " " + p.x());
        String name = null;
        System.out.println("quit".equals(name));
        System.out.println(name.length()); // crashes on purpose: read the message
    }
}
`,
      },
    },
  },

  quiz: {
    pass: 0.7,
    questions: [
      {
        q: 'What is the difference between a class and an object?',
        options: ['There is none', 'A class is a blueprint; an object is one thing built from it', 'An object is a blueprint; a class is built from it', 'Classes hold data, objects hold methods'],
        answer: 1,
        explain: 'One class can produce many objects, each with its own field values.',
      },
      {
        q: 'What does this print?',
        code: 'Dog a = new Dog("Rex");\nDog b = a;\nb.name = "Max";\nSystem.out.println(a.name);',
        options: ['Rex', 'Max', 'null', 'It does not compile'],
        answer: 1,
        explain: '`b = a` copies the reference, so both variables refer to the same Dog.',
      },
      {
        q: 'What is wrong with this constructor?',
        code: 'Dog(String name) {\n    name = name;\n}',
        options: ['Nothing', 'It assigns the parameter to itself; the field stays null', 'Constructors cannot take parameters', 'It needs a return type'],
        answer: 1,
        explain: 'Inside the constructor, `name` means the parameter. Write `this.name = name;`.',
      },
      {
        q: 'A class has only the constructor `Dog(String name)`. What happens with `new Dog()`?',
        options: ['It creates a Dog with a null name', 'Compile error: no matching constructor', 'It creates a Dog named "Dog"', 'Runtime error'],
        answer: 1,
        explain: 'Writing any constructor removes the free no-argument one.',
      },
      {
        q: 'Why make fields private?',
        options: ['It makes the program faster', 'So the class can enforce its rules: outside code must go through its methods', 'Private fields use less memory', 'Java requires it'],
        answer: 1,
        explain: 'Encapsulation lets the class guarantee its invariants, such as a balance that is never negative.',
      },
      {
        q: 'What does this error mean: "non-static variable name cannot be referenced from a static context"?',
        options: ['The variable is misspelled', 'A static method tried to use an instance field without an object', 'The field must be public', 'static fields cannot be Strings'],
        answer: 1,
        explain: 'A static method has no `this`. Create an object, or pass one in.',
      },
      {
        q: 'How many copies of a static field exist when 10 objects of the class have been created?',
        options: ['10', '1', '11', '0'],
        answer: 1,
        explain: 'A static field belongs to the class and is shared by every object.',
      },
      {
        q: 'Why must equals take an Object parameter?',
        options: ['Style only', 'To override the inherited equals(Object); any other type creates an overload that collections ignore', 'Object is faster', 'So it can compare with null'],
        answer: 1,
        explain: 'Collections call equals(Object). With equals(Point) you only add an overload, and @Override would flag it.',
      },
      {
        q: 'You override equals but not hashCode. What can go wrong?',
        options: ['Nothing', 'Hash-based collections like HashSet may not find equal objects', 'The program will not compile', 'toString stops working'],
        answer: 1,
        explain: 'Equal objects must have equal hash codes, or HashSet and HashMap look in the wrong place.',
      },
      {
        q: 'Which of these does `record Point(int x, int y) {}` NOT give you?',
        options: ['An accessor x()', 'equals and hashCode', 'A setter setX(int)', 'A toString'],
        answer: 2,
        explain: 'Records are immutable: their fields are final and there are no setters.',
      },
    ],
  },

  project: {
    title: 'Library Desk',
    body: projectBody,
    starter: {
      java: `import java.util.Objects;

record Book(String isbn, String title, String author) {
    // Add a compact constructor: reject nulls (Objects.requireNonNull)
    // and a blank isbn (IllegalArgumentException).
}

class Member {
    // private fields: a static counter for the next id, the id, the name, the borrowed count

    Member(String name) {
    }

    int getId() {
        return 0;
    }

    String getName() {
        return "";
    }

    int getBorrowedCount() {
        return 0;
    }

    boolean canBorrow() {
        return false;
    }

    void recordBorrow() {
    }

    void recordReturn() {
    }

    // override toString to return "#1 Ada"
}

class Library {
    private final Book[] books = new Book[50];
    private final Member[] borrowers = new Member[50];
    private int count = 0;

    boolean addBook(Book book) {
        return false;
    }

    Book findByIsbn(String isbn) {
        return null;
    }

    boolean borrow(String isbn, Member member) {
        return false;
    }

    boolean giveBack(String isbn) {
        return false;
    }

    int available() {
        return 0;
    }

    String status(String isbn) {
        return "";
    }
}

public class Main {
    public static void main(String[] args) {
        Library lib = new Library();
        lib.addBook(new Book("978-0441013593", "Dune", "Frank Herbert"));
        lib.addBook(new Book("978-0141439518", "Emma", "Jane Austen"));
        lib.addBook(new Book("978-0441569595", "Neuromancer", "William Gibson"));
        Member ada = new Member("Ada");
        Member bo = new Member("Bo");
        System.out.println(ada + ", " + bo);
        System.out.println(lib.borrow("978-0441013593", ada));
        System.out.println(lib.borrow("978-0441013593", bo));
        System.out.println(lib.status("978-0441013593"));
        System.out.println(lib.findByIsbn("978-0141439518"));
        System.out.println("available: " + lib.available());
        lib.giveBack("978-0441013593");
        System.out.println(lib.status("978-0441013593") + ", available: " + lib.available());
    }
}
`,
    },
    checks: `check("Book is a record with equality by data", () -> new Book("111", "Dune", "Herbert").equals(new Book("111", "Dune", "Herbert")) && new Book("111", "Dune", "Herbert").title().equals("Dune"), "record Book(String isbn, String title, String author)");
check("Book rejects null fields", () -> { try { new Book("1", null, "x"); return false; } catch (NullPointerException e) { return true; } }, "Objects.requireNonNull in the compact constructor");
check("Book rejects a blank isbn", () -> { try { new Book("  ", "t", "a"); return false; } catch (IllegalArgumentException e) { return true; } }, "throw an IllegalArgumentException if isbn.isBlank()");
Member ada = new Member("Ada");
Member bo = new Member("Bo");
check("members get consecutive ids", () -> bo.getId() == ada.getId() + 1 && ada.getId() >= 1, "a private static counter, incremented in the constructor");
check("Member getters and toString", () -> ada.getName().equals("Ada") && ada.toString().equals("#" + ada.getId() + " Ada"), "toString returns \\"#\\" + id + \\" \\" + name");
check("Member rejects a null name", () -> { try { new Member(null); return false; } catch (NullPointerException e) { return true; } }, "Objects.requireNonNull(name, ...)");
Library lib = new Library();
boolean added1 = lib.addBook(new Book("A1", "Dune", "Herbert"));
boolean added2 = lib.addBook(new Book("B2", "Emma", "Austen"));
boolean addedDup = lib.addBook(new Book("A1", "Dune again", "Someone"));
check("addBook refuses a duplicate isbn", () -> added1 && added2 && !addedDup && lib.available() == 2, "look the isbn up before adding");
check("findByIsbn", () -> lib.findByIsbn("B2") != null && lib.findByIsbn("B2").title().equals("Emma") && lib.findByIsbn("ZZ") == null, "return null when there is no such book");
boolean b1 = lib.borrow("A1", ada);
check("borrow a book", () -> b1 && lib.status("A1").equals("borrowed by Ada") && lib.available() == 1 && ada.getBorrowedCount() == 1, "store the member in borrowers[i] and call recordBorrow()");
check("borrow fails when out or unknown", () -> !lib.borrow("A1", bo) && !lib.borrow("NOPE", bo) && bo.getBorrowedCount() == 0, "guard clauses before changing anything");
check("status of an available or unknown book", () -> lib.status("B2").equals("available") && lib.status("XX").equals("unknown"), "\\"available\\", \\"borrowed by NAME\\" or \\"unknown\\"");
boolean back = lib.giveBack("A1");
check("giveBack", () -> back && lib.status("A1").equals("available") && ada.getBorrowedCount() == 0 && lib.available() == 2 && !lib.giveBack("A1") && !lib.giveBack("NOPE"), "clear borrowers[i] and call recordReturn(); false if the book is not out");
Library big = new Library();
for (int i = 0; i < 5; i++) big.addBook(new Book("X" + i, "Book " + i, "Anon"));
Member cy = new Member("Cy");
boolean threeOk = big.borrow("X0", cy) && big.borrow("X1", cy) && big.borrow("X2", cy);
boolean fourth = big.borrow("X3", cy);
check("a member can hold at most 3 books", () -> threeOk && !fourth && cy.getBorrowedCount() == 3 && !cy.canBorrow(), "check member.canBorrow() before lending");
big.giveBack("X1");
check("returning one allows another", () -> cy.canBorrow() && big.borrow("X3", cy), "recordReturn lowers the count");`,
  },
};
