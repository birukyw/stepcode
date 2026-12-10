import b from './project.md?raw';
import { web } from '../webStarter';

// Final project for Learn Web, track Pages (web-track-1). Checks run on the built page (see utils/webRuntime.js).
export default {
  moduleId: 'w1-5',
  project: {
    title: 'Your Profile Page',
    body: b,
    starter: {
      web: web('<!-- Milestone 2: skip link, header with nav -->\n\n<!-- Milestones 3-7: main with your sections, then the footer -->\n'),
    },
    checks: `const sectionWith = (id) => { const s = document.getElementById(id); return s && s.tagName === "SECTION" && s.querySelector("h2") ? s : null; };
check("1. head: lang, charset, viewport", () => (document.documentElement.getAttribute("lang") || "").trim() && $("head meta[charset]") && $('head meta[name="viewport"]'), "<html lang>, <meta charset>, <meta name=\\"viewport\\">")
check("1. head: a real title and a 50+ character description", () => document.title.trim() && !/^my page$/i.test(document.title.trim()) && ($('head meta[name="description"]') && ($('head meta[name="description"]').getAttribute("content") || "").trim().length >= 50), "<title>Your Name | Profile</title> and a meta description")
check("1. head: og:title and a favicon", () => $('head meta[property="og:title"]') && $('head link[rel~="icon"]'), "<meta property=\\"og:title\\"> and <link rel=\\"icon\\">")
check("2. the first link skips to #main, and main has that id", () => { const a = $("body a"); return a && a.getAttribute("href") === "#main" && $$("main").length === 1 && $("main").id === "main"; }, "<a href=\\"#main\\">Skip to main content</a> and <main id=\\"main\\">")
check("2. a header nav with 3+ links that all reach an id", () => { const ls = $$("header nav a").filter((a) => /^#./.test(a.getAttribute("href") || "")); return ls.length >= 3 && ls.every((a) => document.getElementById(a.getAttribute("href").slice(1))); }, "<header><nav><ul><li><a href=\\"#about\\">... (three or more)")
check("3. one h1 in main, and an about section", () => $$("h1").length === 1 && $("main h1") && sectionWith("about"), "<h1> in main; <section id=\\"about\\"><h2>...")
check("3. about: a sized picture with alt, and strong or em text", () => { const s = sectionWith("about"); return s && [...s.querySelectorAll("img")].some((i) => (i.getAttribute("alt") || "").trim() && /^\\d+$/.test(i.getAttribute("width") || "") && /^\\d+$/.test(i.getAttribute("height") || "")) && s.querySelector("p strong, p em"); }, "<img src alt width height> and a <p> with <strong> or <em>")
check("4. learning: a list of 3+ items", () => { const s = sectionWith("learning"); return s && [...s.querySelectorAll("ul, ol")].some((l) => l.querySelectorAll(":scope > li").length >= 3); }, "<section id=\\"learning\\"><h2>...</h2><ul> three <li>")
check("5. projects: a table with caption, 3+ column headers and 2+ rows", () => { const s = sectionWith("projects"); const t = s && s.querySelector("table"); if (!t || !t.querySelector(":scope > caption") || t.querySelectorAll("thead th[scope=col]").length < 3 || !/<tbody/i.test(files.html)) return false; const rows = [...t.querySelectorAll("tbody tr")]; const width = (r) => [...r.children].reduce((n, c) => n + (+c.getAttribute("colspan") || 1), 0); return rows.length >= 2 && rows.every((r) => width(r) === t.querySelectorAll("thead th").length); }, "caption, thead with th scope=\\"col\\", tbody rows of the same width")
check("6. contact: a form posting to /contact", () => { const s = sectionWith("contact"); const f = s && s.querySelector("form"); return f && f.getAttribute("action") === "/contact" && (f.getAttribute("method") || "").toLowerCase() === "post"; }, "<section id=\\"contact\\"> with <form action=\\"/contact\\" method=\\"post\\">")
check("6. contact: required name and email, a required topic, a message", () => { const f = $("#contact form"); if (!f) return false; const q = (s) => f.querySelector(s); const t = q("select[name=topic]"); return q("input[name=name][required]") && q("input[type=email][required]") && t && t.required && t.options.length >= 2 && t.options[0].value === "" && q("textarea"); }, "name and email required, <select name=\\"topic\\" required> starting with value=\\"\\", a <textarea>")
check("6. contact: labels for every field and a clear submit button", () => { const f = $("#contact form"); return f && [...f.querySelectorAll("input, select, textarea")].every((i) => i.labels && i.labels.length) && [...f.querySelectorAll("button")].some((b) => b.type === "submit" && b.textContent.trim() && !/^submit$/i.test(b.textContent.trim())); }, "<label for> on each field; <button type=\\"submit\\">Send message</button>")
check("7. an FAQ of two details, and a footer with © and an address", () => $$("details > summary").length >= 2 && $("footer") && /©/.test($("footer").textContent) && $("footer address a[href^=mailto]"), "<details><summary> twice; <footer> with &copy; and <address><a href=\\"mailto:...\\">")
check("8. clean: unique ids, alt everywhere, no skipped headings", () => { const ids = $$("[id]").map((e) => e.id); if (new Set(ids).size !== ids.length) return false; if (!$$("img").every((i) => i.hasAttribute("alt"))) return false; let p = 0; for (const h of $$("h1,h2,h3,h4,h5,h6")) { const n = +h.tagName[1]; if (n > p + 1) return false; p = n; } return true; }, "Check ids, alt attributes and heading levels.")`,
  },
};
