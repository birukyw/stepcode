import b1 from './j1.2.1.md?raw';
import b2 from './j1.2.2.md?raw';
import b3 from './j1.2.3.md?raw';
import b4 from './j1.2.4.md?raw';
import b5 from './j1.2.5.md?raw';
import projectBody from './project.md?raw';

const main = (body, imports = '') => `${imports}public class Main {
    public static void main(String[] args) {
${body.split('\n').map((l) => (l ? '        ' + l : l)).join('\n')}
    }
}
`;

export default {
  lessons: {
    'j1.2.1': {
      body: b1,
      starter: {
        java: main(`int age = 20;
boolean isAdult = age >= 18;
System.out.println("adult? " + isAdult);
System.out.println("exactly 20? " + (age == 20));
System.out.println("same text? " + "quit".equals(new String("quit")));`),
      },
    },
    'j1.2.2': {
      body: b2,
      starter: {
        java: main(`int age = 15;
if (age >= 18) {
    System.out.println("You can vote.");
} else {
    System.out.println("You can vote in " + (18 - age) + " years.");
}`),
      },
    },
    'j1.2.3': {
      body: b3,
      starter: {
        java: main(`int score = 83;
String grade;
if (score >= 90) {
    grade = "A";
} else if (score >= 80) {
    grade = "B";
} else if (score >= 70) {
    grade = "C";
} else {
    grade = "F";
}
System.out.println(score + " -> " + grade);`),
      },
    },
    'j1.2.4': {
      body: b4,
      starter: {
        java: main(`int height = 125;
boolean hasTicket = true;
boolean isStaff = false;
boolean allowed = height >= 120 && (hasTicket || isStaff);
System.out.println("allowed: " + allowed);`),
      },
    },
    'j1.2.5': {
      body: b5,
      starter: {
        java: main(`int month = 4;
int days = switch (month) {
    case 2 -> 28;
    case 4, 6, 9, 11 -> 30;
    default -> 31;
};
System.out.println("Month " + month + " has " + days + " days");`),
      },
    },
  },

  quiz: {
    pass: 0.7,
    questions: [
      {
        q: 'What is the difference between `x = 5` and `x == 5`?',
        options: ['None, they are the same', '`=` stores a value; `==` asks whether two values are equal', '`==` stores a value; `=` compares', '`==` only works with Strings'],
        answer: 1,
        explain: '`x = 5` is an action that stores 5. `x == 5` is a question that produces true or false.',
      },
      {
        q: 'How should you check whether a String `answer` contains the text "yes"?',
        options: ['answer == "yes"', 'answer.equals("yes")', 'answer = "yes"', 'answer.compareTo("yes")'],
        answer: 1,
        explain: '`==` compares whether two variables point at the same object. `.equals` compares the characters.',
      },
      {
        q: 'What does this print?',
        code: 'int x = 3;\nif (x > 5) {\n    System.out.println("A");\n}\nSystem.out.println("B");',
        options: ['A then B', 'Only B', 'Only A', 'Nothing'],
        answer: 1,
        explain: 'The condition is false and there is no else, so the block is skipped. The last line is outside the if and always runs.',
      },
      {
        q: 'Why does this print "x is big" even though x is 1?',
        code: 'int x = 1;\nif (x > 5); {\n    System.out.println("x is big");\n}',
        options: ['Java ignores conditions on small numbers', 'The semicolon ends the if, so the block below always runs', 'Braces are optional', 'x > 5 is true for 1'],
        answer: 1,
        explain: '`if (x > 5);` has an empty statement as its body. The block that follows is not part of the if.',
      },
      {
        q: 'A score is 85. Which grade does this chain give?',
        code: 'if (score >= 70) grade = "C";\nelse if (score >= 80) grade = "B";\nelse if (score >= 90) grade = "A";',
        options: ['A', 'B', 'C', 'No grade'],
        answer: 2,
        explain: 'The first true condition wins. 85 >= 70 is true, so the chain stops there. Put the highest threshold first.',
      },
      {
        q: 'What is `true || false && false`?',
        options: ['true', 'false', 'An error', 'It depends on the order of evaluation'],
        answer: 0,
        explain: '`&&` is applied before `||`, so it is `true || (false && false)`, which is `true || false`, which is true.',
      },
      {
        q: 'Which condition is safe when `name` might be null?',
        options: ['name.length() > 3 && name != null', 'name != null && name.length() > 3', 'name != null & name.length() > 3', 'name.length() > 3 || name != null'],
        answer: 1,
        explain: '`&&` stops as soon as the left side is false, so `name.length()` is never called on null. The single `&` evaluates both sides.',
      },
      {
        q: 'What is the opposite of `x >= 1 && x <= 10`?',
        options: ['x < 1 && x > 10', 'x < 1 || x > 10', 'x <= 1 || x >= 10', 'x != 1 && x != 10'],
        answer: 1,
        explain: 'De Morgan: flip each comparison and swap && for ||.',
      },
      {
        q: 'What is `days` after this code?',
        code: 'int month = 9;\nint days = switch (month) {\n    case 2 -> 28;\n    case 4, 6, 9, 11 -> 30;\n    default -> 31;\n};',
        options: ['28', '30', '31', 'An error'],
        answer: 1,
        explain: '9 matches the case with the labels 4, 6, 9 and 11.',
      },
      {
        q: 'In the classic `case X:` form of switch, what happens when a case has no `break`?',
        options: ['A compile error', 'The switch ends anyway', 'Execution falls through into the next case', 'The default case runs'],
        answer: 2,
        explain: 'Without break, the classic form continues into the following cases. The arrow form never falls through.',
      },
    ],
  },

  project: {
    title: 'The Cinema Ticket Machine',
    body: projectBody,
    interactive: true,
    stdin: '30\ntue\nno\n20\n',
    starter: {
      java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);

        // 1. Read the age, the day code, the student answer and the hour.

        // 2. Turn the day code into a full name (a switch expression works well).

        // 3. Check for invalid input: print "Invalid input" and stop.

        // 4. Work out the price, applying the rules in order.

        // 5. Print "Day: ..." and "Price: $..." with 2 decimals.

    }
}
`,
    },
    checks: `String a = runWithInput("30\\ntue\\nno\\n20\\n");
