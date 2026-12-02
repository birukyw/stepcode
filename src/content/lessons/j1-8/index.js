import b1 from './j1.8.1.md?raw';
import b2 from './j1.8.2.md?raw';
import b3 from './j1.8.3.md?raw';
import b4 from './j1.8.4.md?raw';
import b5 from './j1.8.5.md?raw';
import b6 from './j1.8.6.md?raw';
import projectBody from './project.md?raw';

export default {
  lessons: {
    'j1.8.1': {
      body: b1,
      starter: {
        java: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> tasks = new ArrayList<>();
        tasks.add("wash up");
        tasks.add("homework");
        tasks.add(1, "feed cat");
        System.out.println(tasks + " size " + tasks.size());
        tasks.remove("wash up");
        System.out.println(tasks.get(0));
    }
}
`,
      },
    },
    'j1.8.2': {
      body: b2,
      starter: {
        java: `import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        String text = "the cat and the hat and the bat";
        Map<String, Integer> counts = new TreeMap<>();
        for (String word : text.split(" ")) {
            counts.put(word, counts.getOrDefault(word, 0) + 1);
        }
        System.out.println(counts);
    }
}
`,
      },
    },
    'j1.8.3': {
      body: b3,
      starter: {
        java: `import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Set;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Set<String> tags = new TreeSet<>();
        for (String t : new String[] {"java", "loops", "java", "sets"}) {
            System.out.println(t + " new? " + tags.add(t));
        }
        System.out.println(tags);

        Deque<String> line = new ArrayDeque<>();
        line.offer("Ana");
        line.offer("Ben");
        System.out.println("serving " + line.poll() + ", waiting " + line);
    }
}
`,
      },
    },
    'j1.8.4': {
      body: b4,
      starter: {
        java: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> nums = new ArrayList<>(List.of(2, 4, 5, 6, 8));
        nums.removeIf(n -> n % 2 == 0);
        System.out.println(nums);
    }
}
`,
      },
    },
    'j1.8.5': {
      body: b5,
      starter: {
        java: `import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

record Player(String name, int score) {
}

public class Main {
    public static void main(String[] args) {
        List<Player> board = new ArrayList<>(List.of(
            new Player("Kai", 90), new Player("Ana", 95), new Player("Bea", 90)));
        board.sort(Comparator.comparingInt(Player::score).reversed().thenComparing(Player::name));
        System.out.println(board);
    }
}
`,
      },
    },
    'j1.8.6': {
      body: b6,
      starter: {
        java: `import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> words = List.of("kiwi", "apple", "fig", "banana", "cherry");
        List<String> result = words.stream()
            .filter(w -> w.length() > 3)
            .map(String::toUpperCase)
            .sorted()
            .toList();
        System.out.println(result);
    }
}
`,
      },
    },
  },

  quiz: {
    pass: 0.7,
    questions: [
      {
        q: 'What is the main advantage of an ArrayList over an array?',
        options: ['It is always faster', 'It grows and shrinks automatically', 'It can hold primitive ints', 'It is sorted'],
        answer: 1,
        explain: 'An ArrayList resizes itself and provides add, insert and remove methods.',
      },
      {
        q: 'For an ArrayList<Integer> holding [5, 6, 7], what does `list.remove(1)` remove?',
        options: ['The value 1', 'The item at index 1, which is 6', 'Nothing', 'The first item'],
        answer: 1,
        explain: 'remove(int) removes by index. Use remove(Integer.valueOf(1)) to remove the value 1.',
      },
      {
        q: 'What does `map.put("pears", 9)` do if "pears" is already a key?',
        options: ['Adds a second entry', 'Replaces the old value', 'Throws an exception', 'Ignores the call'],
        answer: 1,
        explain: 'Keys are unique; put replaces the value for an existing key.',
      },
      {
        q: 'Which line correctly adds 1 to the count for `w`?',
        options: ['counts.get(w)++;', 'counts.put(w, counts.getOrDefault(w, 0) + 1);', 'counts.add(w, 1);', 'counts.put(w, counts.get(w) + 1);'],
        answer: 1,
        explain: 'getOrDefault handles a word that is not in the map yet; get would return null and crash.',
      },
      {
        q: 'Which collection is best for asking "have I seen this ID before?" millions of times?',
        options: ['ArrayList', 'HashSet', 'An array', 'ArrayDeque'],
        answer: 1,
        explain: 'HashSet.contains is nearly instant; a list checks items one by one.',
      },
      {
        q: 'In what order does a HashMap iterate over its keys?',
        options: ['Insertion order', 'Sorted order', 'No guaranteed order', 'Reverse insertion order'],
        answer: 2,
        explain: 'Use LinkedHashMap for insertion order or TreeMap for sorted keys.',
      },
      {
        q: 'What happens if you remove items from a list inside a for-each loop over it?',
        options: ['It works fine', 'ConcurrentModificationException', 'Items are skipped silently', 'The list is copied'],
        answer: 1,
        explain: 'Use removeIf, an Iterator with it.remove(), or loop backwards with an index.',
      },
      {
        q: 'Why is `Integer.compare(a, b)` better than `a - b` in a comparator?',
        options: ['It is shorter', 'a - b can overflow and give the wrong sign', 'Subtraction is not allowed', 'It sorts in reverse'],
        answer: 1,
        explain: 'For very large or very negative values, the subtraction wraps around.',
      },
      {
        q: 'What does `Comparator.comparing(Song::artist).thenComparing(Song::title)` do?',
        options: ['Sorts by title only', 'Sorts by artist, and by title for songs with the same artist', 'Sorts by artist in reverse', 'Compares artist with title'],
        answer: 1,
        explain: 'thenComparing is a tie-breaker used only when the first comparison is equal.',
      },
      {
        q: 'What does this produce?',
        code: 'List.of(5, 12, 7, 20).stream()\n    .filter(n -> n > 6)\n    .map(n -> n * 2)\n    .toList()',
        options: ['[10, 24, 14, 40]', '[24, 14, 40]', '[12, 7, 20]', '[24, 40]'],
        answer: 1,
        explain: 'filter keeps 12, 7 and 20; map doubles each.',
      },
    ],
  },

  project: {
    title: 'Music Library Report',
    body: projectBody,
    starter: {
      java: `import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;
import java.util.TreeSet;

record Track(String title, String artist, String genre, int seconds, int plays) {
}

public class Main {
    static List<Track> parse(List<String> lines) {
        List<Track> tracks = new ArrayList<>();
        // for each line: split on ";", check there are 5 parts,
        // parse the numbers (try/catch), add a Track; otherwise print "skipped: " + line
        return tracks;
    }

    static Map<String, Integer> playsByArtist(List<Track> tracks) {
        return new TreeMap<>();
    }

    static Set<String> genres(List<Track> tracks) {
        return new TreeSet<>();
    }

    static List<Track> top(List<Track> tracks, int n) {
        return new ArrayList<>();
    }

    static List<String> titlesInGenre(List<Track> tracks, String genre) {
        return new ArrayList<>();
    }

    static int totalSeconds(List<Track> tracks) {
        return 0;
    }

    public static void main(String[] args) {
        List<String> lines = List.of(
            "Morning Run;Kite;pop;215;120",
            "Deep Focus;Ola;ambient;342;310",
            "broken line",
            "Night Drive;Kite;synthwave;188;95",
            "Afterglow;Kite;pop;201;310",
            "Rainfall;Ola;ambient;lots;12",
            "Bright;Mira;pop;176;64");
        List<Track> tracks = parse(lines);
        System.out.println(tracks.size() + " tracks");
        System.out.println("plays by artist: " + playsByArtist(tracks));
        System.out.println("genres: " + genres(tracks));
        for (Track t : top(tracks, 3)) {
            System.out.println("top: " + t.title() + " (" + t.plays() + ")");
        }
        System.out.println("pop: " + titlesInGenre(tracks, "POP"));
        int total = totalSeconds(tracks);
        System.out.printf("total time %d:%02d%n", total / 60, total % 60);
    }
}
`,
    },
    checks: `List<Track> lib = List.of(
    new Track("Zebra", "Ola", "jazz", 100, 7),
    new Track("Apple", "Kite", "pop", 200, 50),
    new Track("Mango", "Ola", "pop", 150, 50),
    new Track("Kiwi", "Kite", "Jazz", 90, 3),
    new Track("Lime", "Bea", "rock", 60, 80));
List<Track> parsed = Main.parse(List.of("A;X;pop;10;1", " B ; Y ; rock ; 20 ; 2 ", "bad", "C;Z;pop;ten;3", "D;Z;pop;5", "E;Z;pop;30;x"));
check("parse keeps valid lines and trims", () -> parsed.size() == 2 && parsed.get(0).equals(new Track("A", "X", "pop", 10, 1)) && parsed.get(1).equals(new Track("B", "Y", "rock", 20, 2)), "split on ; and trim each part");
String out2 = runWithInput("");
check("parse reports skipped lines", () -> out2.contains("skipped: broken line") && out2.contains("skipped: Rainfall;Ola;ambient;lots;12"), "print skipped: followed by the line, then continue");
check("playsByArtist", () -> Main.playsByArtist(lib).equals(Map.of("Ola", 57, "Kite", 53, "Bea", 80)), "add up the plays for each artist");
check("playsByArtist is sorted by artist", () -> Main.playsByArtist(lib).toString().equals("{Bea=80, Kite=53, Ola=57}"), "use a TreeMap");
check("genres, once each, sorted", () -> Main.genres(lib).toString().equals("[Jazz, jazz, pop, rock]"), "a TreeSet of every genre as written");
check("top 3 with alphabetical tie-break", () -> Main.top(lib, 3).equals(List.of(lib.get(4), lib.get(1), lib.get(2))), "most plays first; equal plays by title");
check("top does not reorder the input", () -> { List<Track> copy = new ArrayList<>(lib); Main.top(copy, 2); return copy.equals(lib); }, "sort a copy, not the list you were given");
check("top with n larger than the library", () -> Main.top(lib, 10).size() == 5 && Main.top(List.of(), 3).isEmpty(), "Math.min(n, size)");
check("titlesInGenre ignores case and sorts", () -> Main.titlesInGenre(lib, "JAZZ").equals(List.of("Kiwi", "Zebra")) && Main.titlesInGenre(lib, "pop").equals(List.of("Apple", "Mango")), "equalsIgnoreCase, then sorted titles");
check("titlesInGenre with no matches", () -> Main.titlesInGenre(lib, "metal").isEmpty(), "return an empty list, not null");
check("totalSeconds", () -> Main.totalSeconds(lib) == 600 && Main.totalSeconds(List.of()) == 0, "add up the seconds");
check("the report", () -> out.contains("5 tracks") && out.contains("plays by artist: {Kite=525, Mira=64, Ola=310}") && out.contains("top: Afterglow (310)") && out.contains("total time 18:42"), "run main and compare with the expected report");`,
  },
};
