# Project: The Order Form

Students want to order ahead and pick up their coffee between classes. Build Buna Corner's order form. It should be quick on a phone, clear with a screen reader, and stop the most common mistakes before anything is sent.

## What to build

1. **The form** sends with `method="post"` to `action="/order"`.
2. **Name:** a required text field named `name`, with `autocomplete="name"`.
3. **Phone:** a field named `phone` of type `tel` that only accepts 10 digits starting with `09` (`pattern`). Say the rule in its label or a hint.
4. **Drink:** a required drop-down named `drink` that starts with a "Choose a drink" option whose value is empty, then at least three drinks.
5. **Size:** a radio group named `size` with at least two options, inside a `fieldset` with a `legend`.
6. **Cups:** a required number field named `cups` from 1 to 10.
7. **Note:** a `textarea` named `note` for the barista.
8. **The button:** a submit button whose text says what happens (not `Submit`).

Every field needs a connected label. Press **Run**, fill the form in, and press your button: the terminal shows what would be sent. Then **Run checks**.

> **Tip:** Try to break your own form: send it empty, with a 9-digit phone number, with 0 cups. Each mistake should be stopped with a message.

+++ Full solution
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Order ahead | Buna Corner</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Order ahead</h1>
  <form action="/order" method="post">
    <label for="name">Name (required)</label>
    <input type="text" id="name" name="name" autocomplete="name" required>

    <label for="phone">Phone: 10 digits, starting with 09</label>
    <input type="tel" id="phone" name="phone" pattern="09[0-9]{8}" autocomplete="tel">

    <label for="drink">Drink</label>
    <select id="drink" name="drink" required>
      <option value="">Choose a drink</option>
      <option value="buna">Buna</option>
      <option value="macchiato">Macchiato</option>
      <option value="tea">Tea</option>
    </select>

    <fieldset>
      <legend>Size</legend>
      <input type="radio" id="small" name="size" value="small" checked>
      <label for="small">Small</label>
      <input type="radio" id="large" name="size" value="large">
      <label for="large">Large</label>
    </fieldset>

    <label for="cups">Cups</label>
    <input type="number" id="cups" name="cups" min="1" max="10" value="1" required>

    <label for="note">Note for the barista</label>
    <textarea id="note" name="note" rows="3"></textarea>

    <button type="submit">Place order</button>
  </form>

  <script src="script.js"></script>
</body>
</html>
```
+++
