import { hasFiles, mergeJava, parseFiles } from './javaFiles.js';
// Wraps a learner's Java program with a test harness for Java module projects.
// Checks are Java statements that use:
//   check("name", () -> condition, "hint")      a condition that may even throw: a throw counts as a FAIL
//   out                                         everything the learner's main() printed (a String)
//   runWithInput("line1\nline2")                runs main() again with that text as System.in, returns its output
//   close(a, b)                                 doubles equal within 0.01
// The learner's `public class Main` becomes package-private so that the public Checks class can hold main().

export function buildJavaCheckScript(code, checks, { interactive = false } = {}) {
  const userCode = hasFiles(code) ? mergeJava(parseFiles(code)) : code;   // several class files become one source
  const lines = userCode.split('\n');
  const isImport = (l) => /^\s*import\s+[\w.*]+;\s*$/.test(l);
  const imports = [...new Set(['import java.util.*;', 'import java.io.*;', 'import java.util.function.*;', ...lines.filter(isImport).map((l) => l.trim())])];
  const body = lines.filter((l) => !isImport(l)).join('\n').replace(/\bpublic\s+((?:final\s+)?class\s+Main\b)/, '$1');

  return `${imports.join('\n')}

${body}

public class Checks {
    static int total = 0, failed = 0;

    static void check(String name, BooleanSupplier cond, String hint) {
        boolean ok;
        String why = "";
        try { ok = cond.getAsBoolean(); }
        catch (Throwable t) { ok = false; why = " [threw " + t.getClass().getSimpleName() + (t.getMessage() != null ? ": " + t.getMessage() : "") + "]"; }
        total++;
        if (!ok) failed++;
        System.out.println((ok ? "PASS  " : "FAIL  ") + name + why + (ok || hint.isEmpty() ? "" : "  (" + hint + ")"));
    }

    static boolean close(double a, double b) { return Math.abs(a - b) <= 0.01; }

    static String runWithInput(String input) {
        InputStream realIn = System.in;
        PrintStream realOut = System.out;
        ByteArrayOutputStream buf = new ByteArrayOutputStream();
        try {
            System.setIn(new ByteArrayInputStream(input.getBytes()));
            System.setOut(new PrintStream(buf, true));
            Main.main(new String[0]);
        } catch (Throwable t) {
            System.out.println("[" + t.getClass().getSimpleName() + (t.getMessage() != null ? ": " + t.getMessage() : "") + "]");
        } finally {
            System.setIn(realIn);
            System.setOut(realOut);
        }
        return buf.toString();
    }

    public static void main(String[] args) {
        String out = "";
        if (!${interactive ? 'true' : 'false'}) {
            PrintStream realOut = System.out;
            ByteArrayOutputStream buf = new ByteArrayOutputStream();
            try {
                System.setOut(new PrintStream(buf, true));
                Main.main(new String[0]);
            } catch (Throwable t) {
                System.setOut(realOut);
                System.out.print(buf.toString());
                System.out.println("\\nYour program threw " + t + ", so the checks did not run.");
                return;
            } finally {
                System.setOut(realOut);
            }
            out = buf.toString();
            System.out.print(out);
        }
        final String finalOut = out;
        System.out.println("\\n--- checks ---");
        runChecks(finalOut);
        System.out.println(failed == 0 ? "ALL CHECKS PASSED" : failed + " of " + total + " checks failed");
    }

    static void runChecks(String out) {
${checks.split('\n').map((l) => (l ? '        ' + l : l)).join('\n')}
    }
}
`;
}
