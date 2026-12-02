import b1 from './j1.4.1.md?raw';
import b2 from './j1.4.2.md?raw';
import b3 from './j1.4.3.md?raw';
import b4 from './j1.4.4.md?raw';
import b5 from './j1.4.5.md?raw';
import projectBody from './project.md?raw';

const ARR = 'import java.util.Arrays;\n\n';
const main = (body, imports = '') => `${imports}public class Main {
    public static void main(String[] args) {
${body.split('\n').map((l) => (l ? '        ' + l : l)).join('\n')}
    }
}
`;

export default {
  lessons: {
    'j1.4.1': {
      body: b1,
      starter: {
        java: main(`int[] scores = {90, 72, 85, 64, 99};
System.out.println("first: " + scores[0]);
System.out.println("last: " + scores[scores.length - 1]);
for (int i = 0; i < scores.length; i++) {
    scores[i] += 5;
}
System.out.println(Arrays.toString(scores));

int[] other = scores;
other[0] = 0;
System.out.println(scores[0]);`, ARR),
      },
    },
    'j1.4.2': {
      body: b2,
      starter: {
        java: main(`int[] a = {1, 2, 3, 4, 5, 6};
int left = 0;
int right = a.length - 1;
while (left < right) {
    int temp = a[left];
    a[left] = a[right];
    a[right] = temp;
    left++;
    right--;
}
System.out.println(Arrays.toString(a));`, ARR),
      },
    },
    'j1.4.3': {
      body: b3,
      starter: {
        java: main(`int[][] grid = {
    {1, 2, 3, 4},
    {5, 6, 7, 8},
    {9, 10, 11, 12}
};
for (int r = 0; r < grid.length; r++) {
    for (int c = 0; c < grid[r].length; c++) {
        System.out.printf("%4d", grid[r][c]);
    }
    System.out.println();
}`),
      },
    },
    'j1.4.4': {
      body: b4,
      starter: {
        java: main(`String text = "Hi, Zoe!";
StringBuilder out = new StringBuilder();
for (char c : text.toCharArray()) {
    if (Character.isLetter(c)) {
        out.append(Character.toUpperCase(c));
    } else {
        out.append('_');
    }
}
System.out.println(out);
System.out.println(out.reverse());`),
      },
    },
    'j1.4.5': {
      body: b5,
      starter: {
        java: main(`int[] a = {29, 10, 14, 37, 13};
for (int i = 0; i < a.length - 1; i++) {
    int smallest = i;
    for (int j = i + 1; j < a.length; j++) {
        if (a[j] < a[smallest]) smallest = j;
    }
    int temp = a[i];
    a[i] = a[smallest];
    a[smallest] = temp;
    System.out.println("pass " + i + ": " + Arrays.toString(a));
}`, ARR),
      },
    },
  },

  quiz: {
    pass: 0.7,
    questions: [
      {
        q: 'An array has length 6. What is its last valid index?',
        options: ['6', '5', '7', '-1'],
        answer: 1,
        explain: 'Indexes run from 0 to length - 1.',
      },
      {
        q: 'What does this print?',
        code: 'int[] a = {1, 2, 3};\nint[] b = a;\nb[1] = 50;\nSystem.out.println(a[1]);',
        options: ['2', '50', '0', 'It does not compile'],
        answer: 1,
        explain: '`b = a` copies the reference, so both names point at the same array.',
      },
      {
        q: 'What is in `new double[3]` right after it is created?',
        options: ['Three nulls', 'Nothing: you must fill it first', 'Three 0.0 values', 'Random numbers'],
        answer: 2,
        explain: 'New arrays are filled with defaults: 0 for whole numbers, 0.0 for decimals, false, or null.',
      },
      {
        q: 'Why does `System.out.println(arr)` print something like `[I@1b6d3586`?',
        options: ['The array is empty', 'println shows the array\'s type and identity, not its contents', 'The array is corrupted', 'It only works for String arrays'],
        answer: 1,
        explain: 'Use `Arrays.toString(arr)` (or `Arrays.deepToString` for 2D arrays) to see the values.',
      },
      {
        q: 'Swapping `a[0]` and `a[1]` without a temp: `a[0] = a[1]; a[1] = a[0];`. What happens?',
        options: ['They swap correctly', 'Both boxes end up holding the old a[1]', 'Both boxes end up holding the old a[0]', 'It crashes'],
        answer: 1,
        explain: 'The first line overwrites a[0], so its old value is lost.',
      },
      {
        q: 'For `int[][] g = new int[3][5];`, what is `g[0].length`?',
        options: ['3', '5', '15', '0'],
        answer: 1,
        explain: '`g.length` counts rows (3); `g[0].length` is the length of row 0 (5 columns).',
      },
      {
        q: 'What does this print?',
        code: "System.out.println('a' + 'b');",
        options: ['ab', '195', 'a+b', "'a''b'"],
        answer: 1,
        explain: 'Two chars are added as numbers: 97 + 98. Start with a String ("" + ...) to join them as text.',
      },
      {
        q: 'Why use a StringBuilder to build a long String in a loop?',
        options: ['Strings cannot be used in loops', 'Each += on a String copies everything built so far', 'StringBuilder prints faster', 'It sorts the text'],
        answer: 1,
        explain: 'Strings never change, so += makes a new copy every time. StringBuilder appends in place.',
      },
      {
        q: 'What does `"a.b.c".split(".")` return?',
        options: ['["a", "b", "c"]', 'An empty array', '["a.b.c"]', 'It throws an exception'],
        answer: 1,
        explain: 'split takes a pattern, and "." means any character. Escape it: split("\\\\.").',
      },
      {
        q: 'What must be true before calling `Arrays.binarySearch(a, x)`?',
        options: ['a must contain x', 'a must be sorted', 'a must have an even length', 'Nothing'],
        answer: 1,
        explain: 'Binary search halves the range based on order. On unsorted data it can silently give wrong answers.',
      },
    ],
  },

  project: {
    title: 'Class Gradebook',
    body: projectBody,
    interactive: true,
    stdin: '4 3\nAda 90 85 77\nBo 60 72 58\nCy 88 94 91\nDi 70 65 80\n',
    starter: {
      java: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int m = in.nextInt();
        String[] names = new String[n];
        int[][] scores = new int[n][m];
        // Read each student: a name, then m scores.

        // 1. Each student's average (keep them in a double[]).

        // 2. Test averages (one per column).

        // 3. Best single score, who and which test (numbered from 1).

        // 4. Ranking, highest average first (earlier student first on ties).

        // 5. Median of the averages (sort a copy).

    }
}
`,
    },
    checks: `String a = runWithInput("4 3\\nAda 90 85 77\\nBo 60 72 58\\nCy 88 94 91\\nDi 70 65 80\\n");
check("student averages with 1 decimal", () -> a.contains("Ada: 84.0") && a.contains("Bo: 63.3") && a.contains("Cy: 91.0") && a.contains("Di: 71.7"), "total of the row / number of tests, printed with %.1f");
check("students in input order", () -> a.indexOf("Ada:") < a.indexOf("Bo:") && a.indexOf("Bo:") < a.indexOf("Cy:") && a.indexOf("Cy:") < a.indexOf("Di:"), "print one line per student as you go");
check("test averages", () -> a.contains("Test averages: 77.0 79.0 76.5"), "loop down each column");
check("best score, numbered from 1", () -> a.contains("Best score: 94 by Cy on test 2"), "column index 1 is test 2");
check("ranking", () -> a.contains("Ranking: Cy Ada Di Bo"), "pick the highest unused average each time");
check("median of 4 averages", () -> a.contains("Median average: 77.8"), "average the two middle values of a sorted copy");
String b = runWithInput("3 2\\nZed 50 70\\nYin 80 80\\nXu 95 40\\n");
check("another class: averages", () -> b.contains("Zed: 60.0") && b.contains("Yin: 80.0") && b.contains("Xu: 67.5") && b.contains("Test averages: 75.0 63.3"), "works for any number of students and tests");
check("another class: best, ranking, median", () -> b.contains("Best score: 95 by Xu on test 1") && b.contains("Ranking: Yin Xu Zed") && b.contains("Median average: 67.5"), "odd count: the median is the middle value");
String c = runWithInput("2 3\\nAmy 80 90 100\\nBen 100 90 80\\n");
check("ties: earlier student ranks first", () -> c.contains("Ranking: Amy Ben"), "use > (not >=) when picking");
check("ties: first best score found", () -> c.contains("Best score: 100 by Amy on test 3"), "scan row by row and only replace on a strictly bigger score");
String d = runWithInput("1 1\\nSolo 73\\n");
check("a class of one", () -> d.contains("Solo: 73.0") && d.contains("Ranking: Solo") && d.contains("Median average: 73.0"), "check your loops for n = 1");`,
  },
};
