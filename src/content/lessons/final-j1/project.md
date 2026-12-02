# Final Project: The Pocket Bank

You made it to the end of Learn Java. This final project asks you to build something real with **everything** from the track: a small but complete banking system. It has checking and savings accounts, overdrafts, monthly interest, transfers that cannot go half-wrong, a full transaction history, reports, and a command interpreter that turns text like `transfer ACC-2 ACC-1 50` into action.

It is bigger than any module project, so it is split into four **milestones**. Build them in order: each one only needs the ones before it, and the checks are numbered by milestone, so you can watch them turn green group by group. Take your time; finishing this is a genuine achievement.

## What you will use

| Idea | Where it appears | Module |
|---|---|---|
| `long` arithmetic, `String.format` | money in cents | J1.1 |
| guard clauses, `switch` | validation, the command interpreter | J1.2, J1.5 |
| loops, `StringBuilder` | statements, reports | J1.3, J1.4 |
| classes, constructors, encapsulation, `static` helpers | accounts, the bank, `Money` | J1.6 |
| records, `toString`, `equals` | `Transaction` | J1.6 |
| abstract classes, an interface, polymorphism | `Account`, `CheckingAccount`, `SavingsAccount`, `InterestBearing` | J1.7 |
| enums | `TxType` | J1.7 |
| checked exceptions, try/catch | `InsufficientFundsException`, `AccountNotFoundException` | J1.7 |
| lists, maps, sorting, streams | history, the bank's accounts, reports | J1.8 |

## Why cents?

Banks never store money in a `double`: `0.1 + 0.2` is not exactly `0.3` (lesson J1.2.1), and rounding errors in money are unacceptable. Every amount in this project is a whole number of **cents** in a `long`: 12.05 is `1205`. Text is converted to cents on the way in (`Money.parse`) and back to text on the way out (`Money.format`).

## Milestone 1: Money

A utility class (lesson J1.6.4) with two static methods.

| Method | Contract |
|---|---|
| `static long parse(String text)` | `"12"` → 1200, `"12.5"` → 1250, `"12.05"` → 1205, `" 7 "` → 700 (spaces trimmed). Only digits, optionally followed by a dot and one or two digits. Anything else (negative, three decimals, letters, empty, `"5."`) throws `IllegalArgumentException` with the message `bad amount '<text>'`. |
| `static String format(long cents)` | 1205 → `"12.05"`, 5 → `"0.05"`, 0 → `"0.00"`, −3000 → `"-30.00"` |

> **Tip:** `text.trim().matches("\\d+(\\.\\d{1,2})?")` checks the whole pattern in one go: one or more digits, then optionally a dot and one or two digits. Then split at the dot. A single decimal digit means tens of cents: "12.5" is 12 euros and **50** cents.

## Milestone 2: Accounts

These types are already complete in the starter:

```py
enum TxType { DEPOSIT, WITHDRAWAL, TRANSFER_IN, TRANSFER_OUT, INTEREST }

record Transaction(int number, TxType type, long amount, long balanceAfter, String note)

interface InterestBearing { long applyMonthlyInterest(); }
```

A transaction's `amount` is **positive** for money coming in and **negative** for money going out. Transactions are numbered from 1 within each account.

**The two exceptions** (both checked: they extend `Exception`):

| Class | Message |
|---|---|
| `InsufficientFundsException(String accountId, long shortBy)` | `insufficient funds in ACC-1 (short by 10.00)`; also `long getShortBy()` |
| `AccountNotFoundException(String id)` | `no account ACC-9` |

**`abstract class Account`**: private fields for the id, owner, balance and a `List<Transaction>` history.

| Member | Contract |
|---|---|
| `Account(String id, String owner)` | stores both (reject `null`) |
| `getId()`, `getOwner()`, `getBalance()` | getters |
| `List<Transaction> getHistory()` | a **read-only** view of the history (lesson J1.8.4) |
| `abstract String kind()`, `abstract long overdraftLimit()` | each account type decides |
| `protected final void give(long cents, TxType type, String note)` | adds money and records a transaction. `cents <= 0` throws `IllegalArgumentException`. |
| `protected final void take(long cents, TxType type, String note) throws InsufficientFundsException` | removes money and records a transaction (with a negative amount). `cents <= 0` throws `IllegalArgumentException`. The balance may go down to `-overdraftLimit()` but no further: if `cents` is more than `balance + overdraftLimit()`, throw `InsufficientFundsException` with the difference as `shortBy`, and change **nothing**. |
| `void deposit(long cents)` | `give(cents, DEPOSIT, "deposit")` |
| `void withdraw(long cents) throws InsufficientFundsException` | `take(cents, WITHDRAWAL, "withdrawal")` |
| `toString()` | `ACC-1 (checking) Ada 70.00` |

