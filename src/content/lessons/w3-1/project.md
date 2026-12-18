# Project: The Buna Corner Till

The café's till needs a brain. The prices and counts are ready in `script.js`: work out the bill and print a receipt to the console. Only `script.js` changes; the HTML is ready in the editor.

## The brief

1. **One script.** `script.js` is linked and holds all your code; no inline script.
2. **Subtotal.** A `const` called `subtotal`, worked out from the two prices and the two counts.
3. **Tax and total.** A `const` called `tax` that is 15% of `subtotal`, and a `const` called `total` that adds them.
4. **Item lines.** Print `Buna x 3 = 75 birr` and then `Honey cake x 2 = 80 birr`, using template literals and the count variables.
5. **Subtotal and tax lines.** Print `Subtotal: 155 birr` and `Tax: 23.25 birr` (two decimals for the tax).
6. **Total line.** Print `Total: 178.25 birr` with two decimals.
7. **Pay line.** Print `Pay: 179 birr`, the total rounded **up** with `Math.ceil`.

> **Tip:** Work one line at a time and run after each. If you see an error, read its type and line number first.

+++ Full solution
The HTML is the starter's, unchanged:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Till | Buna Corner</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Buna Corner Till</h1>
  <p>Open the Console to see the receipt.</p>

  <script src="script.js"></script>
</body>
</html>
```

```js
const bunaPrice = 25;
const cakePrice = 40;
const bunaCount = 3;
const cakeCount = 2;

const subtotal = bunaPrice * bunaCount + cakePrice * cakeCount;
const tax = subtotal * 0.15;
const total = subtotal + tax;

console.log(`Buna x ${bunaCount} = ${bunaPrice * bunaCount} birr`);
console.log(`Honey cake x ${cakeCount} = ${cakePrice * cakeCount} birr`);
console.log(`Subtotal: ${subtotal} birr`);
console.log(`Tax: ${tax.toFixed(2)} birr`);
console.log(`Total: ${total.toFixed(2)} birr`);
console.log(`Pay: ${Math.ceil(total)} birr`);
```
+++
