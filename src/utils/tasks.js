// "YOUR TASK" boxes at the end of lesson parts. In the markdown they are ```task fences:
//
//   ```task
//   Make a variable `city` with your city and print it.
//   ---hint
//   city = "Addis Ababa"
//   ---check
//   check("city is text", isinstance(ns.get("city"), str), "city = \"...\"")
//   ---solution
//   city = "Adama"
//   print(city)
//   ```
//
// A choice task uses ---choices (one "- option" per line), ---answer (0-based) and ---explain instead of ---check.

const MARK = /^---(hint|check|solution|choices|answer|explain)\s*$/;

export function parseTask(text) {
  const parts = { prompt: [] };
  let cur = 'prompt';
  text.replace(/\r\n/g, '\n').split('\n').forEach((line) => {
    const m = line.match(MARK);
    if (m) { cur = m[1]; parts[cur] = []; return; }
    parts[cur].push(line);
  });
  const get = (k) => (parts[k] ? parts[k].join('\n').trim() : '');
  const checks = get('check');
  const choices = parts.choices ? get('choices').split('\n').filter((l) => /^-\s+/.test(l)).map((l) => l.replace(/^-\s+/, '')) : null;
  return {
    prompt: get('prompt'),
    hint: get('hint'),
    checks,
    solution: get('solution'),
    choices,
    answer: parts.answer ? parseInt(get('answer'), 10) : null,
    explain: get('explain'),
    interactive: /run_with_inputs|runWithInput/.test(checks),
  };
}

// Raw texts of every task fence in a lesson body, in order.
export function lessonTasks(body) {
  const out = [];
  const lines = (body || '').replace(/\r\n/g, '\n').split('\n');
  let inTask = false; let inFence = false; let buf = [];
  lines.forEach((line) => {
    if (inTask) {
      if (line.startsWith('```')) { out.push(buf.join('\n')); inTask = false; buf = []; } else buf.push(line);
      return;
    }
    if (line.startsWith('```')) {
      if (!inFence && /^```task\b/.test(line)) { inTask = true; return; }
      inFence = !inFence;
    }
  });
  return out;
}

export const countTasks = (md) => lessonTasks(md).length;
export const taskKey = (lessonId, n) => `task:${lessonId}:${n}`;
