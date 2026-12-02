# Project: Password Guard

Weak passwords are still one of the most common ways accounts get broken into. In this project you build the checker that sign-up pages use: it rates how strong a password is and shows it masked, like `********24`. The twist: this time the checks do not just read what your program prints. They **call your methods directly** with their own test inputs, exactly as the tests in lesson J1.5.5 did. So each method must keep its contract, using the exact name, parameters and return type below.

## The methods

| Method | Contract |
|---|---|
| `static boolean hasUpper(String s)` | true if `s` contains a capital letter |
| `static boolean hasLower(String s)` | true if `s` contains a small letter |
| `static boolean hasDigit(String s)` | true if `s` contains a digit |
| `static boolean hasSymbol(String s)` | true if `s` contains a character that is **not** a letter, digit or whitespace (`!`, `&`, `#`...) |
| `static int strength(String pw)` | a score from 0 to 6, rules below |
| `static String rating(int strength)` | `"weak"` for 0 to 2, `"okay"` for 3 to 4, `"strong"` for 5 to 6; anything outside 0 to 6 throws an `IllegalArgumentException` |
| `static String mask(String pw, int visible)` | every character except the last `visible` replaced by `*`; if `visible` is at least the length, `pw` unchanged; a negative `visible` throws an `IllegalArgumentException` |
| `static String mask(String pw)` | the same, showing the last **2** characters (an overload that calls the other one) |

**Strength rules.** One point each for: length at least 8; length at least 12; a capital letter; a small letter; a digit; a symbol. **But** if the password contains the word `password` in any mix of capitals and small letters, the strength is **0**, whatever else it has.

## The program

`main` reads passwords one line at a time until it reads the line `quit` (or the input runs out), and prints a line for each. After the loop it prints `Stay safe!`.

```tree
abc
Summer2024
C0ffee&Cream!
MyPassword123!
quit
```

gives

```tree
*bc: weak (1/6)
********24: okay (4/6)
***********m!: strong (6/6)
************3!: weak (0/6)
Stay safe!
```

To read "until the input runs out", use `in.hasNextLine()`: it is `true` while there is another line to read.

```py
while (in.hasNextLine()) {
    String pw = in.nextLine();
    if (pw.equals("quit")) {
        break;
    }
    // rate and print
}
```

## Plan

1. Write the four `has...` methods first. Each is the "is there any?" pattern (lesson J1.3.5) with an early `return true` (lesson J1.5.2).
2. Write `strength` using them. Handle the `password` rule first, as a guard clause.
3. Write `rating` with its guard, then the two `mask` overloads.
4. Test as you go: add a few `System.out.println(strength("..."))` lines, or a `check` helper like the one in lesson J1.5.5.
5. Finally write `main`. It should be short, because the methods do the work.

The starter already contains every method with a placeholder body, so it compiles from the first Run. Replace each placeholder with the real code.

+++ Hint: symbols
A symbol is "not a letter or digit, and not whitespace":
```py
if (!Character.isLetterOrDigit(c) && !Character.isWhitespace(c)) return true;
```
+++

+++ Hint: masking
With `hidden = pw.length() - visible`, the result is `"*".repeat(hidden) + pw.substring(hidden)`. Check the special cases before computing it.
+++

+++ Full solution
Try it yourself first: each failing check names the method and the input it tried.

```java
import java.util.Scanner;

public class Main {
    static boolean hasUpper(String s) {
        for (char c : s.toCharArray()) {
            if (Character.isUpperCase(c)) return true;
        }
        return false;
    }

    static boolean hasLower(String s) {
        for (char c : s.toCharArray()) {
            if (Character.isLowerCase(c)) return true;
        }
        return false;
    }

    static boolean hasDigit(String s) {
        for (char c : s.toCharArray()) {
            if (Character.isDigit(c)) return true;
        }
        return false;
    }

    static boolean hasSymbol(String s) {
        for (char c : s.toCharArray()) {
            if (!Character.isLetterOrDigit(c) && !Character.isWhitespace(c)) return true;
        }
        return false;
    }

    static int strength(String pw) {
        if (pw.toLowerCase().contains("password")) {
            return 0;
        }
        int points = 0;
        if (pw.length() >= 8) points++;
        if (pw.length() >= 12) points++;
        if (hasUpper(pw)) points++;
        if (hasLower(pw)) points++;
        if (hasDigit(pw)) points++;
        if (hasSymbol(pw)) points++;
        return points;
    }

    static String rating(int strength) {
        if (strength < 0 || strength > 6) {
            throw new IllegalArgumentException("strength must be 0 to 6, got " + strength);
        }
        if (strength <= 2) return "weak";
        if (strength <= 4) return "okay";
        return "strong";
    }

    static String mask(String pw, int visible) {
        if (visible < 0) {
            throw new IllegalArgumentException("visible must not be negative");
        }
        if (visible >= pw.length()) {
            return pw;
        }
        int hidden = pw.length() - visible;
        return "*".repeat(hidden) + pw.substring(hidden);
    }

    static String mask(String pw) {
        return mask(pw, 2);
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        while (in.hasNextLine()) {
            String pw = in.nextLine();
            if (pw.equals("quit")) {
                break;
            }
            int s = strength(pw);
            System.out.println(mask(pw) + ": " + rating(s) + " (" + s + "/6)");
        }
        System.out.println("Stay safe!");
    }
}
```

`main` is only a few lines, because the methods carry all the logic. Each method can be checked on its own, which is how the checks for this project work. `strength` calls the four `has...` methods, `mask(pw)` calls `mask(pw, 2)`, and the rules live in one place each.
+++