**The two account types:**

| Class | `kind()` | `overdraftLimit()` | Extra |
|---|---|---|---|
| `CheckingAccount(String id, String owner)` | `"checking"` | 5000 (50.00) | |
| `SavingsAccount(String id, String owner, double annualRatePercent)` | `"savings"` | 0 | implements `InterestBearing`; a negative rate throws `IllegalArgumentException` |

`applyMonthlyInterest()` pays one month of interest, `Math.round(balance * annualRatePercent / 100 / 12)` cents, recorded as `INTEREST` with the note `monthly interest`, and returns the amount paid. If the balance is not positive, or the interest rounds to 0, it pays and records nothing and returns 0. Example: 1000.50 at 2.4% earns 2.00.

## Milestone 3: The bank

**`class Bank`** keeps its accounts in a `Map<String, Account>` (a `LinkedHashMap`, so they stay in the order they were opened).

| Method | Contract |
|---|---|
| `Account openChecking(String owner)`, `Account openSavings(String owner, double annualRatePercent)` | create, store and return the account. Ids are `ACC-1`, `ACC-2`, ... in opening order, **per bank** (use an instance counter, not a static one). |
| `Account find(String id) throws AccountNotFoundException` | the account, or the exception |
| `void transfer(String fromId, String toId, long cents) throws AccountNotFoundException, InsufficientFundsException` | find **both** accounts first; the same account for both throws `IllegalArgumentException("cannot transfer to the same account")`; then `take` from one with `TRANSFER_OUT` and note `to <toId>`, and `give` to the other with `TRANSFER_IN` and note `from <fromId>`. If anything fails, **no money moves**. |
| `int monthEnd()` | applies monthly interest to every account that is `InterestBearing`; returns how many were actually paid (more than 0) |
| `long totalHoldings()` | the sum of all balances |
| `List<Account> rankedByBalance()` | all accounts, highest balance first, ties by id |
| `Map<String, Long> balanceByOwner()` | each owner's total across their accounts, owners in alphabetical order |
| `String statement(String id) throws AccountNotFoundException` | the account's `toString()`, then one line per transaction (format below) |

A statement looks like this (lines joined with `\n`, no newline at the end):

```tree
ACC-1 (checking) Ada -30.00
#1 DEPOSIT +100.00 = 100.00 (deposit)
#2 WITHDRAWAL -130.00 = -30.00 (withdrawal)
```

## Milestone 4: Commands

`String process(String command)` turns one line of text into an action and returns the reply. Words are separated by any amount of whitespace. **It never throws**: every exception from the bank becomes a reply starting with `error: ` followed by the exception's message.

| Command | Reply |
|---|---|
| `open checking Ada` | `opened ACC-1 (checking) for Ada` |
| `open savings Bo 2.4` | `opened ACC-2 (savings) for Bo` (a rate that is not a number: `error: bad rate 'lots'`) |
| `deposit ACC-1 100` | `ACC-1 balance 100.00` |
| `withdraw ACC-1 30.50` | `ACC-1 balance 69.50` |
| `transfer ACC-2 ACC-1 50` | `moved 50.00 from ACC-2 to ACC-1` |
| `balance ACC-1` | `ACC-1 balance 119.50` |
| `history ACC-1` | the statement |
| `month` | `month closed: interest paid to 1 account(s)` |
| `report` | `rankedByBalance()`, one account per line, then `total 1172.50` |
| anything else, including a known command with the wrong number of words | `error: unknown command '<the trimmed line>'` |

`main` (already written in the starter) reads lines from the input until it runs out, skips blank lines, and for each line prints `> ` plus the line, then the reply. A session in the input box:

```tree
open checking Ada
open savings Bo 2.4
deposit ACC-1 100
deposit ACC-2 1200.50
withdraw ACC-1 130
withdraw ACC-1 30
transfer ACC-2 ACC-1 200
month
report
```

prints:

