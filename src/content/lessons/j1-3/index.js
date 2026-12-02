import b1 from './j1.3.1.md?raw';
import b2 from './j1.3.2.md?raw';
import b3 from './j1.3.3.md?raw';
import b4 from './j1.3.4.md?raw';
import b5 from './j1.3.5.md?raw';
import projectBody from './project.md?raw';

const main = (body, imports = '') => `${imports}public class Main {
    public static void main(String[] args) {
${body.split('\n').map((l) => (l ? '        ' + l : l)).join('\n')}
    }
}
`;

export default {
  lessons: {
    'j1.3.1': {
      body: b1,
      starter: {
        java: main(`int count = 1;
while (count <= 5) {
    System.out.println("count is " + count);
    count++;
}
System.out.println("finished, count is now " + count);`),
      },
    },
    'j1.3.2': {
      body: b2,
      starter: {
        java: main(`for (int i = 1; i <= 5; i++) {
    System.out.println("round " + i);
}
String word = "Java";
for (int i = 0; i < word.length(); i++) {
    System.out.println("index " + i + ": " + word.charAt(i));
}`),
      },
    },
    'j1.3.3': {
      body: b3,
      starter: {
        java: main(`for (int i = 1; i <= 10; i++) {
    if (i % 3 == 0) {
        continue;
    }
    if (i == 8) {
        break;
    }
    System.out.println(i);
}`),
      },
    },
    'j1.3.4': {
      body: b4,
      starter: {
        java: main(`for (int row = 1; row <= 5; row++) {
    for (int i = 0; i < row; i++) {
        System.out.print("*");
    }
    System.out.println();
}`),
      },
    },
    'j1.3.5': {
      body: b5,
      starter: {
        java: main(`int[] temps = {14, -3, 22, 9, -7, 18};
int total = 0;
int highest = temps[0];
for (int t : temps) {
    total += t;
    if (t > highest) highest = t;
}
System.out.println("total " + total + ", highest " + highest);`),
      },
    },
  },

  quiz: {
    pass: 0.7,
    questions: [
      {
        q: 'How many times does the body of this loop run?',
        code: 'int i = 10;\nwhile (i < 5) {\n    i++;\n}',
        options: ['0', '5', '10', 'Forever'],
        answer: 0,
        explain: 'The condition is checked first, and 10 < 5 is false, so the body never runs.',
      },
      {
        q: 'What is the main difference between `do-while` and `while`?',
        options: ['do-while is faster', 'do-while always runs its body at least once', 'do-while cannot use break', 'There is no difference'],
        answer: 1,
        explain: 'do-while runs the body first and checks the condition afterwards.',
      },
      {
        q: 'How many times does `for (int i = 0; i < 10; i += 2)` run?',
        options: ['10', '5', '6', '4'],
        answer: 1,
        explain: 'i takes the values 0, 2, 4, 6 and 8: five rounds.',
      },
      {
        q: 'Why does this crash?',
        code: 'String s = "abc";\nfor (int i = 0; i <= s.length(); i++) {\n    System.out.print(s.charAt(i));\n}',
        options: ['Strings cannot be looped over', 'i <= s.length() asks for index 3, which does not exist', 'charAt needs a char', 'i++ is wrong'],
        answer: 1,
        explain: 'Valid indexes are 0 to length - 1. Use i < s.length().',
      },
      {
        q: 'Why is `while (x != 10) { x += 3; }` (starting with x = 0) an infinite loop?',
        options: ['x never changes', 'x goes 3, 6, 9, 12 and jumps over 10', '!= is not allowed in loops', 'It is not infinite'],
        answer: 1,
        explain: 'The condition only ends the loop at exactly 10, which x skips. Use x < 10.',
      },
      {
        q: 'What does `continue` do inside a loop?',
        options: ['Ends the loop', 'Skips the rest of the current round and starts the next one', 'Restarts the loop from the beginning', 'Pauses the program'],
        answer: 1,
        explain: '`continue` skips to the next round; `break` ends the loop.',
      },
      {
        q: 'In nested loops, which loop does a plain `break` leave?',
        options: ['All of them', 'The outermost one', 'Only the innermost loop it is in', 'None, it only works in switch'],
        answer: 2,
        explain: 'break leaves the loop it is directly in. Use a label to leave an outer loop.',
      },
      {
        q: 'How many times does the innermost line run?',
        code: 'for (int i = 0; i < 4; i++) {\n    for (int j = 0; j < 5; j++) {\n        count++;\n    }\n}',
        options: ['9', '20', '5', '4'],
        answer: 1,
        explain: 'The inner loop runs 5 times for each of the 4 outer rounds: 4 × 5 = 20.',
      },
      {
        q: 'A loop finds the largest number in `{-8, -3, -12}` but starts with `int best = 0;`. What does it report?',
        options: ['-3', '-12', '0', '-8'],
        answer: 2,
        explain: 'No value is greater than 0, so 0 is never replaced. Start from the first item or Integer.MIN_VALUE.',
      },
      {
        q: 'What should a product accumulator start at?',
        options: ['0', '1', '-1', 'The first value'],
        answer: 1,
        explain: '1 changes nothing when multiplied, so it is the right answer for "the product of no numbers". 0 would make everything 0.',
      },
    ],
  },

  project: {
    title: 'Number Explorer',
    body: projectBody,
    interactive: true,
    stdin: '28\n',
    starter: {
      java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();

        // 1. If n is less than 1, print the message and stop.

        // 2. Digit sum and reversed number (one while loop).

        // 3. Divisors, prime and perfect (one for loop, three accumulators).

        // 4. Collatz steps (keep the value in a long).

    }
}
`,
    },
    checks: `String a = runWithInput("28\\n");
check("28: sum of digits 10", () -> a.contains("Sum of digits: 10"), "2 + 8");
check("28: reversed 82", () -> a.contains("Reversed: 82"), "build the reversed number digit by digit");
check("28: divisors listed with single spaces", () -> a.contains("Divisors: 1 2 4 7 14 28\\n") || a.trim().contains("Divisors: 1 2 4 7 14 28\\nPrime"), "no space after the last divisor");
check("28: not prime, perfect", () -> a.contains("Prime: no") && a.contains("Perfect: yes"), "1 + 2 + 4 + 7 + 14 = 28");
check("28: 18 Collatz steps", () -> a.contains("Collatz steps: 18"), "count the steps until the value reaches 1");
String b = runWithInput("97\\n");
check("97 is prime", () -> b.contains("Divisors: 1 97") && b.contains("Prime: yes") && b.contains("Perfect: no"), "a prime has exactly two divisors");
check("97: reversed 79, 118 Collatz steps", () -> b.contains("Reversed: 79") && b.contains("Collatz steps: 118"), "use a long for the Collatz value");
String c = runWithInput("6\\n");
check("6 is perfect", () -> c.contains("Perfect: yes") && c.contains("Divisors: 1 2 3 6"), "1 + 2 + 3 = 6");
String d = runWithInput("1\\n");
check("1 is not prime and takes 0 Collatz steps", () -> d.contains("Prime: no") && d.contains("Perfect: no") && d.contains("Collatz steps: 0") && d.contains("Divisors: 1"), "1 has only one divisor");
String e = runWithInput("1200\\n");
check("1200 reversed is 21", () -> e.contains("Reversed: 21") && e.contains("Sum of digits: 3"), "leading zeros disappear in a number");
String f = runWithInput("0\\n");
check("0 is rejected", () -> f.trim().equals("Please enter a positive whole number"), "check n < 1 first and stop");
String g = runWithInput("-5\\n");
check("negative numbers are rejected", () -> g.trim().equals("Please enter a positive whole number"), "check n < 1 first and stop");`,
  },
};
