# Project: The Buna Corner Order Desk

The counter keeps repeating the same sums. Turn them into small functions. Only `script.js` changes; the HTML is ready in the editor, and `shop`, `price` and `cups` are already declared.

## The brief

1. **One script.** `script.js` is linked and holds all your code; no inline script.
2. **Format a price.** `function formatPrice(amount)` returns text such as `25 birr`. Print `formatPrice(price)`.
3. **Line total.** An arrow `lineTotal(unit, qty = 1)` returns the product. Print, formatted, `lineTotal(price, cups)` and then `lineTotal(40)`.
4. **Discount rule.** `applyRule(total, rule)` returns `rule(total)`. Print, formatted, `applyRule` of 100 with a callback that takes 10 off.
5. **Header.** `header()` builds a local `title` from `shop` and returns `Buna Corner Order Desk`. Print it.
6. **Guard.** `checkQty(qty)` throws `new Error("Quantity must be 1 or more")` below 1. Call `checkQty(0)` in `try` and print the message in `catch`.
7. **Tests.** `test(label, actual, expected)` prints `PASS label` or `FAIL label`. Test `lineTotal(10, 3)` (label `lineTotal`) and `lineTotal(10)` (label `default`).

> **Tip:** Work one part at a time and run after each. The desk should print 8 lines in all.

+++ Full solution
The HTML is the starter's, unchanged:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Order Desk | Buna Corner</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Buna Corner Order Desk</h1>
  <p>Open the Console to see the orders.</p>

  <script src="script.js"></script>
</body>
</html>
```

```js
const shop = "Buna Corner";
const price = 25;
const cups = 4;

function formatPrice(amount) {
  return `${amount} birr`;
}

const lineTotal = (unit, qty = 1) => unit * qty;

function applyRule(total, rule) {
  return rule(total);
}

function header() {
  const title = `${shop} Order Desk`;
  return title;
}

function checkQty(qty) {
  if (qty < 1) {
    throw new Error("Quantity must be 1 or more");
  }
  return qty;
}

function test(label, actual, expected) {
  console.log(actual === expected ? `PASS ${label}` : `FAIL ${label}`);
}

console.log(formatPrice(price));
console.log(formatPrice(lineTotal(price, cups)));
console.log(formatPrice(lineTotal(40)));
console.log(formatPrice(applyRule(100, (total) => total - 10)));
console.log(header());

try {
  checkQty(0);
} catch (error) {
  console.log(error.message);
}

test("lineTotal", lineTotal(10, 3), 30);
test("default", lineTotal(10), 10);
```
+++
