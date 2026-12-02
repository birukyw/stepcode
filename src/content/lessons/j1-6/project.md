# Project: Library Desk

Time to put the whole module together. You will build the software behind a small library's front desk, from three types that work together:

- **`Book`**, a **record**: an ISBN (the book's unique code), a title and an author. Two books with the same data are the same book.
- **`Member`**, a **class**: each member gets the next ID number automatically and can borrow at most 3 books at a time.
- **`Library`**, a **class** that stores the books, knows who has borrowed which one, and enforces the rules.

The checks for this project build your objects and call your methods directly, so use exactly the names below.

## Book

```py
record Book(String isbn, String title, String author)
```

A compact constructor rejects `null` for any field (use `Objects.requireNonNull`), and throws an `IllegalArgumentException` if the ISBN is blank.

## Member

| Member | Contract |
|---|---|
| `Member(String name)` | rejects a `null` name; gives the member the next ID: 1, 2, 3, ... (a `static` counter) |
| `int getId()`, `String getName()` | getters |
| `int getBorrowedCount()` | how many books the member has right now |
| `boolean canBorrow()` | `true` while the member has fewer than 3 books |
| `void recordBorrow()`, `void recordReturn()` | add or remove one from the count (the Library calls these) |
| `toString()` | `#1 Ada` |

All fields are `private`, and the ID and name are `final`.

## Library

Keep two **parallel arrays** of capacity 50 (lesson J1.4.2): `Book[] books` and `Member[] borrowers`, plus a `count`. `borrowers[i]` is the member who has `books[i]`, or `null` if it is on the shelf. Here `null` means "nobody", on purpose (lesson J1.6.6).

| Method | Contract |
|---|---|
| `boolean addBook(Book book)` | adds the book; `false` if a book with the same ISBN is already there (or the library is full) |
| `Book findByIsbn(String isbn)` | the book, or `null` if there is none |
| `boolean borrow(String isbn, Member member)` | `false` if the ISBN is unknown, the book is already out, or the member already has 3 books; otherwise records the loan and returns `true` |
| `boolean giveBack(String isbn)` | `false` if the ISBN is unknown or the book is not out; otherwise clears the loan |
| `int available()` | how many books are on the shelf |
| `String status(String isbn)` | `"available"`, `"borrowed by Ada"`, or `"unknown"` |

## main

`main` is yours: build a small library and try things out. The starter's `main` already prints a few results. When everything works, it prints:

```tree
#1 Ada, #2 Bo
true
false
borrowed by Ada
Book[isbn=978-0141439518, title=Emma, author=Jane Austen]
available: 2
available, available: 3
```

## Plan

1. **Book** first: the record line plus a compact constructor with the checks.
2. **Member**: private fields, the static counter, getters, the three small methods, `toString` with `@Override`.
3. **Library**: start with a private helper `int indexOf(String isbn)` that returns the position of a book, or `-1`. Almost every other method is then a few lines on top of it.
4. Run `main` after each step. The starter compiles from the start: every method has a placeholder body for you to replace.

+++ Hint: the indexOf helper
```py
private int indexOf(String isbn) {
    for (int i = 0; i < count; i++) {
        if (books[i].isbn().equals(isbn)) {
            return i;
        }
    }
    return -1;
}
```
Compare ISBNs with `equals`, never `==` (lesson J1.6.5).
+++

+++ Hint: borrow
Check every way it can fail first (guard clauses), then do the work: store the member in `borrowers[i]` and call `member.recordBorrow()`.
+++

+++ Full solution
Try it yourself first: each failing check says what it tried.

```java
import java.util.Objects;

record Book(String isbn, String title, String author) {
    Book {
        Objects.requireNonNull(isbn, "isbn");
        Objects.requireNonNull(title, "title");
        Objects.requireNonNull(author, "author");
        if (isbn.isBlank()) {
            throw new IllegalArgumentException("isbn must not be blank");
        }
    }
}

class Member {
    static final int LIMIT = 3;
    private static int nextId = 1;

    private final int id;
    private final String name;
    private int borrowedCount;

    Member(String name) {
        this.name = Objects.requireNonNull(name, "name");
        this.id = nextId++;
    }

    int getId() {
        return id;
    }

    String getName() {
        return name;
    }

    int getBorrowedCount() {
        return borrowedCount;
    }

    boolean canBorrow() {
        return borrowedCount < LIMIT;
    }

    void recordBorrow() {
        borrowedCount++;
    }

    void recordReturn() {
        borrowedCount--;
    }

    @Override
    public String toString() {
        return "#" + id + " " + name;
    }
}

class Library {
    private final Book[] books = new Book[50];
    private final Member[] borrowers = new Member[50];
    private int count = 0;

    boolean addBook(Book book) {
        if (count == books.length || indexOf(book.isbn()) != -1) {
            return false;
        }
        books[count] = book;
        count++;
        return true;
    }

    private int indexOf(String isbn) {
        for (int i = 0; i < count; i++) {
            if (books[i].isbn().equals(isbn)) {
                return i;
            }
        }
        return -1;
    }

    Book findByIsbn(String isbn) {
        int i = indexOf(isbn);
        return i == -1 ? null : books[i];
    }

    boolean borrow(String isbn, Member member) {
        int i = indexOf(isbn);
        if (i == -1 || borrowers[i] != null || !member.canBorrow()) {
            return false;
        }
        borrowers[i] = member;
        member.recordBorrow();
        return true;
    }

    boolean giveBack(String isbn) {
        int i = indexOf(isbn);
        if (i == -1 || borrowers[i] == null) {
            return false;
        }
        borrowers[i].recordReturn();
        borrowers[i] = null;
        return true;
    }

    int available() {
        int free = 0;
        for (int i = 0; i < count; i++) {
            if (borrowers[i] == null) free++;
        }
        return free;
    }

    String status(String isbn) {
        int i = indexOf(isbn);
        if (i == -1) return "unknown";
        if (borrowers[i] == null) return "available";
        return "borrowed by " + borrowers[i].getName();
    }
}

public class Main {
    public static void main(String[] args) {
        Library lib = new Library();
        lib.addBook(new Book("978-0441013593", "Dune", "Frank Herbert"));
        lib.addBook(new Book("978-0141439518", "Emma", "Jane Austen"));
        lib.addBook(new Book("978-0441569595", "Neuromancer", "William Gibson"));
        Member ada = new Member("Ada");
        Member bo = new Member("Bo");
        System.out.println(ada + ", " + bo);
        System.out.println(lib.borrow("978-0441013593", ada));
        System.out.println(lib.borrow("978-0441013593", bo));
        System.out.println(lib.status("978-0441013593"));
        System.out.println(lib.findByIsbn("978-0141439518"));
        System.out.println("available: " + lib.available());
        lib.giveBack("978-0441013593");
        System.out.println(lib.status("978-0441013593") + ", available: " + lib.available());
    }
}
```

Notice how little each method does: `indexOf` finds a book, and the guard clauses in `borrow` and `giveBack` handle the rules. The member's count can only change through `recordBorrow` and `recordReturn`, and the library calls them at exactly the moments a loan starts or ends, so the count always matches reality.
+++
