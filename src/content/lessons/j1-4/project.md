# Project: Class Gradebook

Every teacher has a spreadsheet like this: one row per student, one column per test. In this project you build the program behind it. It reads a table of scores, then reports averages for each student and each test, the best single score, a ranking, and the median. Every lesson of this module plays a part: arrays, row and column loops over a 2D array, building text, and sorting.

## What the program reads

The first line holds two numbers: how many **students** and how many **tests**. Then comes one line per student: a name (one word), followed by that student's scores.

```tree
4 3
Ada 90 85 77
Bo 60 72 58
Cy 88 94 91
Di 70 65 80
```

## What the program prints

For that input:

```tree
Ada: 84.0
Bo: 63.3
Cy: 91.0
Di: 71.7
Test averages: 77.0 79.0 76.5
Best score: 94 by Cy on test 2
Ranking: Cy Ada Di Bo
Median average: 77.8
```

1. **One line per student**, in input order: the name and the average of their scores, with 1 decimal (`%.1f`).
2. **Test averages:** the average of each column, 1 decimal each, separated by single spaces.
3. **Best score:** the highest single score, who got it, and which test. Tests are numbered **from 1** for people (test 2 is column index 1). On a tie, report the first one found reading row by row, left to right.
4. **Ranking:** the names from the highest average to the lowest. On a tie, the student who came first in the input ranks first.
5. **Median average:** the median of the student averages (lesson J1.4.5), 1 decimal.

## Plan

- Store the names in a `String[]` and the scores in an `int[][]` with one row per student. Reading with a `Scanner`: `in.next()` reads one word, `in.nextInt()` one number.
- Keep the averages in a `double[]` too: the ranking and the median both need them.
- **Row totals** loop across a row; **column totals** loop down a column (lesson J1.4.3).
- **The ranking** is the trickiest part. Sorting the averages alone would lose track of which name goes with which average. Instead, use the selection idea from lesson J1.4.5: for each place, pick the highest average **not used yet**, and mark it used with a `boolean[]`. Using `>` (not `>=`) keeps the earlier student on ties.
- For the median, sort a **copy** of the averages, so the original order is kept for everything else.

Type the scores into the input box, press **Run** to try them, then **Check** to test your program on several classes.

+++ Hint: the ranking loop
```py
boolean[] used = new boolean[n];
for (int place = 0; place < n; place++) {
    int pick = -1;
    for (int s = 0; s < n; s++) {
        // pick s if it is not used and (pick is -1 or avg[s] is bigger than avg[pick])
    }
    used[pick] = true;
    // add names[pick] to the ranking
}
```
+++

+++ Full solution
Try it yourself first: each failing check names the class it tried.

```java
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int m = in.nextInt();
        String[] names = new String[n];
        int[][] scores = new int[n][m];
        for (int s = 0; s < n; s++) {
            names[s] = in.next();
            for (int t = 0; t < m; t++) {
                scores[s][t] = in.nextInt();
            }
        }

        // 1. Average per student (a row).
        double[] avg = new double[n];
        for (int s = 0; s < n; s++) {
            int total = 0;
            for (int t = 0; t < m; t++) {
                total += scores[s][t];
            }
            avg[s] = (double) total / m;
            System.out.printf("%s: %.1f%n", names[s], avg[s]);
        }

        // 2. Average per test (a column).
        StringBuilder tests = new StringBuilder("Test averages:");
        for (int t = 0; t < m; t++) {
            int total = 0;
            for (int s = 0; s < n; s++) {
                total += scores[s][t];
            }
            tests.append(String.format(" %.1f", (double) total / n));
        }
        System.out.println(tests);

        // 3. Best single score (first one found on a tie).
        int bestS = 0, bestT = 0;
        for (int s = 0; s < n; s++) {
            for (int t = 0; t < m; t++) {
                if (scores[s][t] > scores[bestS][bestT]) {
                    bestS = s;
                    bestT = t;
                }
            }
        }
        System.out.println("Best score: " + scores[bestS][bestT] + " by " + names[bestS] + " on test " + (bestT + 1));

        // 4. Ranking: repeatedly pick the highest average not yet used.
        boolean[] used = new boolean[n];
        StringBuilder ranking = new StringBuilder("Ranking:");
        for (int place = 0; place < n; place++) {
            int pick = -1;
            for (int s = 0; s < n; s++) {
                if (!used[s] && (pick == -1 || avg[s] > avg[pick])) {
                    pick = s;
                }
            }
            used[pick] = true;
            ranking.append(' ').append(names[pick]);
        }
        System.out.println(ranking);

        // 5. Median of the averages.
        double[] sorted = Arrays.copyOf(avg, n);
        Arrays.sort(sorted);
        double median = n % 2 == 1 ? sorted[n / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
        System.out.printf("Median average: %.1f%n", median);
    }
}
```

The ranking loop does about n² steps, which is fine for a class. Module J1.8 shows how to sort objects (a name and an average together) directly. `String.format(" %.1f", ...)` builds the same text `printf` would print, so it can be appended to a StringBuilder.
+++
