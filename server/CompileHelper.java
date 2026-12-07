// A long-running Java compiler for the code runner.
//
// Starting `javac` costs a full JVM start-up plus warming up the compiler, which is slow on a small
// server. This helper starts once, keeps the compiler loaded (and JIT-warmed), and compiles each
// request in memory with the JDK's own compiler API. The output is the same text `javac` prints.
//
// Protocol (one request per line on stdin):  <output dir>\t<source file>[\t<more source files>...]
// Reply (one line on stdout):                DONE <exit code> <base64 of the compiler's output>
// No learner code runs here: annotation processing is off (-proc:none), so compiling is safe.
// -g keeps local variable names, so a NullPointerException names the variable ("name" is null)
// instead of "<local1>".
import javax.tools.JavaCompiler;
import javax.tools.ToolProvider;
import java.io.BufferedReader;
import java.io.ByteArrayOutputStream;
import java.io.InputStreamReader;
import java.io.PrintStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Base64;

public class CompileHelper {
    public static void main(String[] args) throws Exception {
        JavaCompiler compiler = ToolProvider.getSystemJavaCompiler();
        if (compiler == null) {
            System.out.println("NOCOMPILER");
            return;
        }
        warmUp(compiler);
        System.out.println("READY");
        System.out.flush();

        BufferedReader in = new BufferedReader(new InputStreamReader(System.in, StandardCharsets.UTF_8));
        String line;
        while ((line = in.readLine()) != null) {
            String[] parts = line.split("\t");      // output dir, then one or more source files
            if (parts.length < 2) continue;
            ByteArrayOutputStream buf = new ByteArrayOutputStream();
            PrintStream out = new PrintStream(buf, true, StandardCharsets.UTF_8);
            int code;
            try {
                java.util.List<String> argv = new java.util.ArrayList<>(java.util.List.of(
                        "-encoding", "UTF-8", "-g", "-proc:none", "-Xlint:none", "-d", parts[0]));
                for (int i = 1; i < parts.length; i++) argv.add(parts[i]);
                code = compiler.run(null, out, out, argv.toArray(new String[0]));
            } catch (Throwable t) {
                out.println("Compiler crashed: " + t);
                code = 2;
            }
            out.flush();
            System.out.println("DONE " + code + " " + Base64.getEncoder().encodeToString(buf.toByteArray()));
            System.out.flush();
        }
    }

    // Compile a few small programs at start-up so the first learner's compile is already fast.
    private static void warmUp(JavaCompiler compiler) throws Exception {
        Path dir = Files.createTempDirectory("warm");
        Path src = dir.resolve("Main.java");
        Files.writeString(src, "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n"
                + "        List<Integer> xs = new ArrayList<>();\n        for (int i = 0; i < 3; i++) xs.add(i);\n"
                + "        System.out.printf(\"%d %s%n\", xs.size(), String.join(\",\", \"a\", \"b\"));\n    }\n}\n");
        PrintStream quiet = new PrintStream(new ByteArrayOutputStream());
        for (int i = 0; i < 3; i++) {
            compiler.run(null, quiet, quiet, "-proc:none", "-d", dir.toString(), src.toString());
        }
    }
}