```tree
> open checking Ada
opened ACC-1 (checking) for Ada
> open savings Bo 2.4
opened ACC-2 (savings) for Bo
> deposit ACC-1 100
ACC-1 balance 100.00
> deposit ACC-2 1200.50
ACC-2 balance 1200.50
> withdraw ACC-1 130
ACC-1 balance -30.00
> withdraw ACC-1 30
error: insufficient funds in ACC-1 (short by 10.00)
> transfer ACC-2 ACC-1 200
moved 200.00 from ACC-2 to ACC-1
> month
month closed: interest paid to 1 account(s)
> report
ACC-2 (savings) Bo 1002.50
ACC-1 (checking) Ada 170.00
total 1172.50
```

## How to work

- The starter compiles from the first Run: every method has a placeholder body. Replace them milestone by milestone.
- After each milestone, press **Check**. The check names start with the milestone number, so you can see exactly which group you are on.
- Test in `main` as you go, or type commands into the input box and press **Run**.
- When a check fails, its hint says what it expected. Read the hint, then find the method in the spec above.

+++ Hint: Milestone 1 (Money)
```py
String t = text.trim();
if (!t.matches("\\d+(\\.\\d{1,2})?")) throw new IllegalArgumentException("bad amount '" + text + "'");
String[] parts = t.split("\\.");
long cents = Long.parseLong(parts[0]) * 100;
// if there is a second part: pad "5" to "50", then add it
```
For `format`, handle negatives first: `if (cents < 0) return "-" + format(-cents);`, then `String.format("%d.%02d", cents / 100, cents % 100)`.
+++

+++ Hint: Milestone 2 (take)
```py
if (cents <= 0) throw new IllegalArgumentException("amount must be positive");
long available = balance + overdraftLimit();
if (cents > available) throw new InsufficientFundsException(id, cents - available);
balance -= cents;
history.add(new Transaction(history.size() + 1, type, -cents, balance, note));
```
All the checks come **before** the balance changes. That ordering is what "change nothing on failure" means.
+++

+++ Hint: Milestone 3 (transfer)
Look up `from` and `to` with `find` before touching any money, and reject `from == to`. Then `from.take(...)` first: if it throws, `give` never runs. `Bank` can call the protected `take` and `give` because all the classes are in the same file (the same package).
+++

+++ Hint: Milestone 4 (process)
Split with `command.trim().split("\\s+")`, then `switch (w[0])`. Check the number of words in each case, and `break` to the "unknown command" reply when it does not match. Wrap the whole switch in one `try` with `catch (InsufficientFundsException | AccountNotFoundException | IllegalArgumentException e) { return "error: " + e.getMessage(); }`. A bad rate needs its own small try/catch around `Double.parseDouble`, because its message is `bad rate '...'`.
+++

+++ Full solution
Try it yourself first: work milestone by milestone, and use the hints above. This is the hardest project in the track, and the point is the building, not the answer.

