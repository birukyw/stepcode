# Project: The Buna Corner Daily Board

The café's morning board needs a brain. The facts are ready in `script.js`: use decisions and loops to print the board to the console. Only `script.js` changes; the HTML is ready in the editor.

## The brief

1. **One script.** `script.js` is linked and holds all your code; no inline script.
2. **Open or closed.** Using `hour`, print `Open now` when it is between 7 (included) and 21 (not included), otherwise `Closed`. Use `&&`.
3. **Discount.** Using `cups`: 10 or more is 20%, 5 or more is 10%, otherwise 0%. Print `Discount: 20%` with an `if / else if / else` chain.
4. **Day special.** Use a `switch` on `day`: `"Sat"` and `"Sun"` print `Weekend special: honey cake`; anything else prints `Today: normal menu`.
5. **Member.** Print `Member: yes` or `Member: no` from `isMember` with a ternary.
6. **Menu.** Print each menu item on its own line as `- Buna`, `- Tea`, `- Honey cake` with a `for...of` loop over `menu`.
7. **Closing countdown.** With a `while` loop print `Closing in 3`, `Closing in 2`, `Closing in 1`, and nothing else after that.

> **Tip:** Work one part at a time and run after each. The board should print 10 lines in all.

+++ Full solution
The HTML is the starter's, unchanged:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Daily Board | Buna Corner</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Buna Corner Daily Board</h1>
  <p>Open the Console to see the board.</p>

  <script src="script.js"></script>
</body>
</html>
```

```js
const hour = 14;
const cups = 12;
const day = "Sat";
const isMember = true;
const menu = ["Buna", "Tea", "Honey cake"];

if (hour >= 7 && hour < 21) {
  console.log("Open now");
} else {
  console.log("Closed");
}

let discount;
if (cups >= 10) {
  discount = 20;
} else if (cups >= 5) {
  discount = 10;
} else {
  discount = 0;
}
console.log(`Discount: ${discount}%`);

switch (day) {
  case "Sat":
  case "Sun":
    console.log("Weekend special: honey cake");
    break;
  default:
    console.log("Today: normal menu");
}

console.log(isMember ? "Member: yes" : "Member: no");

for (const item of menu) {
  console.log(`- ${item}`);
}

let left = 3;
while (left > 0) {
  console.log(`Closing in ${left}`);
  left--;
}
```
+++
