# Project: Music Library Report

Music apps show you "your year in music": your most played songs, your top artists, your genres. In this project you build the engine behind such a report. It reads a library exported as text lines, skips the broken ones, and answers questions about it with the right collection for each job: a **list** of records, a **map** of totals, a **set** of genres, a **sorted** top list, and a **stream** or two.

The checks call your methods directly with their own libraries, so keep the exact names and types below.

## The data

Each line describes one track: title, artist, genre, length in seconds, and play count, separated by semicolons.

```tree
Morning Run;Kite;pop;215;120
Deep Focus;Ola;ambient;342;310
```

Store each track as a record:

```py
record Track(String title, String artist, String genre, int seconds, int plays)
```

## The methods

| Method | Returns |
|---|---|
| `static List<Track> parse(List<String> lines)` | a Track for every valid line, in order. A line is invalid if it does not have exactly 5 parts, or if the seconds or plays are not whole numbers; print `skipped: ` followed by the line, and carry on. Trim spaces around each part. |
| `static Map<String, Integer> playsByArtist(List<Track> tracks)` | each artist's **total** plays, with artists in alphabetical order (a `TreeMap`) |
| `static Set<String> genres(List<Track> tracks)` | every genre once, sorted (a `TreeSet`) |
| `static List<Track> top(List<Track> tracks, int n)` | the `n` most played tracks, most plays first, ties in alphabetical order of title; fewer if there are fewer tracks. Must **not** reorder the list it was given. |
| `static List<String> titlesInGenre(List<Track> tracks, String genre)` | titles in that genre (ignoring upper/lower case), sorted alphabetically |
| `static int totalSeconds(List<Track> tracks)` | the total length of all tracks |

## What main prints

The starter's `main` already builds a small library and prints a report. When your methods work, it prints:

```tree
skipped: broken line
skipped: Rainfall;Ola;ambient;lots;12
5 tracks
plays by artist: {Kite=525, Mira=64, Ola=310}
genres: [ambient, pop, synthwave]
top: Afterglow (310)
top: Deep Focus (310)
top: Morning Run (120)
pop: [Afterglow, Bright, Morning Run]
total time 18:42
```

## Plan

1. **parse**: `split(";")`, check the length, and use try/catch around `Integer.parseInt` (lesson J1.7.5).
2. **playsByArtist**: the counting pattern from lesson J1.8.2, adding plays instead of 1.
3. **genres**: add every genre to a `TreeSet`.
4. **top**: copy the list (`new ArrayList<>(tracks)`), sort the copy with a comparator (lesson J1.8.5), and return the first `n` items (`subList`, with `Math.min` so a short library still works).
5. **titlesInGenre** and **totalSeconds**: a short stream each (lesson J1.8.6), or a loop if you prefer.

The starter has every method with a placeholder body, so it compiles from the first Run.

+++ Hint: the top comparator
```py
Comparator.comparingInt(Track::plays).reversed().thenComparing(Track::title)
```
`.reversed()` comes before `thenComparing`, so only the plays are reversed.
+++

+++ Full solution
Try it yourself first: each failing check says what it tried.

```java
import java.util.ArrayList;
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
        for (String line : lines) {
            String[] p = line.split(";");
            if (p.length != 5) {
                System.out.println("skipped: " + line);
                continue;
            }
            try {
                int seconds = Integer.parseInt(p[3].trim());
                int plays = Integer.parseInt(p[4].trim());
                tracks.add(new Track(p[0].trim(), p[1].trim(), p[2].trim(), seconds, plays));
            } catch (NumberFormatException e) {
                System.out.println("skipped: " + line);
            }
        }
        return tracks;
    }

    static Map<String, Integer> playsByArtist(List<Track> tracks) {
        Map<String, Integer> totals = new TreeMap<>();
        for (Track t : tracks) {
            totals.put(t.artist(), totals.getOrDefault(t.artist(), 0) + t.plays());
        }
        return totals;
    }

    static Set<String> genres(List<Track> tracks) {
        Set<String> all = new TreeSet<>();
        for (Track t : tracks) {
            all.add(t.genre());
        }
        return all;
    }

    static List<Track> top(List<Track> tracks, int n) {
        List<Track> sorted = new ArrayList<>(tracks);
        sorted.sort(Comparator.comparingInt(Track::plays).reversed().thenComparing(Track::title));
        return sorted.subList(0, Math.min(n, sorted.size()));
    }

    static List<String> titlesInGenre(List<Track> tracks, String genre) {
        return tracks.stream()
            .filter(t -> t.genre().equalsIgnoreCase(genre))
            .map(Track::title)
            .sorted()
            .toList();
    }

    static int totalSeconds(List<Track> tracks) {
        return tracks.stream().mapToInt(Track::seconds).sum();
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
```

Every method picks the collection that fits its question: a `TreeMap` for "total per artist, in order", a `TreeSet` for "which genres, once each", a sorted **copy** for "the top n" (so the caller's list is never reordered behind its back), and streams for the filter-and-collect jobs.
+++
