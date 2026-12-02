# Project: Number Explorer

Mathematicians have studied the personalities of numbers for thousands of years: which are prime, which are "perfect", how they behave under strange rules. In this project you build a program that reads one whole number and reports six facts about it. Every fact is a loop pattern from this module.

## What the program reads

One whole number.

## What the program prints

If the number is less than 1, print exactly:

```tree
Please enter a positive whole number
```

Otherwise print these six lines. This example is for **28**:

```tree
Sum of digits: 10
Reversed: 82
Divisors: 1 2 4 7 14 28
Prime: no
Perfect: yes
Collatz steps: 18
```

## The six facts

1. **Sum of digits:** 2 + 8 = 10. Peel digits off with `% 10` and `/ 10` (lesson J1.3.1).
2. **Reversed:** the digits in reverse order, as a number. Zeros that end up in front disappear: 1200 reversed is **21**.
3. **Divisors:** every number from 1 to n that divides n exactly, in increasing order, separated by single spaces (no space at the end).
4. **Prime:** `yes` if the number has exactly **two** divisors (1 and itself). Note that 1 is **not** prime: it has only one divisor.
5. **Perfect:** `yes` if the divisors **smaller than the number** add up to the number itself. 28 is perfect: 1 + 2 + 4 + 7 + 14 = 28. So is 6. Perfect numbers are rare: the next one is 496.
6. **Collatz steps:** repeat "if even, halve it; if odd, multiply by 3 and add 1" until you reach 1, and count the steps. For 1 itself, that is 0 steps. (The values can grow large along the way, so keep them in a `long`.)

## Tips

- One `while` loop can produce both the digit sum and the reversed number at the same time.
- One `for` loop over `d = 1 .. n` can build the divisor list, count the divisors, and add up the proper divisors: three accumulators in one pass.
- Build the divisor list as a String, adding a space **before** each divisor except the first.
- Test with 1, a prime, a perfect number, and a number ending in zeros.

Type a number into the input box, press **Run** to try it, then **Check** to test your program on several numbers.

+++ Hint: three accumulators in one loop
```py
for (int d = 1; d <= n; d++) {
    if (n % d == 0) {
        // add d to the list, count it, and add it to the proper sum if d < n
    }
}
```
+++

+++ Full solution
Try it yourself first: each failing check names the number it tried.

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        if (n < 1) {
            System.out.println("Please enter a positive whole number");
            return;
        }

        int digitSum = 0;
        int reversed = 0;
        int rest = n;
        while (rest > 0) {
            int digit = rest % 10;
            digitSum += digit;
            reversed = reversed * 10 + digit;
            rest /= 10;
        }
        System.out.println("Sum of digits: " + digitSum);
        System.out.println("Reversed: " + reversed);

        String divisors = "";
        int divisorCount = 0;
        int properSum = 0;
        for (int d = 1; d <= n; d++) {
            if (n % d == 0) {
                divisors += (divisorCount > 0 ? " " : "") + d;
                divisorCount++;
                if (d < n) properSum += d;
            }
        }
        System.out.println("Divisors: " + divisors);
        System.out.println("Prime: " + (divisorCount == 2 ? "yes" : "no"));
        System.out.println("Perfect: " + (properSum == n ? "yes" : "no"));

        long value = n;
        int steps = 0;
        while (value != 1) {
            value = value % 2 == 0 ? value / 2 : 3 * value + 1;
            steps++;
        }
        System.out.println("Collatz steps: " + steps);
    }
}
```

`return;` inside `main` ends the program right after the error message. `divisorCount == 2` is the cleanest prime test once you have counted the divisors (lesson J1.3.3 showed a faster test that stops at the square root). The Collatz value is a `long` because odd numbers grow by three times each step.
+++
