# Project: The Cinema Ticket Machine

A cinema wants a program for its ticket machine. A customer types four answers, and the machine prints the day and the price. The rules combine everything from this module: comparisons, `if` / `else if` chains, combined conditions with `&&` and `||`, and `switch`.

## What the program reads

Four values, each on its own line:

1. the customer's **age** (a whole number),
2. the **day**, as a three-letter code: `mon`, `tue`, `wed`, `thu`, `fri`, `sat` or `sun`,
3. whether they are a **student**: `yes` or `no`,
4. the **hour** of the film, from `0` to `23`.

Read them with `in.nextInt()`, `in.next()`, `in.next()` and `in.nextInt()`.

## The rules, in order

1. **Invalid input.** If the age is below 0 or above 120, or the hour is below 0 or above 23, or the day is not one of the seven codes, print exactly `Invalid input` and nothing else.
2. **Base price by age:**
   - under 3: free (0)
   - under 12: 6
   - 65 or over: 7
   - everyone else: 12
3. **Student price.** A student aged 12 to 25 (inclusive) pays 9 instead, if that is cheaper than their base price.
4. **Evening.** Films starting at 18:00 or later cost 2 more, except for free tickets.
5. **Cheap Tuesday.** On Tuesdays, the price is halved (after the evening charge).

## What the program prints

Two lines: the full day name, then the price with 2 decimals:

```tree
Day: Tuesday
Price: $7.00
```

That example is for a 30-year-old non-student, on Tuesday, at 20:00: base 12, plus 2 for the evening is 14, halved is 7.

## Tips

- A **switch expression** turns `"tue"` into `"Tuesday"` neatly, and its `default` can mark the day as invalid (for example, by giving `null` or an empty String, which you then check).
- Keep the price in a `double` from the start, so that halving 7 gives 3.5, not 3.
- Work through the rules **in order**, each one changing the price from the step before.
- Test the boundaries: ages 2, 3, 11, 12, 25, 26, 64, 65; hours 17 and 18.

Type the four answers into the input box (for example `30`, `tue`, `no`, `20`, each on its own line), press **Run** to try them, then **Check** to run the automatic checks with many different customers.

+++ Hint: turning the day code into a name
```py
String dayName = switch (day) {
    case "mon" -> "Monday";
    // ... the other six days ...
    default -> "";
};
if (dayName.isEmpty()) { ... invalid ... }
```
+++

+++ Full solution
Try it yourself first: each failing check names the customer it tried.

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int age = in.nextInt();
        String day = in.next();
        String student = in.next();
        int hour = in.nextInt();

        String dayName = switch (day) {
            case "mon" -> "Monday";
            case "tue" -> "Tuesday";
            case "wed" -> "Wednesday";
            case "thu" -> "Thursday";
            case "fri" -> "Friday";
            case "sat" -> "Saturday";
            case "sun" -> "Sunday";
            default -> "";
        };

        if (age < 0 || age > 120 || hour < 0 || hour > 23 || dayName.isEmpty()) {
            System.out.println("Invalid input");
            return;
        }

        double price;
        if (age < 3) {
            price = 0;
        } else if (age < 12) {
            price = 6;
        } else if (age >= 65) {
            price = 7;
        } else {
            price = 12;
        }

        if (student.equals("yes") && age >= 12 && age <= 25 && price > 9) {
            price = 9;
        }
        if (hour >= 18 && price > 0) {
            price += 2;
        }
        if (day.equals("tue")) {
            price /= 2;
        }

        System.out.println("Day: " + dayName);
        System.out.printf("Price: $%.2f%n", price);
    }
}
```

`return;` inside `main` ends the program early, right after printing `Invalid input`. (Module J1.5 explains `return` properly.) Each rule is one small `if`, applied in the order the rules are written, which keeps the logic easy to check against the specification.
+++