```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Scanner;
import java.util.TreeMap;

final class Money {
    private Money() {
    }

    static long parse(String text) {
        String t = text.trim();
        if (!t.matches("\\d+(\\.\\d{1,2})?")) {
            throw new IllegalArgumentException("bad amount '" + text + "'");
        }
        String[] parts = t.split("\\.");
        long cents = Long.parseLong(parts[0]) * 100;
        if (parts.length == 2) {
            String frac = parts[1].length() == 1 ? parts[1] + "0" : parts[1];
            cents += Long.parseLong(frac);
        }
        return cents;
    }

    static String format(long cents) {
        if (cents < 0) {
            return "-" + format(-cents);
        }
        return String.format("%d.%02d", cents / 100, cents % 100);
    }
}

enum TxType {
    DEPOSIT, WITHDRAWAL, TRANSFER_IN, TRANSFER_OUT, INTEREST
}

record Transaction(int number, TxType type, long amount, long balanceAfter, String note) {
}

class InsufficientFundsException extends Exception {
    private final long shortBy;

    InsufficientFundsException(String accountId, long shortBy) {
        super("insufficient funds in " + accountId + " (short by " + Money.format(shortBy) + ")");
        this.shortBy = shortBy;
    }

    long getShortBy() {
        return shortBy;
    }
}

class AccountNotFoundException extends Exception {
    AccountNotFoundException(String id) {
        super("no account " + id);
    }
}

interface InterestBearing {
    long applyMonthlyInterest();
}

abstract class Account {
    private final String id;
    private final String owner;
    private long balance;
    private final List<Transaction> history = new ArrayList<>();

    Account(String id, String owner) {
        this.id = Objects.requireNonNull(id, "id");
        this.owner = Objects.requireNonNull(owner, "owner");
    }

    String getId() {
        return id;
    }

    String getOwner() {
        return owner;
    }

    long getBalance() {
        return balance;
    }

    List<Transaction> getHistory() {
        return Collections.unmodifiableList(history);
    }

    abstract String kind();

    abstract long overdraftLimit();

    void deposit(long cents) {
        give(cents, TxType.DEPOSIT, "deposit");
    }

    void withdraw(long cents) throws InsufficientFundsException {
        take(cents, TxType.WITHDRAWAL, "withdrawal");
    }

    protected final void give(long cents, TxType type, String note) {
        if (cents <= 0) {
            throw new IllegalArgumentException("amount must be positive");
        }
        balance += cents;
        history.add(new Transaction(history.size() + 1, type, cents, balance, note));
    }

    protected final void take(long cents, TxType type, String note) throws InsufficientFundsException {
        if (cents <= 0) {
            throw new IllegalArgumentException("amount must be positive");
        }
        long available = balance + overdraftLimit();
        if (cents > available) {
            throw new InsufficientFundsException(id, cents - available);
        }
        balance -= cents;
        history.add(new Transaction(history.size() + 1, type, -cents, balance, note));
    }

    @Override
    public String toString() {
        return id + " (" + kind() + ") " + owner + " " + Money.format(balance);
    }
}

class CheckingAccount extends Account {
    CheckingAccount(String id, String owner) {
        super(id, owner);
    }

    @Override
    String kind() {
        return "checking";
    }

    @Override
    long overdraftLimit() {
        return 5000;
    }
}

class SavingsAccount extends Account implements InterestBearing {
    private final double annualRatePercent;

    SavingsAccount(String id, String owner, double annualRatePercent) {
        super(id, owner);
        if (annualRatePercent < 0) {
            throw new IllegalArgumentException("rate must not be negative");
        }
        this.annualRatePercent = annualRatePercent;
    }

    @Override
    String kind() {
        return "savings";
    }

    @Override
    long overdraftLimit() {
        return 0;
    }

    @Override
    public long applyMonthlyInterest() {
        if (getBalance() <= 0) {
            return 0;
        }
        long interest = Math.round(getBalance() * annualRatePercent / 100 / 12);
        if (interest > 0) {
            give(interest, TxType.INTEREST, "monthly interest");
        }
        return interest;
    }
}

class Bank {
    private final Map<String, Account> accounts = new LinkedHashMap<>();
    private int nextNumber = 1;

    private String nextId() {
        return "ACC-" + nextNumber++;
    }

    Account openChecking(String owner) {
        Account a = new CheckingAccount(nextId(), owner);
        accounts.put(a.getId(), a);
        return a;
    }

    Account openSavings(String owner, double annualRatePercent) {
        Account a = new SavingsAccount(nextId(), owner, annualRatePercent);
        accounts.put(a.getId(), a);
        return a;
    }

    Account find(String id) throws AccountNotFoundException {
        Account a = accounts.get(id);
        if (a == null) {
            throw new AccountNotFoundException(id);
        }
        return a;
    }

    void transfer(String fromId, String toId, long cents) throws AccountNotFoundException, InsufficientFundsException {
        Account from = find(fromId);
        Account to = find(toId);
        if (from == to) {
            throw new IllegalArgumentException("cannot transfer to the same account");
        }
        from.take(cents, TxType.TRANSFER_OUT, "to " + toId);
        to.give(cents, TxType.TRANSFER_IN, "from " + fromId);
    }

    int monthEnd() {
        int paid = 0;
        for (Account a : accounts.values()) {
            if (a instanceof InterestBearing ib && ib.applyMonthlyInterest() > 0) {
                paid++;
            }
        }
        return paid;
    }

    long totalHoldings() {
        return accounts.values().stream().mapToLong(Account::getBalance).sum();
    }

    List<Account> rankedByBalance() {
        List<Account> list = new ArrayList<>(accounts.values());
        list.sort(Comparator.comparingLong(Account::getBalance).reversed().thenComparing(Account::getId));
        return list;
    }

    Map<String, Long> balanceByOwner() {
        Map<String, Long> totals = new TreeMap<>();
        for (Account a : accounts.values()) {
            totals.put(a.getOwner(), totals.getOrDefault(a.getOwner(), 0L) + a.getBalance());
        }
        return totals;
    }

    String statement(String id) throws AccountNotFoundException {
        Account a = find(id);
        StringBuilder sb = new StringBuilder(a.toString());
        for (Transaction t : a.getHistory()) {
            String sign = t.amount() >= 0 ? "+" : "-";
            sb.append("\n#").append(t.number()).append(' ').append(t.type())
              .append(' ').append(sign).append(Money.format(Math.abs(t.amount())))
              .append(" = ").append(Money.format(t.balanceAfter()))
              .append(" (").append(t.note()).append(')');
        }
        return sb.toString();
    }

    String process(String command) {
        String[] w = command.trim().split("\\s+");
        try {
            switch (w[0]) {
                case "open":
                    if (w.length == 3 && w[1].equals("checking")) {
                        Account a = openChecking(w[2]);
                        return "opened " + a.getId() + " (checking) for " + a.getOwner();
                    }
                    if (w.length == 4 && w[1].equals("savings")) {
                        double rate;
                        try {
                            rate = Double.parseDouble(w[3]);
                        } catch (NumberFormatException e) {
                            return "error: bad rate '" + w[3] + "'";
                        }
                        Account a = openSavings(w[2], rate);
                        return "opened " + a.getId() + " (savings) for " + a.getOwner();
                    }
                    break;
                case "deposit":
                    if (w.length == 3) {
                        Account a = find(w[1]);
                        a.deposit(Money.parse(w[2]));
                        return a.getId() + " balance " + Money.format(a.getBalance());
                    }
                    break;
                case "withdraw":
                    if (w.length == 3) {
                        Account a = find(w[1]);
                        a.withdraw(Money.parse(w[2]));
                        return a.getId() + " balance " + Money.format(a.getBalance());
                    }
                    break;
                case "transfer":
                    if (w.length == 4) {
                        long cents = Money.parse(w[3]);
                        transfer(w[1], w[2], cents);
                        return "moved " + Money.format(cents) + " from " + w[1] + " to " + w[2];
                    }
                    break;
                case "balance":
                    if (w.length == 2) {
                        Account a = find(w[1]);
                        return a.getId() + " balance " + Money.format(a.getBalance());
                    }
                    break;
                case "history":
                    if (w.length == 2) {
                        return statement(w[1]);
                    }
                    break;
                case "month":
                    if (w.length == 1) {
                        return "month closed: interest paid to " + monthEnd() + " account(s)";
                    }
                    break;
                case "report":
                    if (w.length == 1) {
                        StringBuilder sb = new StringBuilder();
                        for (Account a : rankedByBalance()) {
                            sb.append(a).append('\n');
                        }
                        sb.append("total ").append(Money.format(totalHoldings()));
                        return sb.toString();
                    }
                    break;
                default:
                    break;
            }
        } catch (InsufficientFundsException | AccountNotFoundException | IllegalArgumentException e) {
            return "error: " + e.getMessage();
        }
        return "error: unknown command '" + command.trim() + "'";
    }
}

public class Main {
    public static void main(String[] args) {
        Bank bank = new Bank();
        Scanner in = new Scanner(System.in);
        while (in.hasNextLine()) {
            String line = in.nextLine();
            if (line.isBlank()) {
                continue;
            }
            System.out.println("> " + line.trim());
            System.out.println(bank.process(line));
        }
    }
}
```

A few design choices worth noticing:

- **Money never touches a `double`**, except for the interest rate, and the interest is rounded to whole cents immediately.
- **`give` and `take` are `protected final`**: subclasses and the bank can use them, but no subclass can change how balances and history are kept, so every change is recorded exactly once.
- **`take` checks everything before changing anything**, and `transfer` finds both accounts before taking any money: a failed operation leaves no trace.
- **`process` is the only place exceptions become text.** The rest of the bank throws precise exceptions; the interpreter decides how to show them to a person.
- The bank is completely testable without any input: the checks call its methods directly, and `main` is just a thin loop around `process`.
+++

## Where next

You can now design and build a multi-class Java program with a clean structure, real error handling and the standard collections. Some ideas to extend the Pocket Bank on your own:

- A monthly **fee** for checking accounts with a low balance.
- A `close ACC-n` command that only works when the balance is exactly 0.
- Saving and loading the bank to a text file (look up `java.nio.file.Files`).
- An `undo` command, using a stack of recent operations (lesson J1.8.3).

And when you are ready for algorithms and data structures, **Speak Java** is next: how fast is your code, and how do you make it faster?