check("adult, Tuesday evening: Day: Tuesday", () -> a.contains("Day: Tuesday"), "turn tue into Tuesday");
check("adult, Tuesday evening: $7.00", () -> a.contains("Price: $7.00"), "12, plus 2 for the evening, halved on Tuesday");
String b = runWithInput("8\\nsat\\nno\\n14\\n");
check("child on Saturday afternoon: $6.00", () -> b.contains("Day: Saturday") && b.contains("Price: $6.00"), "under 12 pays 6");
String c = runWithInput("20\\nmon\\nyes\\n19\\n");
check("student aged 20, Monday evening: $11.00", () -> c.contains("Price: $11.00"), "students aged 12 to 25 pay 9, then +2 for the evening");
String d = runWithInput("40\\nwed\\nyes\\n12\\n");
check("student aged 40 gets no student price: $12.00", () -> d.contains("Price: $12.00"), "the student price only applies from 12 to 25");
String e = runWithInput("70\\nsun\\nno\\n10\\n");
check("senior on Sunday morning: $7.00", () -> e.contains("Day: Sunday") && e.contains("Price: $7.00"), "65 or over pays 7");
String f = runWithInput("2\\nfri\\nno\\n20\\n");
check("toddler in the evening stays free: $0.00", () -> f.contains("Price: $0.00"), "no evening charge on free tickets");
String g = runWithInput("12\\nthu\\nno\\n18\\n");
check("age 12 at exactly 18:00: $14.00", () -> g.contains("Price: $14.00"), "12 is not under 12; 18 counts as evening");
String h = runWithInput("11\\ntue\\nno\\n17\\n");
check("child on Tuesday at 17:00: $3.00", () -> h.contains("Price: $3.00"), "17 is not evening; 6 halved is 3.00 (use a double)");
String i = runWithInput("25\\ntue\\nyes\\n21\\n");
check("student aged 25, Tuesday evening: $5.50", () -> i.contains("Price: $5.50"), "9 + 2 = 11, halved is 5.50");
String j = runWithInput("30\\nfunday\\nno\\n12\\n");
check("unknown day: Invalid input", () -> j.trim().equals("Invalid input"), "print only Invalid input for a day that is not one of the seven codes");
String k = runWithInput("-5\\nmon\\nno\\n12\\n");
check("negative age: Invalid input", () -> k.trim().equals("Invalid input"), "ages must be 0 to 120");
String l = runWithInput("30\\nmon\\nno\\n24\\n");
check("hour 24: Invalid input", () -> l.trim().equals("Invalid input"), "hours must be 0 to 23");`,
  },
};
