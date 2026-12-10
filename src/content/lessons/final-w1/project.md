# Final Project: Your Profile Page

You made it to the end of the Pages track. This final project uses **everything** from it to build one complete page about you: the kind of page a developer puts online so classmates, teachers and future employers can find them.

It is bigger than the module projects, so it is split into **milestones**. Build them in order, Run after each, and watch the checks turn green group by group. Write about yourself for real (or invent a character, if you prefer): it is your page.

## What you will use

| Idea | Where it appears | Module |
|---|---|---|
| boilerplate, head, sharing tags | milestone 1 | 1.2, 1.5 |
| landmarks, skip link, nav | milestone 2 | 1.5 |
| headings, text elements, images | milestone 3 | 1.2, 1.3 |
| lists | milestone 4 | 1.3 |
| tables | milestone 5 | 1.3 |
| forms, labels, validation | milestone 6 | 1.4 |
| details, footer, address | milestone 7 | 1.5 |
| clean, valid, accessible HTML | everywhere | 1.5 |

## Milestone 1: The head

- `<html lang="...">`, the charset and viewport metas.
- A **title** with your name, for example `Sara Tesfaye | Profile` (not `My page`).
- A **description** of at least 50 characters.
- `og:title`, and a **favicon** (`images/logo.png` is fine).

## Milestone 2: Getting around

- A **skip link** as the first link: `Skip to main content` to `#main`.
- A `header` with your name and a `nav` holding a list of links to **at least three sections** of the page (`#about`, `#learning`, `#projects`, `#contact`...). Every link must reach an `id` that exists.
- One `main` with `id="main"`.

## Milestone 3: About you

- One `h1` in main with your name.
- A `section` with `id="about"`, an `h2`, a **picture** (use an example file such as `images/cup.png`) with alt text, `width` and `height`, and a paragraph about you that uses at least one `strong` or `em`.

## Milestone 4: What you are learning

- A `section` with `id="learning"` and an `h2`, holding a **list** of at least three things you are learning or want to learn.

## Milestone 5: Projects

- A `section` with `id="projects"` and an `h2`, holding a **table** of things you have built (the module projects count!) with a `caption`, a `thead` of at least three `th scope="col"` headers (for example Project, Module, What I learned), and a `tbody` with at least two rows. Every row has the same number of cells.

## Milestone 6: Contact

- A `section` with `id="contact"` and an `h2`, holding a **form** that posts to `/contact`, with:
  - a required name field,
  - a required `email` field,
  - a drop-down `topic` that starts with an empty "Choose a topic" option, and is required,
  - a `textarea` for the message,
  - a submit button whose text says what happens.
- Every field has a connected label.

## Milestone 7: FAQ and footer

- At least two `details` with `summary` (questions people ask you).
- A `footer` with `&copy;`, the year and your name, and an `address` with an email link.

## Milestone 8: Clean

- Unique ids, `alt` on every image, no skipped heading levels.
- Tab through the whole page once: everything reachable, in a sensible order.

> **Tip:** When you finish, paste your HTML into `validator.w3.org/nu`. Zero errors is a great feeling.

+++ Full solution
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Sara Tesfaye | Profile</title>
  <meta name="description" content="Sara Tesfaye, first-year student learning web development, Python and data structures in Addis Ababa.">
  <meta property="og:title" content="Sara Tesfaye">
  <link rel="icon" href="images/logo.png">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <a href="#main">Skip to main content</a>
  <header>
    <p>Sara Tesfaye</p>
    <nav>
      <ul>
        <li><a href="#about">About</a></li>
        <li><a href="#learning">Learning</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>

  <main id="main">
    <h1>Sara Tesfaye</h1>

    <section id="about">
      <h2>About me</h2>
      <img src="images/cup.png" alt="A cup of buna, my study fuel" width="256" height="256">
      <p>I study computer science and I am <strong>learning to build websites</strong>, one page at a time.</p>
    </section>

    <section id="learning">
      <h2>What I am learning</h2>
      <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
      </ul>
    </section>

    <section id="projects">
      <h2>Projects</h2>
      <table>
        <caption>Things I have built</caption>
        <thead>
          <tr><th scope="col">Project</th><th scope="col">Module</th><th scope="col">What I learned</th></tr>
        </thead>
        <tbody>
          <tr><td>Buna Corner's First Page</td><td>1.1</td><td>Three files, one page</td></tr>
          <tr><td>The Order Form</td><td>1.4</td><td>Labels and validation</td></tr>
        </tbody>
      </table>
    </section>

    <section id="contact">
      <h2>Contact me</h2>
      <form action="/contact" method="post">
        <label for="name">Name</label>
        <input type="text" id="name" name="name" autocomplete="name" required>
        <label for="email">Email</label>
        <input type="email" id="email" name="email" autocomplete="email" required>
        <label for="topic">Topic</label>
        <select id="topic" name="topic" required>
          <option value="">Choose a topic</option>
          <option value="study">Studying together</option>
          <option value="project">A project</option>
        </select>
        <label for="message">Message</label>
        <textarea id="message" name="message" rows="4"></textarea>
        <button type="submit">Send message</button>
      </form>
    </section>

    <section id="faq">
      <h2>Questions</h2>
      <details>
        <summary>Which language did you learn first?</summary>
        <p>Python, then HTML.</p>
      </details>
      <details>
        <summary>Can we study together?</summary>
        <p>Yes: send me a message.</p>
      </details>
    </section>
  </main>

  <footer>
    <p>&copy; 2027 Sara Tesfaye</p>
    <address><a href="mailto:sara@example.com">sara@example.com</a></address>
  </footer>

  <script src="script.js"></script>
</body>
</html>
```
+++
