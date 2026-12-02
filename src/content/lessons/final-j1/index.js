import b from './project.md?raw';

// Final project for Learn Java (track J1). Checks are Java (javaCheckHarness.js) and call the learner's classes directly.
export default {
  moduleId: 'j1-8',
  project: {
    title: 'The Pocket Bank',
    body: b,
    interactive: true,
    stdin: 'open checking Ada\nopen savings Bo 2.4\ndeposit ACC-1 100\ndeposit ACC-2 1200.50\nwithdraw ACC-1 130\nwithdraw ACC-1 30\ntransfer ACC-2 ACC-1 200\nmonth\nreport\n',
    starter: {
      java: `import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Scanner;
import java.util.TreeMap;

// ---------- Money: amounts are whole cents in a long ----------
final class Money {
    private Money() {
    }

    // "12" -> 1200, "12.5" -> 1250, "12.05" -> 1205; anything else throws
    // IllegalArgumentException("bad amount '" + text + "'")
    static long parse(String text) {
        return 0;
    }

    // 1205 -> "12.05", -3000 -> "-30.00"
    static String format(long cents) {
        return "";
    }
}

enum TxType {
    DEPOSIT, WITHDRAWAL, TRANSFER_IN, TRANSFER_OUT, INTEREST
}

record Transaction(int number, TxType type, long amount, long balanceAfter, String note) {
}

// ---------- Exceptions ----------
class InsufficientFundsException extends Exception {
    InsufficientFundsException(String accountId, long shortBy) {
        super("TODO: insufficient funds in ... (short by ...)");
    }

    long getShortBy() {
        return 0;
    }
}

class AccountNotFoundException extends Exception {
    AccountNotFoundException(String id) {
        super("TODO: no account ...");
    }
}

interface InterestBearing {
    long applyMonthlyInterest();
}

// ---------- Accounts ----------
abstract class Account {
    // private fields: id, owner, balance (cents), history (a List<Transaction>)

    Account(String id, String owner) {
    }

    String getId() {
        return "";
    }

    String getOwner() {
        return "";
    }

    long getBalance() {
        return 0;
    }

    List<Transaction> getHistory() {
        return List.of();
    }

    abstract String kind();

    abstract long overdraftLimit();

    void deposit(long cents) {
    }

    void withdraw(long cents) throws InsufficientFundsException {
    }

    // adds money and records a Transaction
    protected final void give(long cents, TxType type, String note) {
    }

    // removes money (down to -overdraftLimit()) and records a Transaction
    protected final void take(long cents, TxType type, String note) throws InsufficientFundsException {
    }

    // override toString: "ACC-1 (checking) Ada 70.00"
}

class CheckingAccount extends Account {
    CheckingAccount(String id, String owner) {
        super(id, owner);
    }

    @Override
    String kind() {
        return "";
    }

    @Override
    long overdraftLimit() {
        return 0;
    }
}

class SavingsAccount extends Account implements InterestBearing {
    SavingsAccount(String id, String owner, double annualRatePercent) {
        super(id, owner);
    }

    @Override
    String kind() {
        return "";
    }

    @Override
    long overdraftLimit() {
        return 0;
    }

    @Override
    public long applyMonthlyInterest() {
        return 0;
    }
}

// ---------- The bank ----------
class Bank {
    private final Map<String, Account> accounts = new LinkedHashMap<>();
    private int nextNumber = 1;

    Account openChecking(String owner) {
        return null;
    }

    Account openSavings(String owner, double annualRatePercent) {
        return null;
    }

    Account find(String id) throws AccountNotFoundException {
        throw new AccountNotFoundException(id);
    }

    void transfer(String fromId, String toId, long cents) throws AccountNotFoundException, InsufficientFundsException {
    }

    int monthEnd() {
        return 0;
    }

    long totalHoldings() {
        return 0;
    }

    List<Account> rankedByBalance() {
        return new ArrayList<>();
    }

    Map<String, Long> balanceByOwner() {
        return new TreeMap<>();
    }

    String statement(String id) throws AccountNotFoundException {
        return "";
    }

    String process(String command) {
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
`,
    },
    checks: `check("1. Money.parse whole and decimal amounts", () -> Money.parse("12") == 1200 && Money.parse("12.5") == 1250 && Money.parse("12.05") == 1205 && Money.parse("0.99") == 99 && Money.parse(" 7 ") == 700, "whole part x 100, plus the cents; a single decimal digit means tens of cents");
check("1. Money.parse rejects bad text", () -> { for (String bad : new String[] {"12.345", "-5", "abc", "", "1.2.3", "5."}) { try { Money.parse(bad); return false; } catch (IllegalArgumentException e) { if (!e.getMessage().equals("bad amount '" + bad + "'")) return false; } } return true; }, "throw new IllegalArgumentException(\\"bad amount '\\" + text + \\"'\\")");
check("1. Money.format", () -> Money.format(1205).equals("12.05") && Money.format(0).equals("0.00") && Money.format(5).equals("0.05") && Money.format(-3000).equals("-30.00") && Money.format(123456789).equals("1234567.89"), "String.format(\\"%d.%02d\\", ...), with a minus sign in front of negative amounts");
check("2. Account is abstract; savings bear interest", () -> java.lang.reflect.Modifier.isAbstract(Account.class.getModifiers()) && InterestBearing.class.isAssignableFrom(SavingsAccount.class) && !InterestBearing.class.isAssignableFrom(CheckingAccount.class), "abstract class Account; SavingsAccount implements InterestBearing");
check("2. a new checking account", () -> { Account c = new CheckingAccount("X-1", "Ada"); return c.kind().equals("checking") && c.overdraftLimit() == 5000 && c.getBalance() == 0 && c.getId().equals("X-1") && c.getOwner().equals("Ada") && c.toString().equals("X-1 (checking) Ada 0.00"); }, "kind \\"checking\\", overdraft 5000 cents, toString id (kind) owner balance");
check("2. deposit records a transaction", () -> { Account c = new CheckingAccount("X-1", "Ada"); c.deposit(10000); return c.getBalance() == 10000 && c.getHistory().size() == 1 && c.getHistory().get(0).equals(new Transaction(1, TxType.DEPOSIT, 10000, 10000, "deposit")); }, "give(cents, TxType.DEPOSIT, \\"deposit\\") adds money and a Transaction numbered from 1");
check("2. amounts must be positive", () -> { Account c = new CheckingAccount("X-1", "Ada"); int n = 0; try { c.deposit(0); } catch (IllegalArgumentException e) { n++; } try { c.withdraw(-5); } catch (IllegalArgumentException e) { n++; } catch (InsufficientFundsException e) { } return n == 2 && c.getHistory().isEmpty(); }, "throw IllegalArgumentException for cents <= 0 in give and take");
check("2. checking can go 50.00 overdrawn", () -> { Account c = new CheckingAccount("X-1", "Ada"); c.deposit(10000); try { c.withdraw(13000); } catch (InsufficientFundsException e) { return false; } return c.getBalance() == -3000 && c.getHistory().get(1).equals(new Transaction(2, TxType.WITHDRAWAL, -13000, -3000, "withdrawal")); }, "available = balance + overdraftLimit(); withdrawals store a negative amount");
check("2. refusing a withdrawal changes nothing", () -> { Account c = new CheckingAccount("X-1", "Ada"); c.deposit(10000); try { c.withdraw(13000); c.withdraw(3000); return false; } catch (InsufficientFundsException e) { return e.getShortBy() == 1000 && e.getMessage().equals("insufficient funds in X-1 (short by 10.00)") && c.getBalance() == -3000 && c.getHistory().size() == 2; } }, "check before changing the balance; shortBy = cents - available");
check("2. history is read-only", () -> { Account c = new CheckingAccount("X-1", "Ada"); c.deposit(100); try { c.getHistory().add(new Transaction(9, TxType.DEPOSIT, 1, 1, "hack")); return false; } catch (UnsupportedOperationException e) { return c.getHistory().size() == 1; } }, "return Collections.unmodifiableList(history)");
check("2. savings: no overdraft", () -> { Account s = new SavingsAccount("S-1", "Bo", 2.4); s.deposit(5000); try { s.withdraw(5001); return false; } catch (InsufficientFundsException e) { return s.kind().equals("savings") && s.overdraftLimit() == 0 && e.getShortBy() == 1 && s.getBalance() == 5000; } }, "SavingsAccount: kind \\"savings\\", overdraftLimit 0");
check("2. monthly interest", () -> { SavingsAccount s = new SavingsAccount("S-1", "Bo", 2.4); s.deposit(100050); long paid = s.applyMonthlyInterest(); Transaction last = s.getHistory().get(s.getHistory().size() - 1); return paid == 200 && s.getBalance() == 100250 && last.type() == TxType.INTEREST && last.note().equals("monthly interest"); }, "Math.round(balance * rate / 100 / 12), recorded as INTEREST \\"monthly interest\\"");
check("2. no interest on an empty account", () -> { SavingsAccount s = new SavingsAccount("S-1", "Bo", 2.4); return s.applyMonthlyInterest() == 0 && s.getHistory().isEmpty(); }, "only pay interest when it is more than 0 cents");
check("2. negative rates are rejected", () -> { try { new SavingsAccount("S-1", "Bo", -1); return false; } catch (IllegalArgumentException e) { return true; } }, "validate the rate in the constructor");
check("3. the bank numbers accounts ACC-1, ACC-2, ...", () -> { Bank b = new Bank(); Account a = b.openChecking("Ada"); Account s = b.openSavings("Bo", 2.4); return a.getId().equals("ACC-1") && s.getId().equals("ACC-2") && s instanceof SavingsAccount && a instanceof CheckingAccount && new Bank().openChecking("Cy").getId().equals("ACC-1"); }, "an instance counter (not static), starting at 1");
check("3. find", () -> { Bank b = new Bank(); Account a = b.openChecking("Ada"); try { if (b.find("ACC-1") != a) return false; b.find("ACC-9"); return false; } catch (AccountNotFoundException e) { return e.getMessage().equals("no account ACC-9"); } }, "look the id up in the map; throw AccountNotFoundException(\\"no account \\" + id)");
check("3. transfer", () -> { Bank b = new Bank(); Account a = b.openChecking("Ada"); Account s = b.openSavings("Bo", 1); a.deposit(5000); try { b.transfer("ACC-1", "ACC-2", 2000); } catch (Exception e) { return false; } Transaction sent = a.getHistory().get(1); Transaction received = s.getHistory().get(0); return a.getBalance() == 3000 && s.getBalance() == 2000 && sent.type() == TxType.TRANSFER_OUT && sent.note().equals("to ACC-2") && received.type() == TxType.TRANSFER_IN && received.note().equals("from ACC-1"); }, "take(..., TRANSFER_OUT, \\"to \\" + toId) then give(..., TRANSFER_IN, \\"from \\" + fromId)");
check("3. a failed transfer moves nothing", () -> { Bank b = new Bank(); Account a = b.openSavings("Ada", 1); Account c = b.openChecking("Bo"); a.deposit(1000); int errors = 0; try { b.transfer("ACC-1", "ACC-2", 5000); } catch (InsufficientFundsException e) { errors++; } catch (AccountNotFoundException e) { } try { b.transfer("ACC-1", "ACC-7", 500); } catch (AccountNotFoundException e) { errors++; } catch (InsufficientFundsException e) { } try { b.transfer("ACC-1", "ACC-1", 500); } catch (IllegalArgumentException e) { errors++; } catch (Exception e) { } return errors == 3 && a.getBalance() == 1000 && c.getBalance() == 0 && a.getHistory().size() == 1; }, "find both accounts and reject the same account BEFORE taking any money");
check("3. month end pays savings only", () -> { Bank b = new Bank(); b.openChecking("Ada").deposit(100000); b.openSavings("Bo", 12).deposit(100000); b.openSavings("Cy", 12); int paid = b.monthEnd(); try { return paid == 1 && b.find("ACC-2").getBalance() == 101000 && b.find("ACC-1").getBalance() == 100000; } catch (AccountNotFoundException e) { return false; } }, "loop over the accounts; instanceof InterestBearing; count those paid more than 0");
check("3. totals and rankings", () -> { Bank b = new Bank(); b.openChecking("Ada").deposit(3000); b.openSavings("Bo", 1).deposit(9000); b.openChecking("Ada").deposit(3000); b.openChecking("Cy"); List<String> ids = new ArrayList<>(); for (Account x : b.rankedByBalance()) ids.add(x.getId()); return b.totalHoldings() == 15000 && ids.equals(List.of("ACC-2", "ACC-1", "ACC-3", "ACC-4")) && b.balanceByOwner().toString().equals("{Ada=6000, Bo=9000, Cy=0}"); }, "rank by balance (highest first), ties by id; balanceByOwner is a TreeMap of sums");
check("3. statement", () -> { Bank b = new Bank(); Account a = b.openChecking("Ada"); a.deposit(10000); try { a.withdraw(13000); return b.statement("ACC-1").equals("ACC-1 (checking) Ada -30.00\\n#1 DEPOSIT +100.00 = 100.00 (deposit)\\n#2 WITHDRAWAL -130.00 = -30.00 (withdrawal)"); } catch (Exception e) { return false; } }, "first line toString(), then one line per transaction: #n TYPE +/-amount = balance (note)");
Bank pb = new Bank();
String[] script = {"open checking Ada", "open savings Bo 2.4", "deposit ACC-1 100", "deposit ACC-2 1200.50", "withdraw ACC-1 130", "transfer ACC-2 ACC-1 200", "balance ACC-1", "month", "balance ACC-2"};
String[] want = {"opened ACC-1 (checking) for Ada", "opened ACC-2 (savings) for Bo", "ACC-1 balance 100.00", "ACC-2 balance 1200.50", "ACC-1 balance -30.00", "moved 200.00 from ACC-2 to ACC-1", "ACC-1 balance 170.00", "month closed: interest paid to 1 account(s)", "ACC-2 balance 1002.50"};
String[] got = new String[script.length];
String mismatch = "";
for (int i = 0; i < script.length; i++) {
    got[i] = pb.process(script[i]);
    if (mismatch.isEmpty() && !want[i].equals(got[i])) mismatch = "'" + script[i] + "' should reply '" + want[i] + "' but replied '" + got[i] + "'";
}
check("4. process: a working session", () -> Arrays.equals(got, want), mismatch.isEmpty() ? "see the command table" : mismatch);
check("4. process: errors become messages", () -> pb.process("withdraw ACC-1 500").equals("error: insufficient funds in ACC-1 (short by 280.00)") && pb.process("deposit ACC-9 1").equals("error: no account ACC-9") && pb.process("deposit ACC-1 12.345").equals("error: bad amount '12.345'") && pb.process("transfer ACC-1 ACC-1 5").equals("error: cannot transfer to the same account") && pb.process("open savings Cy lots").equals("error: bad rate 'lots'"), "catch the exceptions inside process and return \\"error: \\" + message");
check("4. process: unknown commands", () -> pb.process("fly away").equals("error: unknown command 'fly away'") && pb.process("deposit ACC-1").equals("error: unknown command 'deposit ACC-1'") && pb.process("  balance  ").equals("error: unknown command 'balance'"), "wrong word or wrong number of words: error: unknown command '...'");
check("4. process: history and report", () -> pb.process("history ACC-2").startsWith("ACC-2 (savings) Bo 1002.50\\n#1 DEPOSIT +1200.50") && pb.process("report").equals("ACC-2 (savings) Bo 1002.50\\nACC-1 (checking) Ada 170.00\\ntotal 1172.50"), "report: rankedByBalance, one per line, then total");
String session = runWithInput("open checking Ada\\n\\ndeposit ACC-1 5\\n");
check("4. main runs commands from the input", () -> session.equals("> open checking Ada\\nopened ACC-1 (checking) for Ada\\n> deposit ACC-1 5\\nACC-1 balance 5.00\\n"), "for each non-blank line, print \\"> \\" + line, then the reply");`,
  },
};
