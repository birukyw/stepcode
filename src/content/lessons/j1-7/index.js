import b1 from './j1.7.1.md?raw';
import b2 from './j1.7.2.md?raw';
import b3 from './j1.7.3.md?raw';
import b4 from './j1.7.4.md?raw';
import b5 from './j1.7.5.md?raw';
import b6 from './j1.7.6.md?raw';
import projectBody from './project.md?raw';

export default {
  lessons: {
    'j1.7.1': {
      body: b1,
      starter: {
        java: `class Product {
    private final String name;
    private final double price;

    Product(String name, double price) {
        this.name = name;
        this.price = price;
    }

    String label() {
        return name + " - " + price;
    }
}

class Book extends Product {
    private final int pages;

    Book(String name, double price, int pages) {
        super(name, price);
        this.pages = pages;
    }

    int getPages() {
        return pages;
    }
}

public class Main {
    public static void main(String[] args) {
        Book b = new Book("Dune", 9.99, 412);
        System.out.println(b.label() + ", " + b.getPages() + " pages");
    }
}
`,
      },
    },
    'j1.7.2': {
      body: b2,
      starter: {
        java: `class Animal {
    String speak() {
        return "...";
    }
}

class Dog extends Animal {
    @Override
    String speak() {
        return "Woof!";
    }
}

class Cat extends Animal {
    @Override
    String speak() {
        return "Meow!";
    }
}

public class Main {
    public static void main(String[] args) {
        Animal[] pets = {new Dog(), new Cat(), new Dog()};
        for (Animal a : pets) {
            System.out.println(a.speak());
        }
    }
}
`,
      },
    },
    'j1.7.3': {
      body: b3,
      starter: {
        java: `abstract class Shape {
    abstract double area();

    String report() {
        return String.format("area %.2f", area());
    }
}

interface Scalable {
    void scale(double factor);
}

class Circle extends Shape implements Scalable {
    private double radius;

    Circle(double radius) {
        this.radius = radius;
    }

    @Override
    double area() {
        return Math.PI * radius * radius;
    }

    @Override
    public void scale(double factor) {
        radius *= factor;
    }
}

public class Main {
    public static void main(String[] args) {
        Circle c = new Circle(1);
        System.out.println(c.report());
        c.scale(2);
        System.out.println(c.report());
    }
}
`,
      },
    },
    'j1.7.4': {
      body: b4,
      starter: {
        java: `enum Light {
    RED(30), GREEN(25), YELLOW(5);

    private final int seconds;

    Light(int seconds) {
        this.seconds = seconds;
    }

    Light next() {
        return switch (this) {
            case RED -> GREEN;
            case GREEN -> YELLOW;
            case YELLOW -> RED;
        };
    }

    int seconds() {
        return seconds;
    }
}

public class Main {
    public static void main(String[] args) {
        Light light = Light.RED;
        for (int i = 0; i < 4; i++) {
            System.out.println(light + " for " + light.seconds() + "s");
            light = light.next();
        }
    }
}
`,
      },
    },
    'j1.7.5': {
      body: b5,
      starter: {
        java: `public class Main {
    public static void main(String[] args) {
        String[] inputs = {"42", "seven", "-3"};
        for (String text : inputs) {
            try {
                int n = Integer.parseInt(text);
                System.out.println("doubled: " + n * 2);
            } catch (NumberFormatException e) {
                System.out.println("not a number: " + text);
            } finally {
                System.out.println("  (checked " + text + ")");
            }
        }
    }
}
`,
      },
    },
    'j1.7.6': {
      body: b6,
      starter: {
        java: `class Box<T> {
    private T item;

    void put(T item) {
        this.item = item;
    }

    T get() {
        return item;
    }
}

public class Main {
    static <T extends Comparable<T>> T max(T[] items) {
        T best = items[0];
        for (T item : items) {
            if (item.compareTo(best) > 0) best = item;
        }
        return best;
    }

    public static void main(String[] args) {
        Box<String> words = new Box<>();
        words.put("hello");
        System.out.println(words.get().toUpperCase());
        System.out.println(max(new Integer[] {4, 19, 7}));
        System.out.println(max(new String[] {"pear", "apple", "fig"}));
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
        q: 'Which relationship is a good fit for `extends`?',
        options: ['Car and Engine', 'Library and Book', 'SavingsAccount and Account', 'Phone and Battery'],
        answer: 2,
        explain: 'A savings account IS an account. The others are "has a" relationships: use a field (composition).',
      },
      {
        q: 'What must be the first line of a subclass constructor when the superclass has only `Product(String name)`?',
        options: ['this(name)', 'super(name)', 'new Product(name)', 'Nothing: constructors are inherited'],
        answer: 1,
        explain: 'Java would otherwise insert super(), which does not exist here.',
      },
      {
        q: 'What does this print?',
        code: 'Animal a = new Dog();\nSystem.out.println(a.speak());  // Dog overrides speak() to return "Woof"',
        options: ['The Animal version', 'Woof', 'It does not compile', 'null'],
        answer: 1,
        explain: 'The actual object decides which overridden method runs (dynamic dispatch).',
      },
      {
        q: '`Animal a = new Dog();` Why does `a.fetch()` not compile, if only Dog has fetch()?',
        options: ['fetch is private', 'The compiler only knows the declared type, Animal', 'Dogs cannot fetch', 'You must cast to Object'],
        answer: 1,
        explain: 'The declared type decides what may be called; use instanceof with a pattern if you really need it.',
      },
      {
        q: 'What is true of an abstract class?',
        options: ['It cannot have fields', 'It cannot be instantiated with new', 'All its methods must be abstract', 'A class can extend several of them'],
        answer: 1,
        explain: 'Abstract classes can have fields, constructors and concrete methods, but cannot be created directly.',
      },
      {
        q: 'How many interfaces can one class implement?',
        options: ['None', 'One', 'Any number', 'Two'],
        answer: 2,
        explain: 'A class extends one class but can implement many interfaces.',
      },
      {
        q: 'Why is a switch expression over an enum allowed to have no default?',
        options: ['Enums cannot be switched on', 'The compiler knows every value and checks they are all covered', 'default is never needed in Java', 'Enums are ints'],
        answer: 1,
        explain: 'Add a new enum value and every incomplete switch expression becomes a compile error.',
      },
      {
        q: 'What happens to the rest of a try block after a line in it throws?',
        options: ['It runs anyway', 'It is skipped; Java jumps to a matching catch', 'The program always stops', 'It runs after the catch'],
        answer: 1,
        explain: 'Execution moves to the first matching catch, then continues after the try/catch.',
      },
      {
        q: 'What must you do with a checked exception like InterruptedException?',
        options: ['Nothing', 'Catch it or declare it with throws', 'Always rethrow it as an Error', 'Convert it to a String'],
        answer: 1,
        explain: 'The compiler requires checked exceptions to be caught or declared.',
      },
      {
        q: 'Why write `Box<Integer>` rather than `Box<int>`?',
        options: ['Integer is faster', 'Type arguments must be classes, not primitive types', 'int is deprecated', 'There is no difference'],
        answer: 1,
        explain: 'Generics work with reference types; autoboxing converts between int and Integer.',
      },
    ],
  },

  project: {
    title: 'Delivery Fleet',
    body: projectBody,
    starter: {
      java: `enum Zone {
    CITY(1.0), SUBURB(1.5), RURAL(2.5);

    private final double multiplier;

    Zone(double multiplier) {
        this.multiplier = multiplier;
    }

    double multiplier() {
        return 0; // return the zone's multiplier
    }
}

interface Electric {
    int rangeKm();
}

abstract class Vehicle {
    // private fields for the id and the maximum weight

    Vehicle(String id, double maxKg) {
    }

    String getId() {
        return "";
    }

    double getMaxKg() {
        return 0;
    }

    abstract double costPerKm();

    boolean canCarry(double kg) {
        return false;
    }

    final double tripCost(double km, Zone zone) {
        return 0;
    }

    // override toString: "V1 (Van)"
}

class Bike extends Vehicle implements Electric {
    Bike(String id) {
        super(id, 0);
    }

    @Override
    double costPerKm() {
        return 0;
    }

    @Override
    public int rangeKm() {
        return 0;
    }
}

class Van extends Vehicle {
    Van(String id) {
        super(id, 0);
    }

    @Override
    double costPerKm() {
        return 0;
    }
}

class ElectricVan extends Van implements Electric {
    ElectricVan(String id) {
        super(id);
    }

    @Override
    public int rangeKm() {
        return 0;
    }
}

class Truck extends Vehicle {
    Truck(String id) {
        super(id, 0);
    }

    @Override
    double costPerKm() {
        return 0;
    }
}

class NoVehicleException extends Exception {
    NoVehicleException(String message) {
        super(message);
    }
}

record Quote(Vehicle vehicle, double cost) {
}

class Fleet {
    private final Vehicle[] vehicles = new Vehicle[20];
    private int count = 0;

    void add(Vehicle v) {
    }

    int count() {
        return 0;
    }

    Quote cheapest(double kg, double km, Zone zone) throws NoVehicleException {
        throw new NoVehicleException("not written yet");
    }
}

public class Main {
    public static void main(String[] args) {
        Fleet fleet = new Fleet();
        fleet.add(new Bike("B1"));
        fleet.add(new Van("V1"));
        fleet.add(new ElectricVan("E1"));
        fleet.add(new Truck("T1"));

        double[][] jobs = {{10, 30}, {10, 60}, {500, 300}, {2000, 10}, {6000, 10}};
        for (double[] job : jobs) {
            try {
                Quote q = fleet.cheapest(job[0], job[1], Zone.CITY);
                System.out.printf("%.0f kg, %.0f km: %s for %.2f%n", job[0], job[1], q.vehicle(), q.cost());
            } catch (NoVehicleException e) {
                System.out.println("refused: " + e.getMessage());
            }
        }
    }
}
`,
    },
    checks: `check("zone multipliers", () -> Zone.CITY.multiplier() == 1.0 && Zone.SUBURB.multiplier() == 1.5 && Zone.RURAL.multiplier() == 2.5, "CITY 1.0, SUBURB 1.5, RURAL 2.5");
check("Vehicle is abstract and tripCost is final", () -> { try { return java.lang.reflect.Modifier.isAbstract(Vehicle.class.getModifiers()) && java.lang.reflect.Modifier.isFinal(Vehicle.class.getDeclaredMethod("tripCost", double.class, Zone.class).getModifiers()); } catch (NoSuchMethodException e) { return false; } }, "abstract class Vehicle, final double tripCost(double km, Zone zone)");
Vehicle bike = new Bike("B1");
Vehicle van = new Van("V1");
Vehicle evan = new ElectricVan("E1");
Vehicle truck = new Truck("T1");
check("weights and costs", () -> bike.getMaxKg() == 20 && van.getMaxKg() == 800 && evan.getMaxKg() == 800 && truck.getMaxKg() == 5000 && close(bike.costPerKm(), 0.10) && close(van.costPerKm(), 0.45) && close(evan.costPerKm(), 0.25) && close(truck.costPerKm(), 1.20), "see the vehicles table");
check("electric vehicles", () -> bike instanceof Electric b && b.rangeKm() == 40 && evan instanceof Electric e && e.rangeKm() == 250 && evan instanceof Van && !(van instanceof Electric) && !(truck instanceof Electric), "Bike and ElectricVan implement Electric; ElectricVan extends Van");
check("canCarry", () -> bike.canCarry(20) && !bike.canCarry(20.5) && truck.canCarry(4999), "kg <= maxKg");
check("tripCost uses the zone", () -> close(van.tripCost(100, Zone.SUBURB), 67.5) && close(truck.tripCost(10, Zone.RURAL), 30.0), "km x costPerKm() x multiplier");
check("toString", () -> van.toString().equals("V1 (Van)") && evan.toString().equals("E1 (ElectricVan)") && van.getId().equals("V1"), "id + \\" (\\" + getClass().getSimpleName() + \\")\\"");
Fleet fleet = new Fleet();
fleet.add(bike);
fleet.add(van);
fleet.add(evan);
fleet.add(truck);
check("fleet count", () -> fleet.count() == 4, "count the vehicles added");
check("cheapest small job is the bike", () -> { try { Quote q = fleet.cheapest(10, 30, Zone.CITY); return q.vehicle() == bike && close(q.cost(), 3.0); } catch (NoVehicleException e) { return false; } }, "pick the lowest tripCost");
check("range rules out the bike", () -> { try { Quote q = fleet.cheapest(10, 60, Zone.CITY); return q.vehicle() == evan && close(q.cost(), 15.0); } catch (NoVehicleException e) { return false; } }, "skip Electric vehicles whose rangeKm() is below km");
check("range rules out the electric van", () -> { try { Quote q = fleet.cheapest(500, 300, Zone.RURAL); return q.vehicle() == van && close(q.cost(), 337.5); } catch (NoVehicleException e) { return false; } }, "300 km is beyond 250");
check("heavy loads need the truck", () -> { try { return fleet.cheapest(2000, 10, Zone.CITY).vehicle() == truck; } catch (NoVehicleException e) { return false; } }, "skip vehicles that cannot carry the weight");
check("impossible job throws NoVehicleException", () -> { try { fleet.cheapest(6000, 10, Zone.CITY); return false; } catch (NoVehicleException e) { return "no vehicle can carry 6000.0 kg for 10.0 km".equals(e.getMessage()); } }, "throw new NoVehicleException(\\"no vehicle can carry \\" + kg + \\" kg for \\" + km + \\" km\\")");
check("bad arguments throw IllegalArgumentException", () -> { int n = 0; try { fleet.cheapest(0, 10, Zone.CITY); } catch (IllegalArgumentException e) { n++; } catch (NoVehicleException e) { } try { fleet.cheapest(5, -1, Zone.CITY); } catch (IllegalArgumentException e) { n++; } catch (NoVehicleException e) { } return n == 2; }, "guard kg and km first");
Fleet twins = new Fleet();
Vehicle first = new Van("A");
twins.add(first);
twins.add(new Van("B"));
check("on a tie, the first vehicle wins", () -> { try { return twins.cheapest(100, 10, Zone.CITY).vehicle() == first; } catch (NoVehicleException e) { return false; } }, "replace the best only when strictly cheaper");`,
  },
};
