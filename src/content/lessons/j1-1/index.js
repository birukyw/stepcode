import b1 from './j1.1.1.md?raw';
import b2 from './j1.1.2.md?raw';
import b3 from './j1.1.3.md?raw';
import b4 from './j1.1.4.md?raw';
import b5 from './j1.1.5.md?raw';
import b6 from './j1.1.6.md?raw';
import projectBody from './project.md?raw';

const main = (body, imports = '') => `${imports}public class Main {
    public static void main(String[] args) {
${body.split('\n').map((l) => (l ? '        ' + l : l)).join('\n')}
    }
}
`;

export default {
  lessons: {
    'j1.1.1': {
      body: b1,
      starter: {
        java: main(`// Press Run, then change the text and run it again.
System.out.println("Hello, world!");
System.out.println("I am learning Java.");`),
      },
    },
    'j1.1.2': {
      body: b2,
      starter: {
        java: main(`// Predict exactly where every line break appears, then run.
System.out.print("Score: ");
System.out.println(42);
System.out.println("Name\\tLevel\\nBit\\t7");
// System.out.println("This line is switched off");`),
      },
    },
    'j1.1.3': {
      body: b3,
      starter: {
        java: main(`int score = 10;
int bonus = score;
score = 25;
System.out.println(score);
System.out.println(bonus);`),
      },
    },
    'j1.1.4': {
      body: b4,
      starter: {
        java: main(`System.out.println(7 / 2);
System.out.println(7.0 / 2);
System.out.println(7 % 2);
System.out.println(Integer.MAX_VALUE + 1);`),
      },
    },
    'j1.1.5': {
      body: b5,
      starter: {
        java: main(`String word = "Programming";
System.out.println(word.length());
System.out.println(word.charAt(0));
System.out.println(word.substring(0, 3));
System.out.println(word.toUpperCase());`),
      },
    },
    'j1.1.6': {
      body: b6,
      stdin: 'Ada\n36\n',
      starter: {
        java: main(`Scanner in = new Scanner(System.in);
System.out.print("What is your name? ");
String name = in.nextLine();
System.out.print("How old are you? ");
int age = in.nextInt();
System.out.println("Hi " + name + ", next year you will be " + (age + 1));`, 'import java.util.Scanner;\n\n'),
      },
    },
  },

  quiz: {
    pass: 0.7,
    questions: [
      {
        q: 'Where does a Java program start running?',
        options: ['At the first line of the file', 'At the first line inside the main method', 'At the class name', 'Anywhere the computer chooses'],
        answer: 1,
        explain: 'When you press Run, Java looks for `public static void main(String[] args)` and runs the instructions inside it from the top.',
      },
      {
        q: 'What does this print?',
        code: 'System.out.print("A");\nSystem.out.println("B");\nSystem.out.print("C");',
        options: ['A, B and C on separate lines', 'AB on one line, then C on the next', 'ABC on one line', 'A then BC'],
        answer: 1,
        explain: '`print` stays on the same line; `println` ends the line after B, so C starts a new one.',
      },
      {
        q: 'A file has a missing semicolon on its last line. What happens when you run it?',
        options: ['Every line runs except the last', 'Nothing runs: it is a compile error', 'The first line runs, then it stops', 'Java adds the semicolon for you'],
        answer: 1,
        explain: 'The compiler checks the whole file before anything runs. A syntax mistake anywhere means no line runs.',
      },
      {
        q: 'What is the value of `x` after this code?',
        code: 'int x = 5;\nint y = x;\ny = 9;',
        options: ['5', '9', '14', 'It is an error'],
        answer: 0,
        explain: '`int y = x;` copies the value 5 into y\'s own box. Changing y afterwards does not touch x.',
      },
      {
        q: 'What does `System.out.println(7 / 2);` print?',
        options: ['3.5', '3', '4', '3.0'],
        answer: 1,
        explain: 'Both numbers are `int`, so the division is an integer division and the .5 is dropped.',
      },
      {
        q: 'What is `17 % 5`?',
        options: ['3', '2', '3.4', '12'],
        answer: 1,
        explain: '17 = 3 × 5 + 2, so the remainder is 2.',
      },
      {
        q: 'What does this print?',
        code: 'System.out.println("Total: " + 2 + 3);',
        options: ['Total: 5', 'Total: 23', 'Total: 2 3', 'An error'],
        answer: 1,
        explain: 'Java works left to right: "Total: " + 2 is already text, so the 3 is glued on as text too. Use brackets: "Total: " + (2 + 3).',
      },
      {
        q: 'How should you check whether two Strings `a` and `b` contain the same text?',
        options: ['a == b', 'a.equals(b)', 'a = b', 'a.length() == b.length()'],
        answer: 1,
        explain: '`==` compares whether both variables point at the same object. `.equals` compares the characters.',
      },
      {
        q: 'What is `Integer.MAX_VALUE + 1`?',
        options: ['2147483648', 'An overflow error', 'Integer.MIN_VALUE, a large negative number', '0'],
        answer: 2,
        explain: 'An `int` overflows silently: it wraps around to the most negative value, -2147483648. Use `long` for big values.',
      },
      {
        q: 'The input is `36` on one line and `Ada` on the next. After `in.nextInt()`, what does `in.nextLine()` return?',
        options: ['"Ada"', '"36"', 'An empty String', 'It waits forever'],
        answer: 2,
        explain: '`nextInt()` stops just before the line break, so `nextLine()` returns the empty rest of the first line. Call `nextLine()` once more to reach "Ada".',
      },
    ],
  },

  project: {
    title: 'Pizza Party Planner',
    body: projectBody,
    interactive: true,
    stdin: '10\n3\n12.50\n',
    starter: {
      java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        final int SLICES_PER_PIZZA = 8;

        // 1. Read the number of guests, the slices each guest eats, and the price of one pizza.

        // 2. Work out the total slices, the pizzas needed (round up!) and the leftover slices.

        // 3. Work out the total cost and the cost per guest.

        // 4. Print the four lines, with money to 2 decimal places.

    }
}
`,
    },
    checks: `String a = runWithInput("10\\n3\\n12.50\\n");
check("10 guests x 3 slices: 4 pizzas", () -> a.contains("Pizzas needed: 4"), "30 slices need 4 pizzas: round up with (slices + 7) / 8");
check("10 guests x 3 slices: 2 leftover", () -> a.contains("Leftover slices: 2"), "4 pizzas are 32 slices, 2 more than needed");
check("total cost $50.00", () -> a.contains("Total cost: $50.00"), "use printf with %.2f and a $ before it");
check("cost per guest $5.00", () -> a.contains("Cost per guest: $5.00"), "total cost divided by the number of guests");
String b = runWithInput("7\\n2\\n9.99\\n");
check("7 guests x 2 slices: 2 pizzas, 2 leftover", () -> b.contains("Pizzas needed: 2") && b.contains("Leftover slices: 2"), "14 slices round up to 2 pizzas");
check("total $19.98, per guest $2.85", () -> b.contains("Total cost: $19.98") && b.contains("Cost per guest: $2.85"), "19.98 / 7 is 2.854..., which %.2f shows as 2.85");
String c = runWithInput("4\\n2\\n15\\n");
check("exactly 8 slices: 1 pizza, 0 leftover", () -> c.contains("Pizzas needed: 1") && c.contains("Leftover slices: 0"), "an exact multiple of 8 must not round up to an extra pizza");
String d = runWithInput("1\\n1\\n10\\n");
check("one guest, one slice: 7 leftover", () -> d.contains("Pizzas needed: 1") && d.contains("Leftover slices: 7") && d.contains("Cost per guest: $10.00"), "even one slice needs a whole pizza");`,
  },
};
