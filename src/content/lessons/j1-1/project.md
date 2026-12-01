# Project: Pizza Party Planner

You are organising a party and need a program that works out how many pizzas to order. It reads three numbers typed by the user and prints a short plan. It uses everything from this module: variables and types, integer division and remainder, decimals, `Scanner` input, and formatted output.

## What the program reads

Three values, in this order, each on its own line:

1. the number of **guests** (a whole number),
2. how many **slices each guest** will eat (a whole number),
3. the **price of one pizza** (a decimal number, like `12.50`).

Every pizza has **8 slices**.

## What the program prints

Exactly these four lines, with money to 2 decimal places:

```tree
Pizzas needed: 4
Leftover slices: 2
Total cost: $50.00
Cost per guest: $5.00
```

That example is for 10 guests, 3 slices each, at 12.50 per pizza: 30 slices are needed, so 4 pizzas (32 slices), leaving 2.

## The tricky part: rounding up with whole numbers

You can never order part of a pizza, so 30 slices need **4** pizzas, not 3.75. Integer division rounds **down** (`30 / 8` is `3`). The classic trick to round **up** with whole numbers is:

```tree
pizzas = (slices + 7) / 8
```

Adding 7 (one less than the pizza size) pushes any partial pizza over the next whole number, while an exact multiple of 8 stays where it is. Check it: `(32 + 7) / 8 = 4` and `(30 + 7) / 8 = 4`, but `(33 + 7) / 8 = 5`.

## Steps

1. Read the three values with a `Scanner`.
2. Work out the total slices, the pizzas needed (rounding up), and the leftover slices.
3. Work out the total cost and the cost per guest as `double`s.
4. Print the four lines with `printf` and `%.2f` for money.

Type test input into the input box to try it (for example `10`, `3` and `12.50` on three lines), then press **Check** to run the automatic checks, which try your program with several different inputs.

> **Tip:** The checks compare your output text, so match the four lines exactly: same words, same capital letters, a `$` before money.

+++ Hint: reading the input
```py
int guests = in.nextInt();
int slicesEach = in.nextInt();
double price = in.nextDouble();
```
+++

+++ Full solution
Try it yourself first: the checks tell you exactly which part is wrong.

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        final int SLICES_PER_PIZZA = 8;

        int guests = in.nextInt();
        int slicesEach = in.nextInt();
        double price = in.nextDouble();

        int slices = guests * slicesEach;
        int pizzas = (slices + SLICES_PER_PIZZA - 1) / SLICES_PER_PIZZA;
        int leftover = pizzas * SLICES_PER_PIZZA - slices;

        double total = pizzas * price;
        double perGuest = total / guests;

        System.out.println("Pizzas needed: " + pizzas);
        System.out.println("Leftover slices: " + leftover);
        System.out.printf("Total cost: $%.2f%n", total);
        System.out.printf("Cost per guest: $%.2f%n", perGuest);
    }
}
```

`(slices + SLICES_PER_PIZZA - 1) / SLICES_PER_PIZZA` is the round-up trick written with the constant instead of the number 7, so it would still work for a 10-slice pizza. The leftover is what was ordered minus what is eaten.
+++
