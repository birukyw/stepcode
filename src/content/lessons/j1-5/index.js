import b1 from './j1.5.1.md?raw';
import b2 from './j1.5.2.md?raw';
import b3 from './j1.5.3.md?raw';
import b4 from './j1.5.4.md?raw';
import b5 from './j1.5.5.md?raw';
import projectBody from './project.md?raw';

export default {
  lessons: {
    'j1.5.1': {
      body: b1,
      starter: {
        java: `public class Main {
    static void row(char symbol, int count) {
        for (int i = 0; i < count; i++) {
            System.out.print(symbol);
        }
        System.out.println();
    }

    static void greet(String name) {
        System.out.println("Hello, " + name + "!");
    }

    public static void main(String[] args) {
        row('=', 12);
        greet("Ada");
        greet("Linus");
        row('=', 12);
    }
}
`,
      },
    },
    'j1.5.2': {
      body: b2,
      starter: {
        java: `public class Main {
    static int square(int x) {
        return x * x;
    }

    static boolean isEven(int n) {
        return n % 2 == 0;
    }

    static void addTen(int n) {
        n = n + 10;
    }

    public static void main(String[] args) {
        System.out.println(square(3) + square(4));
        System.out.println(isEven(7));
        int score = 5;
        addTen(score);
        System.out.println(score);
    }
}
`,
      },
    },
    'j1.5.3': {
      body: b3,
      starter: {
        java: `public class Main {
    static final double TAX_RATE = 0.15;
    static int visits = 0;

    static double area(double radius) {
        return Math.PI * radius * radius;
    }

    static double area(double width, double height) {
        return width * height;
    }

    static void visit() {
        visits++;
        System.out.println("visits: " + visits);
    }

    public static void main(String[] args) {
        System.out.printf("%.2f%n", area(1.0));
        System.out.println(area(3.0, 4.0));
        visit();
        visit();
    }
}
`,
      },
    },
    'j1.5.4': {
      body: b4,
      starter: {
        java: `public class Main {
    static long factorial(int n) {
        if (n <= 1) {
            return 1;
        }
        return n * factorial(n - 1);
    }

    static String reverse(String s) {
        if (s.isEmpty()) {
            return "";
        }
        return reverse(s.substring(1)) + s.charAt(0);
    }

    public static void main(String[] args) {
        System.out.println(factorial(5));
        System.out.println(reverse("stressed"));
    }
}
`,
      },
    },
    'j1.5.5': {
      body: b5,
      starter: {
        java: `public class Main {
    static int passed = 0, failed = 0;

    static void check(String name, int actual, int expected) {
        if (actual == expected) {
            passed++;
        } else {
            failed++;
            System.out.println("FAIL " + name + ": expected " + expected + ", got " + actual);
        }
    }

    static int clamp(int value, int low, int high) {
        return Math.max(low, Math.min(value, high));
    }

    public static void main(String[] args) {
        check("inside", clamp(5, 0, 10), 5);
        check("below", clamp(-3, 0, 10), 0);
        check("above", clamp(42, 0, 10), 10);
        System.out.println(passed + " passed, " + failed + " failed");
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
        q: 'Where must a method be defined?',
        options: ['Inside main', 'Inside the class, outside other methods', 'Anywhere, even outside the class', 'In a separate file'],
        answer: 1,
        explain: 'Methods sit side by side inside the class. Defining one inside main is a compile error.',
      },
      {
        q: 'What is the difference between a parameter and an argument?',
        options: ['There is none', 'A parameter is declared in the method header; an argument is the value passed in a call', 'Arguments are only for main', 'Parameters are always ints'],
        answer: 1,
        explain: 'In `static void stars(int count)` and the call `stars(7)`, count is the parameter and 7 is the argument.',
      },
      {
        q: 'What does this print?',
        code: 'static void addOne(int n) {\n    n++;\n}\n// in main:\nint k = 5;\naddOne(k);\nSystem.out.println(k);',
        options: ['6', '5', '0', 'It does not compile'],
        answer: 1,
        explain: 'Java passes a copy of the value. Changing the copy does not affect k.',
      },
      {
        q: 'What does this print?',
        code: 'static void zero(int[] a) {\n    a[0] = 0;\n}\n// in main:\nint[] k = {5, 6};\nzero(k);\nSystem.out.println(k[0]);',
        options: ['5', '0', '6', 'It does not compile'],
        answer: 1,
        explain: 'The method gets a copy of the reference, which points at the same array, so it can change its boxes.',
      },
      {
        q: 'What does "missing return statement" mean?',
        options: ['The method has no body', 'Some path through a non-void method can reach the end without returning', 'return is misspelled', 'A void method returns a value'],
        answer: 1,
        explain: 'Every possible path of a method with a return type must end in a return.',
      },
      {
        q: 'Which pair of methods is NOT a valid overload?',
        options: ['f(int) and f(double)', 'f(int) and f(int, int)', 'int f(int) and double f(int)', 'f(String) and f(int)'],
        answer: 2,
        explain: 'Overloads must differ in their parameter lists. A different return type alone is not enough.',
      },
      {
        q: 'Why can this not compile?',
        code: 'for (int i = 0; i < 3; i++) {\n    int sq = i * i;\n}\nSystem.out.println(sq);',
        options: ['sq is out of scope after the loop', 'i * i is not an int', 'println cannot print ints', 'The loop never runs'],
        answer: 0,
        explain: 'A variable exists only until the end of the block it was declared in.',
      },
      {
        q: 'What are the two parts every recursive method needs?',
        options: ['A loop and a counter', 'A base case and a recursive case that moves towards it', 'Two parameters', 'A static field and a return'],
        answer: 1,
        explain: 'The base case stops the recursion; the recursive case solves a smaller version of the problem.',
      },
      {
        q: 'What usually causes a StackOverflowError?',
        options: ['Too many variables', 'Recursion that never reaches its base case', 'An array that is too big', 'Dividing by zero'],
        answer: 1,
        explain: 'Each call adds a frame to the call stack. Endless recursion piles up frames until the stack runs out.',
      },
      {
        q: 'Why are edge cases worth testing?',
        options: ['They are the most common inputs', 'Bugs tend to hide at the edges: empty, zero, one item, boundaries, ties', 'Java requires it', 'They make programs faster'],
        answer: 1,
        explain: 'Code that works on normal inputs often breaks on an empty list, a zero, or an exact boundary.',
      },
    ],
  },

  project: {
    title: 'Password Guard',
    body: projectBody,
    interactive: true,
    stdin: 'abc\nSummer2024\nC0ffee&Cream!\nMyPassword123!\nquit\n',
    starter: {
      java: `import java.util.Scanner;

public class Main {
    static boolean hasUpper(String s) {
        return false; // replace with the real check
    }

    static boolean hasLower(String s) {
        return false;
    }

    static boolean hasDigit(String s) {
        return false;
    }

    static boolean hasSymbol(String s) {
        return false;
    }

    static int strength(String pw) {
        return 0;
    }

    static String rating(int strength) {
        return "";
    }

    static String mask(String pw, int visible) {
        return pw;
    }

    static String mask(String pw) {
        return pw;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        // Read lines until "quit" or the end of the input,
        // print mask(pw) + ": " + rating + " (" + strength + "/6)" for each,
        // then print "Stay safe!".
    }
}
`,
    },
    checks: `check("hasUpper", () -> Main.hasUpper("abC") && !Main.hasUpper("abc") && !Main.hasUpper(""), "true only if a capital letter appears");
check("hasLower", () -> Main.hasLower("ABc") && !Main.hasLower("ABC1"), "true only if a small letter appears");
check("hasDigit", () -> Main.hasDigit("abc7") && !Main.hasDigit("abc"), "Character.isDigit");
check("hasSymbol", () -> Main.hasSymbol("a&b") && Main.hasSymbol("hey!") && !Main.hasSymbol("ab 12") && !Main.hasSymbol(""), "not a letter or digit, and not whitespace");
check("strength of simple passwords", () -> Main.strength("abc") == 1 && Main.strength("Summer2024") == 4 && Main.strength("hi there") == 2, "one point each: length >= 8, length >= 12, upper, lower, digit, symbol");
check("strength 6", () -> Main.strength("C0ffee&Cream!") == 6, "13 characters with all four kinds scores 6");
check("the password rule", () -> Main.strength("MyPassword123!") == 0 && Main.strength("PASSWORD") == 0, "contains password in any case: strength 0");
check("rating", () -> Main.rating(0).equals("weak") && Main.rating(2).equals("weak") && Main.rating(3).equals("okay") && Main.rating(4).equals("okay") && Main.rating(5).equals("strong") && Main.rating(6).equals("strong"), "0-2 weak, 3-4 okay, 5-6 strong");
check("rating rejects 7 and -1", () -> { int thrown = 0; try { Main.rating(7); } catch (IllegalArgumentException e) { thrown++; } try { Main.rating(-1); } catch (IllegalArgumentException e) { thrown++; } return thrown == 2; }, "throw new IllegalArgumentException(...) outside 0 to 6");
check("mask with visible", () -> Main.mask("secret", 3).equals("***ret") && Main.mask("abc", 0).equals("***") && Main.mask("ab", 5).equals("ab"), "hide all but the last visible characters");
check("mask overload shows 2", () -> Main.mask("Summer2024").equals("********24") && Main.mask("x").equals("x") && Main.mask("").equals(""), "mask(pw) should call mask(pw, 2)");
check("mask rejects negative", () -> { try { Main.mask("abc", -1); return false; } catch (IllegalArgumentException e) { return true; } }, "guard: visible < 0 throws");
String a = runWithInput("abc\\nSummer2024\\nC0ffee&Cream!\\nMyPassword123!\\nquit\\nignored\\n");
check("program output", () -> a.contains("*bc: weak (1/6)") && a.contains("********24: okay (4/6)") && a.contains("***********m!: strong (6/6)") && a.contains("************3!: weak (0/6)"), "each line: the masked password, a colon, the rating, and the strength out of 6 in brackets");
check("stops at quit", () -> !a.contains("ignored") && !a.contains("*****ed") && a.trim().endsWith("Stay safe!"), "break on quit, then print Stay safe!");
String b = runWithInput("hi there\\n");
check("stops at the end of input", () -> b.contains("******re: weak (2/6)") && b.trim().endsWith("Stay safe!"), "loop while in.hasNextLine()");`,
  },
};
