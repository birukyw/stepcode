// Lesson snippets may be just a few statements. Before they run, wrap them in a complete program:
// import lines move to the top, and everything else goes inside main(). Full programs pass through unchanged.
export function wrapJava(text) {
  if (/\b(class|record|interface|enum)\s+\w+/.test(text)) return text;
  const lines = text.split('\n');
  const imports = lines.filter((l) => /^\s*import\s+[\w.*]+;\s*$/.test(l));
  const body = lines.filter((l) => !/^\s*import\s+[\w.*]+;\s*$/.test(l));
  while (body.length && !body[body.length - 1].trim()) body.pop();
  const indented = body.map((l) => (l ? '        ' + l : l)).join('\n');
  return `${imports.length ? imports.join('\n') + '\n\n' : ''}public class Main {\n    public static void main(String[] args) {\n${indented}\n    }\n}\n`;
}
