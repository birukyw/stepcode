# Project: Delivery Fleet

A delivery company owns bikes, vans, electric vans and trucks. For every job (a weight, a distance and a zone), the dispatcher wants the **cheapest vehicle that can actually do it**. In this project you model the fleet with everything from this module: an **enum** for zones, an **abstract class** for vehicles, **subclasses** that override their costs, an **interface** for electric vehicles with limited range, a **checked exception** for impossible jobs, and polymorphism to compare them all in one loop.

The checks build your objects and call your methods directly, so use exactly the names below.

## The pieces

**`enum Zone`**: `CITY` (multiplier 1.0), `SUBURB` (1.5), `RURAL` (2.5), with a method `double multiplier()`.

**`interface Electric`**: one method, `int rangeKm()`.

**`abstract class Vehicle`**:

| Member | Contract |
|---|---|
| `Vehicle(String id, double maxKg)` | stores both, in private fields |
| `String getId()`, `double getMaxKg()` | getters |
| `abstract double costPerKm()` | each kind of vehicle decides |
| `boolean canCarry(double kg)` | `true` if `kg` is at most `maxKg` |
| `final double tripCost(double km, Zone zone)` | `km × costPerKm() × zone multiplier`; `final`, so no subclass can change the formula |
| `toString()` | `V1 (Van)`: the id, then the class name in brackets (`getClass().getSimpleName()`) |

**The vehicles**:

| Class | Extends / implements | Max kg | Cost per km | Range |
|---|---|---|---|---|
| `Bike(String id)` | `Vehicle`, `Electric` | 20 | 0.10 | 40 km |
| `Van(String id)` | `Vehicle` | 800 | 0.45 | |
| `ElectricVan(String id)` | `Van`, `Electric` | 800 (from Van) | 0.25 | 250 km |
| `Truck(String id)` | `Vehicle` | 5000 | 1.20 | |

**`class NoVehicleException extends Exception`** with a constructor taking the message.

**`record Quote(Vehicle vehicle, double cost)`**: a vehicle and its price for one job.

**`class Fleet`**:

| Member | Contract |
|---|---|
| `void add(Vehicle v)` | adds a vehicle (room for 20) |
| `int count()` | how many vehicles there are |
| `Quote cheapest(double kg, double km, Zone zone) throws NoVehicleException` | the cheapest vehicle that can carry `kg` and, if it is `Electric`, has a range of at least `km`. On a tie, the vehicle added first wins. Throws `IllegalArgumentException` if `kg` or `km` is not positive, and `NoVehicleException` with the message `no vehicle can carry 6000.0 kg for 10.0 km` (with the real numbers) if nothing fits. |

## What main prints

The starter's `main` builds a fleet of one of each vehicle and asks for five jobs in the city. When everything works:

```tree
10 kg, 30 km: B1 (Bike) for 3.00
10 kg, 60 km: E1 (ElectricVan) for 15.00
500 kg, 300 km: V1 (Van) for 135.00
2000 kg, 10 km: T1 (Truck) for 12.00
refused: no vehicle can carry 6000.0 kg for 10.0 km
```

Look at the second and third jobs: the bike (cheapest) cannot ride 60 km, and the electric van (cheaper than the van) cannot drive 300 km.

## Plan

1. `Zone` and `Electric` are small: start there.
2. Write `Vehicle`. Note that `tripCost` calls the abstract `costPerKm()`: each vehicle's own version will run (lesson J1.7.2).
3. Write the four vehicle classes. `ElectricVan` extends `Van`, so it inherits the 800 kg limit and only overrides the cost, plus the interface method.
4. Write `Fleet.cheapest`: guard the arguments, then loop over the vehicles, skip those that cannot carry the load, and skip electric ones whose range is too short (`v instanceof Electric e && km > e.rangeKm()`). Keep the best `Quote` so far.
5. Throw `NoVehicleException` if nothing fitted.

The starter contains every type with placeholder bodies, so it compiles from the first Run.

+++ Hint: the cheapest loop
```py
Quote best = null;
for (int i = 0; i < count; i++) {
    Vehicle v = vehicles[i];
    // skip if it cannot carry kg, or if it is Electric and km > its range
    double cost = v.tripCost(km, zone);
    // keep it if best is null or cost < best.cost()
}
```
Using `<` (not `<=`) keeps the earlier vehicle on a tie.
+++

+++ Full solution
Try it yourself first: each failing check says what it tried.

```java
enum Zone {
    CITY(1.0), SUBURB(1.5), RURAL(2.5);

    private final double multiplier;

    Zone(double multiplier) {
        this.multiplier = multiplier;
    }

    double multiplier() {
        return multiplier;
    }
}

interface Electric {
    int rangeKm();
}

abstract class Vehicle {
    private final String id;
    private final double maxKg;

    Vehicle(String id, double maxKg) {
        this.id = id;
        this.maxKg = maxKg;
    }

    String getId() {
        return id;
    }

    double getMaxKg() {
        return maxKg;
    }

    abstract double costPerKm();

    boolean canCarry(double kg) {
        return kg <= maxKg;
    }

    final double tripCost(double km, Zone zone) {
        return km * costPerKm() * zone.multiplier();
    }

    @Override
    public String toString() {
        return id + " (" + getClass().getSimpleName() + ")";
    }
}

class Bike extends Vehicle implements Electric {
    Bike(String id) {
        super(id, 20);
    }

    @Override
    double costPerKm() {
        return 0.10;
    }

    @Override
    public int rangeKm() {
        return 40;
    }
}

class Van extends Vehicle {
    Van(String id) {
        super(id, 800);
    }

    @Override
    double costPerKm() {
        return 0.45;
    }
}

class ElectricVan extends Van implements Electric {
    ElectricVan(String id) {
        super(id);
    }

    @Override
    double costPerKm() {
        return 0.25;
    }

    @Override
    public int rangeKm() {
        return 250;
    }
}

class Truck extends Vehicle {
    Truck(String id) {
        super(id, 5000);
    }

    @Override
    double costPerKm() {
        return 1.20;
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
        if (count == vehicles.length) {
            throw new IllegalStateException("fleet is full");
        }
        vehicles[count++] = v;
    }

    int count() {
        return count;
    }

    Quote cheapest(double kg, double km, Zone zone) throws NoVehicleException {
        if (kg <= 0 || km <= 0) {
            throw new IllegalArgumentException("weight and distance must be positive");
        }
        Quote best = null;
        for (int i = 0; i < count; i++) {
            Vehicle v = vehicles[i];
            if (!v.canCarry(kg)) continue;
            if (v instanceof Electric e && km > e.rangeKm()) continue;
            double cost = v.tripCost(km, zone);
            if (best == null || cost < best.cost()) {
                best = new Quote(v, cost);
            }
        }
        if (best == null) {
            throw new NoVehicleException("no vehicle can carry " + kg + " kg for " + km + " km");
        }
        return best;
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
```

`Fleet.cheapest` never asks "is this a bike or a truck?": it calls `canCarry` and `tripCost`, and each object answers for itself. The only type check is for the **ability** `Electric`, which unrelated vehicles share. Adding a scooter or a cargo drone later means writing one new class, and the fleet code does not change.
+++
