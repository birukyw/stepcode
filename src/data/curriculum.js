// Course outline (titles only). Lesson bodies live in src/content/lessons/.
// Two courses share one pool of tracks: Learn Python (beginner) and Speak Python (the extras).
const SECTIONS = [
  {
    "id": "phase-py-foundations",
    "title": "Track 1: Beginner Python Foundations",
    "subtitle": "Variables, Decisions, Loops, Lists, Functions, Dictionaries, Errors, Files & Classes",
    "modules": [
      {
        "id": "m1-1",
        "title": "Thinking in Code — Expressions, State & Memory",
        "lessons": [
          {
            "id": "1.1.1",
            "title": "The Sequential Machine"
          },
          {
            "id": "1.1.2",
            "title": "Variables Are Labels, Not Boxes"
          },
          {
            "id": "1.1.3",
            "title": "Arithmetic & Modular Clocks"
          },
          {
            "id": "1.1.4",
            "title": "Strings & Pattern Assembly"
          },
          {
            "id": "1.1.5",
            "title": "Shape-Shifting Types & Input"
          }
        ]
      },
      {
        "id": "m1-2",
        "title": "Logic Gates & Decision Trees",
        "lessons": [
          {
            "id": "1.2.1",
            "title": "Truth, Lies & Comparisons"
          },
          {
            "id": "1.2.2",
            "title": "Forking the Path"
          },
          {
            "id": "1.2.3",
            "title": "Multi-Way Decision Trees"
          },
          {
            "id": "1.2.4",
            "title": "Combining Logic Gates"
          },
          {
            "id": "1.2.5",
            "title": "Short-Circuiting & Truthiness"
          }
        ]
      },
      {
        "id": "m1-3",
        "title": "Iteration, Patterns & Loop Mechanics",
        "lessons": [
          {
            "id": "1.3.1",
            "title": "State Machines & while Loops"
          },
          {
            "id": "1.3.2",
            "title": "Counting with Sequences & range"
          },
          {
            "id": "1.3.3",
            "title": "The Accumulator Pattern"
          },
          {
            "id": "1.3.4",
            "title": "Loop Control: break, continue & else"
          },
          {
            "id": "1.3.5",
            "title": "2D Grids & Nested Loops"
          }
        ]
      },
      {
        "id": "m1-4",
        "title": "Ordered Collections — Sequences, Slicing & Mutability",
        "lessons": [
          {
            "id": "1.4.1",
            "title": "Zero-Based Indexing & Negative Offsets"
          },
          {
            "id": "1.4.2",
            "title": "Surgical Slicing"
          },
          {
            "id": "1.4.3",
            "title": "Dynamic Lists & Mutation"
          },
          {
            "id": "1.4.4",
            "title": "The Aliasing Trap (Memory Deep Dive)"
          },
          {
            "id": "1.4.5",
            "title": "Tuples & Structural Unpacking"
          },
          {
            "id": "1.4.6",
            "title": "Strings as Immutable Sequences"
          }
        ]
      },
      {
        "id": "m1-5",
        "title": "Functional Abstraction — Scope, Contracts & Modularity",
        "lessons": [
          {
            "id": "1.5.1",
            "title": "Black Boxes & Signatures"
          },
          {
            "id": "1.5.2",
            "title": "return vs. print (The Classic Trap)"
          },
          {
            "id": "1.5.3",
            "title": "The Call Stack & LEGB Scope"
          },
          {
            "id": "1.5.4",
            "title": "Flexible Interfaces & Mutable Default Traps"
          },
          {
            "id": "1.5.5",
            "title": "Pure Functions vs. Side Effects"
          }
        ]
      },
      {
        "id": "m1-6",
        "title": "Associative Data — Hash Maps, Sets & Modeling",
        "lessons": [
          {
            "id": "1.6.1",
            "title": "Why Lists Are Slow at Searching"
          },
          {
            "id": "1.6.2",
            "title": "Safe Lookups & Frequency Counting"
          },
          {
            "id": "1.6.3",
            "title": "Iterating & Transforming Dictionaries"
          },
          {
            "id": "1.6.4",
            "title": "Sets: Uniqueness & Venn Algebra"
          },
          {
            "id": "1.6.5",
            "title": "Nested Data Modeling"
          },
          {
            "id": "1.6.6",
            "title": "Guided Build: A Mini Search Engine"
          }
        ]
      },
      {
        "id": "m1-7",
        "title": "Real-World Python — Errors, Files, Modules & Classes",
        "lessons": [
          { "id": "1.7.1", "title": "Reading Errors & Debugging Like a Detective" },
          { "id": "1.7.2", "title": "Handling Exceptions with try/except" },
          { "id": "1.7.3", "title": "Reading & Writing Files" },
          { "id": "1.7.4", "title": "Modules & the Standard Library" },
          { "id": "1.7.5", "title": "Comprehensions & Handy Built-ins" },
          { "id": "1.7.6", "title": "Your First Class: Objects & Methods" },
          { "id": "1.7.7", "title": "Python Beyond the Browser: Scripts, pip & Virtual Environments" }
        ]
      }
    ]
  },
  {
    "id": "phase-py-dsa",
    "title": "Track 2: Data Structures, Algorithms & Complexity in Python",
    "subtitle": "Two Pointers, Linked Lists, Stacks, Queues, Trees, Heaps, Graphs & Dynamic Programming",
    "modules": [
      {
        "id": "m2-1",
        "title": "Algorithmic Complexity, Arrays & Two-Pointer Paradigms",
        "lessons": [
          {
            "id": "2.1.1",
            "title": "Asymptotic Analysis & Big-O Intuition"
          },
          {
            "id": "2.1.2",
            "title": "Dynamic Arrays & Amortized Analysis"
          },
          {
            "id": "2.1.3",
            "title": "Converging & Parallel Two Pointers"
          },
          {
            "id": "2.1.4",
            "title": "Fixed & Dynamic Sliding Windows"
          },
          {
            "id": "2.1.5",
            "title": "Prefix Sums & Difference Arrays"
          }
        ]
      },
      {
        "id": "m2-2",
        "title": "Linear Structures — Linked Lists, Stacks, Queues & Monotonic Patterns",
        "lessons": [
          {
            "id": "2.2.1",
            "title": "Singly & Doubly Linked Lists"
          },
          {
            "id": "2.2.2",
            "title": "Fast & Slow Pointers (Floyd's Cycle)"
          },
          {
            "id": "2.2.3",
            "title": "Stacks & Recursive Call Frames"
          },
          {
            "id": "2.2.6",
            "title": "Recursion from Scratch: Base Cases & Trusting the Call"
          },
          {
            "id": "2.2.4",
            "title": "Queues, Ring Buffers & collections.deque"
          },
          {
            "id": "2.2.5",
            "title": "Monotonic Stacks & Monotonic Deques"
          }
        ]
      },
      {
        "id": "m2-3",
        "title": "Searching, Sorting, Hashing Internals & Bit Manipulation",
        "lessons": [
          {
            "id": "2.3.1",
            "title": "Binary Search on Arrays & Answer Spaces"
          },
          {
            "id": "2.3.6",
            "title": "Simple Sorts: Selection, Insertion & Bubble"
          },
          {
            "id": "2.3.2",
            "title": "Divide & Conquer Sorting: Merge, Quick & Timsort"
          },
          {
            "id": "2.3.3",
            "title": "Hash Tables Under the Hood"
          },
          {
            "id": "2.3.4",
            "title": "Combining Hash Maps + Doubly Linked Lists (LRU Cache)"
          },
          {
            "id": "2.3.5",
            "title": "Bitwise Algebra & Bitmasks"
          },
          {
            "id": "2.3.7",
            "title": "String Matching: Rolling Hash & KMP"
          }
        ]
      },
      {
        "id": "m2-4",
        "title": "Hierarchical Data — Trees, BSTs, Heaps & Tries",
        "lessons": [
          {
            "id": "2.4.1",
            "title": "Binary Trees & DFS Traversals"
          },
          {
            "id": "2.4.2",
            "title": "Level-Order BFS & Tree Serialization"
          },
          {
            "id": "2.4.3",
            "title": "Binary Search Trees (BST) & Balance"
          },
          {
            "id": "2.4.4",
            "title": "Binary Heaps & Priority Queues (heapq)"
          },
          {
            "id": "2.4.5",
            "title": "Prefix Trees (Tries) & Autocomplete"
          },
          {
            "id": "2.4.6",
            "title": "Range Queries: Segment Trees & Fenwick Trees"
          }
        ]
      },
      {
        "id": "m2-5",
        "title": "Graph Theory & Network Algorithms",
        "lessons": [
          {
            "id": "2.5.1",
            "title": "Graph Representations: Adjacency Lists & Matrices"
          },
          {
            "id": "2.5.2",
            "title": "Graph DFS, Connected Components & Cycle Detection"
          },
          {
            "id": "2.5.3",
            "title": "Shortest Paths on Unweighted Graphs (Multi-Source BFS)"
          },
          {
            "id": "2.5.4",
            "title": "Topological Sort & DAG Dependency Resolution"
          },
          {
            "id": "2.5.5",
            "title": "Weighted Shortest Paths: Dijkstra"
          },
          {
            "id": "2.5.7",
            "title": "Negative Edges: Bellman-Ford & Floyd-Warshall"
          },
          {
            "id": "2.5.6",
            "title": "Disjoint Set Union (Union-Find) & MST"
          }
        ]
      },
      {
        "id": "m2-6",
        "title": "Combinatorial Search, Greedy Paradigms & Dynamic Programming",
        "lessons": [
          {
            "id": "2.6.1",
            "title": "Backtracking & State-Space Pruning"
          },
          {
            "id": "2.6.2",
            "title": "Greedy Algorithms & Interval Scheduling"
          },
          {
            "id": "2.6.3",
            "title": "1D Dynamic Programming: Memoization vs. Tabulation"
          },
          {
            "id": "2.6.5",
            "title": "DP Problem Clinic: From Brute Force to Table"
          },
          {
            "id": "2.6.4",
            "title": "2D Dynamic Programming: Grids & Knapsack"
          },
          {
            "id": "2.6.6",
            "title": "String DP: Longest Common Subsequence & Edit Distance"
          }
        ]
      }
    ]
  },
  {
    "id": "phase-py-systems",
    "title": "Track 3: Applied Python & Software Engineering Systems",
    "subtitle": "Generators, OOP Patterns, Concurrency/GIL/AsyncIO, SQLite & Unit Testing",
    "modules": [
      {
        "id": "m3-1",
        "title": "Pythonic Expressiveness — Comprehensions, Generators & Closures",
        "lessons": [
          {
            "id": "3.1.1",
            "title": "Declarative Data Pipelines"
          },
          {
            "id": "3.1.2",
            "title": "First-Class Functions & Lambdas"
          },
          {
            "id": "3.1.3",
            "title": "Iterators, Generators & Lazy Streams"
          },
          {
            "id": "3.1.4",
            "title": "Advanced Iteration & itertools"
          },
          {
            "id": "3.1.5",
            "title": "Closures & Function Decorators"
          }
        ]
      },
      {
        "id": "m3-2",
        "title": "Object-Oriented Architecture, SOLID & Design Patterns",
        "lessons": [
          {
            "id": "3.2.1",
            "title": "Blueprints, Instances & self Mechanics"
          },
          {
            "id": "3.2.2",
            "title": "Encapsulation, Invariants & Descriptors"
          },
          {
            "id": "3.2.3",
            "title": "The Python Data Model (Dunder Protocols)"
          },
          {
            "id": "3.2.4",
            "title": "Inheritance, MRO & Composition"
          },
          {
            "id": "3.2.5",
            "title": "Modern Dataclasses & Structural Matching"
          },
          {
            "id": "3.2.6",
            "title": "SWE Design Patterns in Python"
          }
        ]
      },
      {
        "id": "m3-3",
        "title": "Defensive Systems — Exceptions, Context Managers & Relational SQLite",
        "lessons": [
          {
            "id": "3.3.1",
            "title": "Exception Hierarchies & Custom Errors"
          },
          {
            "id": "3.3.2",
            "title": "Context Managers & Resource Safety"
          },
          {
            "id": "3.3.3",
            "title": "Filesystem Engineering & Serialization"
          },
          {
            "id": "3.3.4",
            "title": "Embedded Relational Persistence (sqlite3)"
          },
          {
            "id": "3.3.5",
            "title": "Structured Logging & CLI Tools"
          }
        ]
      },
      {
        "id": "m3-4",
        "title": "Concurrency, Parallelism & Asynchronous Systems",
        "lessons": [
          {
            "id": "3.4.1",
            "title": "CPU-Bound vs. I/O-Bound & The GIL"
          },
          {
            "id": "3.4.2",
            "title": "Threads, Race Conditions & Synchronization"
          },
          {
            "id": "3.4.3",
            "title": "True Parallelism with multiprocessing"
          },
          {
            "id": "3.4.4",
            "title": "Cooperative Multitasking & The Event Loop"
          },
          {
            "id": "3.4.5",
            "title": "Structured Async Concurrency"
          }
        ]
      },
      {
        "id": "m3-5",
        "title": "Software Craftsmanship — Static Typing, Testing & Internals",
        "lessons": [
          {
            "id": "3.5.1",
            "title": "Static Type Systems & Structural Protocols"
          },
          {
            "id": "3.5.2",
            "title": "Unit Testing, Fixtures & Parameterization"
          },
          {
            "id": "3.5.3",
            "title": "Mocking, Stubbing & Dependency Isolation"
          },
          {
            "id": "3.5.4",
            "title": "Packaging, Virtual Environments & Architecture"
          },
          {
            "id": "3.5.5",
            "title": "CPython Memory Internals & Profiling"
          }
        ]
      }
    ]
  },
  {
    "id": "phase-py-aiml",
    "title": "Track 4: Data Science, Machine Learning & Deep Learning",
    "subtitle": "NumPy, Data, Classical ML from Scratch, Autograd, CNNs, Transformers & PyTorch",
    "modules": [
      {
        "id": "m4-1",
        "title": "Numerical Computing, Linear Algebra & Vectorization (NumPy)",
        "lessons": [
          {
            "id": "4.1.1",
            "title": "Why Python Loops Are Slow & Contiguous Tensors"
          },
          {
            "id": "4.1.2",
            "title": "Broadcasting Rules & Boolean Masking"
          },
          {
            "id": "4.1.3",
            "title": "Linear Algebra as Geometry: Dot Products & Projections"
          },
          {
            "id": "4.1.4",
            "title": "Probability Distributions, Sampling & Monte Carlo"
          },
          {
            "id": "4.1.5",
            "title": "Numerical Calculus & Gradient Landscapes"
          }
        ]
      },
      {
        "id": "m4-2",
        "title": "Data Engineering, Exploratory Analysis & Feature Pipelines",
        "lessons": [
          {
            "id": "4.2.1",
            "title": "Tabular Dataframes, Indexing & Vectorized Cleaning"
          },
          {
            "id": "4.2.2",
            "title": "Relational Joins, Window Functions & GroupBy"
          },
          {
            "id": "4.2.3",
            "title": "Statistical Signals, Outliers & Spurious Correlations"
          },
          {
            "id": "4.2.4",
            "title": "Feature Engineering: Scaling & Categorical Encoding"
          },
          {
            "id": "4.2.5",
            "title": "Train/Val/Test Splits & The Data Leakage Trap"
          }
        ]
      },
      {
        "id": "m4-3",
        "title": "Classical Machine Learning — Algorithms From Scratch",
        "lessons": [
          {
            "id": "4.3.1",
            "title": "Linear Regression & Gradient Descent From Scratch"
          },
          {
            "id": "4.3.2",
            "title": "Logistic Regression, Sigmoids & Cross-Entropy"
          },
          {
            "id": "4.3.3",
            "title": "Distance Geometry: k-NN & K-Means Clustering"
          },
          {
            "id": "4.3.4",
            "title": "Decision Trees, Entropy & Information Gain"
          },
          {
            "id": "4.3.5",
            "title": "Ensemble Power: Random Forests & Gradient Boosting"
          }
        ]
      },
      {
        "id": "m4-4",
        "title": "Model Evaluation, Regularization & Production ML",
        "lessons": [
          {
            "id": "4.4.1",
            "title": "The Bias-Variance Trade-off & Regularization (L1/L2)"
          },
          {
            "id": "4.4.2",
            "title": "Imbalanced Metrics: Precision, Recall, F1 & ROC-AUC"
          },
          {
            "id": "4.4.3",
            "title": "Cross-Validation & Hyperparameter Search"
          },
          {
            "id": "4.4.4",
            "title": "Dimensionality Reduction: PCA & Embeddings"
          },
          {
            "id": "4.4.5",
            "title": "Reproducible ML Pipelines & Model Serialization"
          }
        ]
      },
      {
        "id": "m4-5",
        "title": "Neural Networks, Deep Learning & Modern AI Architectures",
        "lessons": [
          {
            "id": "4.5.1",
            "title": "Perceptrons, Non-Linearity & The XOR Problem"
          },
          {
            "id": "4.5.2",
            "title": "Computational Graphs & Backpropagation (Micro-Autograd)"
          },
          {
            "id": "4.5.3",
            "title": "Training Deep Networks: Optimizers, BatchNorm & Dropout"
          },
          {
            "id": "4.5.4",
            "title": "Spatial & Sequential Inductors: Convolutions & Embeddings"
          },
          {
            "id": "4.5.5",
            "title": "Self-Attention & Transformers"
          }
        ]
      },
      {
        "id": "m4-6",
        "title": "Deep Learning with PyTorch — From Scratch to Real Frameworks",
        "lessons": [
          {
            "id": "4.6.1",
            "title": "Tensors & Autograd in PyTorch: Your Micro-Autograd, Industrial Strength"
          },
          {
            "id": "4.6.2",
            "title": "nn.Module, Datasets, DataLoaders & the Training Loop"
          },
          {
            "id": "4.6.3",
            "title": "Training a CNN on Real Images (and Using a GPU)"
          },
          {
            "id": "4.6.4",
            "title": "Transfer Learning: Fine-Tuning a Pretrained Model"
          },
          {
            "id": "4.6.5",
            "title": "A Tiny Language Model with a Transformer"
          }
        ]
      }
    ]
  }
];


// ---- Java: a complete course for beginners, then DSA in Java ----
const jmod = (id, title, lessons) => ({ id, title, lessons: lessons.map((t, i) => ({ id: `${id.replace('-', '.')}.${i + 1}`, title: t })) });
const JAVA_SECTIONS = [
  {
    id: 'phase-java-foundations',
    title: 'Java Foundations',
    level: 'Beginner',
    subtitle: 'Your first programs, decisions, loops, arrays, methods, classes, object-oriented design and collections',
    modules: [
      jmod('j1-1', 'First Programs — Talking to the Computer in Java', ['Your First Java Program', 'Printing, Comments & Compile Errors', 'Variables & Primitive Types', 'Arithmetic, Integer Division & Overflow', 'Strings & Characters', 'Reading Input with Scanner']),
      jmod('j1-2', 'Decisions — Teaching Your Program to Choose', ['Booleans & Comparisons', 'if and else', 'Chains of else if', 'Combining Conditions & Short-Circuiting', 'switch & Switch Expressions']),
      jmod('j1-3', 'Loops — Doing Things Again and Again', ['while & do-while', 'The for Loop', 'break, continue & Labels', 'Loops Inside Loops', 'Loop Patterns: Counting, Summing & Searching']),
      jmod('j1-4', 'Arrays & Text — Many Values at Once', ['Arrays: Rows of Boxes', 'Array Algorithms by Hand', 'Two-Dimensional Arrays', 'char, String & StringBuilder', 'The Arrays Toolbox & Sorting']),
      jmod('j1-5', 'Methods — Naming Your Ideas', ['Writing Your Own Methods', 'Parameters, Return Values & Pass-by-Value', 'Overloading & Scope', 'Recursion & the Call Stack', 'Designing & Testing Methods']),
      jmod('j1-6', 'Classes & Objects — Building Your Own Types', ['Classes & Objects', 'Constructors & this', 'Encapsulation: private, Getters & Setters', 'static vs Instance', 'toString, equals & hashCode', 'null, NullPointerException & Records']),
      jmod('j1-7', 'Object-Oriented Design — Families of Types', ['Inheritance', 'Overriding & Polymorphism', 'Abstract Classes & Interfaces', 'Enums', 'Exceptions: When Things Go Wrong', 'Generics: Types That Take Types']),
      jmod('j1-8', 'Collections — Java\'s Data Structure Library', ['ArrayList & Autoboxing', 'HashMap: Look Things Up by Key', 'HashSet & Choosing a Collection', 'Iterating Safely', 'Sorting with Comparable & Comparator', 'Lambdas & Streams']),
    ],
  },
  {
    id: 'phase-java-dsa',
    title: 'DSA in Java',
    level: 'Intermediate',
    subtitle: 'Complexity, linked structures, searching and sorting, trees, graphs, recursion and dynamic programming, the Java way',
    modules: [
      jmod('j2-1', 'Complexity & Arrays in Java', ['Big-O, Time & Memory in Java', 'Inside ArrayList', 'Two Pointers', 'Sliding Windows', 'Prefix Sums']),
      jmod('j2-2', 'Linked Structures, Stacks & Queues', ['Linked Lists from Scratch', 'Fast & Slow Pointers', 'Stacks with ArrayDeque', 'Queues & Deques', 'Monotonic Stacks']),
      jmod('j2-3', 'Searching, Sorting & Hashing', ['Binary Search', 'Sorting Algorithms & Comparators', 'Inside HashMap', 'An LRU Cache with LinkedHashMap', 'Bit Manipulation']),
      jmod('j2-4', 'Trees & Heaps', ['Binary Trees & Depth-First Search', 'Breadth-First Search & Levels', 'Binary Search Trees & TreeMap', 'Heaps & PriorityQueue', 'Tries']),
      jmod('j2-5', 'Graphs', ['Representing Graphs', 'Depth-First Search & Components', 'Breadth-First Search & Shortest Paths', 'Topological Sort', 'Dijkstra\'s Algorithm', 'Union-Find & Minimum Spanning Trees']),
      jmod('j2-6', 'Recursion, Greedy & Dynamic Programming', ['Backtracking', 'Greedy Algorithms', 'Dynamic Programming in 1D', 'Dynamic Programming in 2D', 'Java for Interviews & Contests']),
    ],
  },
  {
    id: 'phase-java-spring',
    title: 'Spring Boot',
    level: 'Advanced',
    subtitle: 'Build real web services in Java: Maven, REST APIs, databases with JPA, validation, security and tests, the way companies do',
    modules: [
      jmod('j3-1', 'Java for the Web — Tools Before Frameworks', ['How the Web Talks: HTTP, JSON & REST', 'Maven, Dependencies & Project Layout', 'Your First Spring Boot App', 'Dependency Injection & Beans', 'Configuration & Profiles']),
      jmod('j3-2', 'REST APIs with Spring MVC', ['Controllers & Routes', 'Request Bodies, Path & Query Parameters', 'Validation & Error Responses', 'DTOs & Mapping', 'Designing a Clean API']),
      jmod('j3-3', 'Data with Spring Data JPA', ['Databases & SQL for Java Developers', 'Entities & Repositories', 'Relationships: One-to-Many & Many-to-Many', 'Queries, Paging & Sorting', 'Transactions & Migrations']),
      jmod('j3-4', 'Security & Users', ['Passwords, Hashing & Spring Security', 'Login with JWT Tokens', 'Roles & Protected Routes', 'CORS & Common Attacks']),
      jmod('j3-5', 'Testing & Quality', ['Unit Tests with JUnit & Mockito', 'Testing Controllers & Repositories', 'Logging & Error Handling', 'Clean Architecture: Layers & Packages']),
      jmod('j3-6', 'Shipping It', ['Docker for Java Apps', 'Deploying to the Cloud', 'Caching & Performance', 'Your API in Production: Monitoring']),
    ],
  },
];
const JAVA_FINALS = [
  { id: 'java-track-1', title: 'The Pocket Bank', tagline: 'A bank system with accounts, transactions, interfaces, exceptions and collections, all tested.' },
  { id: 'java-track-2', title: 'Route & Autocomplete Engine in Java', tagline: 'Trie autocomplete, Dijkstra shortest paths and an LRU cache, built with Java collections.' },
  { id: 'java-track-3', title: 'The Campus Market API', tagline: 'A Spring Boot backend for buying and selling between students: users, listings, orders, security and tests.' },
];
JAVA_FINALS.forEach((f, i) => { JAVA_SECTIONS[i].final = f; });

// Learn Web: HTML, CSS and JavaScript, all running in the browser. Lesson ids look like "w1.1.3".
const wmod = (id, title, lessons) => ({ id, title, lessons: lessons.map((t, i) => ({ id: `${id.replace('-', '.')}.${i + 1}`, title: t })) });
const WEB_SECTIONS = [
  {
    id: 'phase-web-pages',
    title: 'Pages',
    level: 'Beginner',
    subtitle: 'How the web works, then HTML: text, links, images, lists, tables, forms and pages everyone can use',
    final: { id: 'web-track-1', title: 'Profile Page', tagline: 'A complete page about you: navigation, a photo, what you are learning, a projects table, a contact form and a FAQ.' },
    modules: [
      wmod('w1-1', 'How the Web Works — Browsers, Servers & Your First Page', ['What Happens When You Type a URL', 'Three Languages, Three Jobs', 'Your First Page', 'Files, Folders & Paths', 'How to Get Unstuck']),
      wmod('w1-2', 'Elements & Text — The Building Blocks', ['Anatomy of an Element', 'The Boilerplate', 'Headings & Paragraphs', 'Text with Meaning', 'Characters, Entities & Emoji']),
      wmod('w1-3', 'Links, Images, Lists & Tables', ['Links', 'Images', 'Lists', 'Tables', 'Audio, Video & Embeds']),
      wmod('w1-4', 'Forms — Asking the Visitor', ['form, label & input', 'Input Types', 'select, textarea & Buttons', 'Validation in the Browser']),
      wmod('w1-5', 'Semantic HTML & Accessibility — Pages for Everyone', ['Page Landmarks', 'article, section & Friends', 'Accessibility Basics', 'Checking Your HTML', 'The head: Titles, Meta Tags & Sharing']),
    ],
  },
  {
    id: 'phase-web-style',
    title: 'Style',
    level: 'Beginner',
    subtitle: 'CSS: selectors and the cascade, colour and type, the box model, Flexbox, Grid, responsive layouts and motion',
    final: { id: 'web-track-2', title: 'Styled Portfolio', tagline: 'Your profile page restyled: CSS variables, a Flexbox nav, Grid project cards, phone-ready and with hover effects.' },
    modules: [
      wmod('w2-1', 'Selectors & the Cascade — Choosing What to Style', ['Three Ways to Add CSS', 'Rules & Selectors', 'Pseudo-classes', 'The Cascade & Specificity', 'Inheritance']),
      wmod('w2-2', 'Colour, Type & Units — Making It Look Good', ['Colours', 'Fonts', 'Text Layout', 'Units', 'Backgrounds', 'Borders, Rounded Corners & Shadows']),
      wmod('w2-3', 'The Box Model — Everything Is a Box', ['Everything Is a Box', 'box-sizing', 'display', 'Centring & Margin Collapsing', 'Overflow & Images That Fit', 'Pseudo-elements']),
      wmod('w2-4', 'Flexbox — Rows and Columns', ['Flex Containers & Items', 'justify-content & align-items', 'gap, wrap & direction', 'grow, shrink & basis', 'Flexbox Patterns', 'Styling Forms & Buttons']),
      wmod('w2-5', 'Grid & Positioning — Whole-Page Layouts', ['Grid Basics', 'repeat, minmax & auto-fit', 'Grid Areas', 'position', 'Layers & z-index']),
      wmod('w2-6', 'Responsive & Motion — Every Screen, a Little Life', ['Mobile First', 'Media Queries', 'Responsive Images & clamp()', 'Transitions & Transforms', 'Keyframe Animations', 'CSS Variables & Themes', 'Debugging CSS']),
    ],
  },
  {
    id: 'phase-web-behaviour',
    title: 'Behaviour',
    level: 'Beginner',
    subtitle: 'JavaScript: values, decisions, loops, functions, arrays and objects, then the DOM, events, fetch and saving data',
    final: { id: 'web-track-3', title: 'Study Planner', tagline: 'Add, tick, delete and filter tasks, saved in the browser, with a quote of the day that still works offline.' },
    modules: [
      wmod('w3-1', 'JavaScript Basics — Talking to the Console', ['Hello, Console', 'let & const', 'Data Types', 'Strings & Template Literals', 'Numbers & Math', 'Reading JavaScript Errors']),
      wmod('w3-2', 'Decisions & Loops', ['Comparison & Logic', 'if, else if & else', 'switch & the Ternary', 'while & for', 'for...of & Breaking Out']),
      wmod('w3-3', 'Functions — Naming Your Ideas', ['Declaring & Calling Functions', 'Arrow Functions', 'Scope', 'Callbacks', 'Default Parameters & Errors', 'Small, Testable Functions']),
      wmod('w3-4', 'Arrays & Objects — Organising Data', ['Arrays', 'map, filter, find & reduce', 'Objects', 'Arrays of Objects', 'String Methods', 'Spread, Destructuring & Sorting', 'JSON', 'Dates']),
      wmod('w3-5', 'The DOM & Events — Pages That Respond', ['The DOM Tree', 'Changing the Page', 'Creating Elements', 'Events', 'Forms in JavaScript', 'Event Delegation', 'Timers in the Page']),
      wmod('w3-6', 'Data & Memory — Fetching and Saving', ['Asynchronous Code', 'fetch & async/await', 'Loading & Error States', 'localStorage', 'Debugging JavaScript', 'Putting It Together']),
    ],
  },
  {
    id: 'phase-web-modern',
    title: 'Modern JavaScript',
    level: 'Intermediate',
    subtitle: 'The tools and the deeper language: modules and npm, closures and classes, the event loop, browser APIs, tests and TypeScript',
    final: { id: 'web-track-4', title: 'Weather Dashboard', tagline: 'Search a city, fetch its forecast, cache it, test the helpers and type it all with TypeScript.' },
    modules: [
      wmod('w4-1', 'Modules & Tooling — Working Like a Developer', ['ES Modules', 'npm & package.json', 'Vite & Dev Servers', 'Git for Web Projects', 'Linting & Formatting']),
      wmod('w4-2', 'Deeper JavaScript — How the Language Really Works', ['Closures', 'this & Classes', 'Prototypes', 'Iterators & Generators', 'Custom Errors']),
      wmod('w4-3', 'Async in Depth — Promises and the Event Loop', ['The Event Loop', 'Promises in Depth', 'Promise.all & Friends', 'Cancelling with AbortController', 'Web Workers']),
      wmod('w4-4', 'Browser APIs — What the Browser Gives You', ['URL & History', 'Intersection Observer', 'Canvas Basics', 'Drag & Drop', 'Clipboard & Notifications']),
      wmod('w4-5', 'Tests & TypeScript — Code You Can Trust', ['Unit Tests', 'Testing the DOM', 'TypeScript Basics', 'Typing Functions & Objects', 'Generics']),
    ],
  },
  {
    id: 'phase-web-react',
    title: 'React',
    level: 'Intermediate',
    subtitle: 'Build interfaces from components: JSX, props and state, effects and data, routing, context and shipping a real app',
    final: { id: 'web-track-5', title: 'Kanban Board', tagline: 'Columns and cards you drag between, saved and routed, with tests, deployed for anyone to use.' },
    modules: [
      wmod('w5-1', 'Components & JSX — Thinking in React', ['Why React', 'JSX', 'Components & Props', 'Rendering Lists', 'Conditional Rendering']),
      wmod('w5-2', 'State & Events — Interfaces That Change', ['useState', 'Handling Events', 'Forms in React', 'Lifting State Up', 'Updating Arrays & Objects']),
      wmod('w5-3', 'Effects & Data — Talking to the Outside World', ['useEffect', 'Fetching Data', 'Loading & Error States', 'useRef', 'Custom Hooks']),
      wmod('w5-4', 'Bigger Apps — Routing and Shared State', ['Routing', 'Context', 'useReducer', 'Styling Components', 'Performance & memo']),
      wmod('w5-5', 'Shipping React — Tested, Accessible, Online', ['Testing Components', 'Accessibility in React', 'Building for Production', 'Deploying']),
    ],
  },
  {
    id: 'phase-web-servers',
    title: 'Servers',
    level: 'Advanced',
    subtitle: 'The other side of the web: Node.js, REST APIs with Express, databases, users and security, then a full stack app online',
    final: { id: 'web-track-6', title: 'Campus Notes', tagline: 'A full stack notes app: React front end, Express API, SQLite database, sign-in, deployed.' },
    modules: [
      wmod('w6-1', 'Node.js — JavaScript on the Server', ['What Node Is', 'Files & Paths', 'npm Scripts', 'Environment Variables', 'A Tiny HTTP Server']),
      wmod('w6-2', 'REST APIs with Express', ['Routes & Methods', 'JSON In and Out', 'Middleware', 'Validation & Errors', 'Designing a REST API']),
      wmod('w6-3', 'Databases — Data That Stays', ['SQL in Five Minutes', 'SQLite from Node', 'Queries & Parameters', 'Relations', 'Migrations']),
      wmod('w6-4', 'Users & Security — Who Can Do What', ['Passwords & Hashing', 'Sessions & Cookies', 'Tokens (JWT)', 'Authorization', 'XSS, CSRF & SQL Injection']),
      wmod('w6-5', 'Full Stack — Putting It Online', ['Connecting React to Your API', 'CORS', 'Testing an API', 'Deploying a Full Stack App', 'Where to Go Next']),
    ],
  },
];

export const MODULES = [...SECTIONS, ...JAVA_SECTIONS, ...WEB_SECTIONS].flatMap((s) => s.modules.map((m) => ({ ...m, sectionId: s.id })));
export const getModule = (id) => MODULES.find((m) => m.id === id);
export const ALL_LESSONS = MODULES.flatMap((m) => m.lessons.map((l, i) => ({ ...l, moduleId: m.id, index: i })));
// The number learners see ("2.2.4") comes from the lesson's position, so a lesson inserted later
// (its id may be "2.2.6") still shows the right number. Ids stay fixed for progress and files.
export const lessonNumber = (id) => {
  const l = ALL_LESSONS.find((x) => x.id === id);
  return l ? `${l.moduleId.replace(/^[mjw]/, (c) => (c === 'm' ? '' : c.toUpperCase())).replace('-', '.')}.${l.index + 1}` : id;
};

// One hard capstone per track. Only the first has content so far.
export const FINALS = [
  { id: 'track-1', title: 'The Lost Terminal', tagline: 'Build the engine of a text adventure: parser, world, locked doors and a win condition.' },
  { id: 'track-2', title: 'Route & Autocomplete Engine', tagline: 'A mini maps app: trie autocomplete, Dijkstra shortest paths and an LRU cache.' },
  { id: 'track-3', title: 'Concurrent Task & Storage Engine', tagline: 'Async workers, SQLite persistence and a fully unit-tested job queue.' },
  { id: 'track-4', title: 'A Neural Network From Scratch', tagline: 'Write micro-autograd and train a classifier that really learns, with no frameworks.' },
];
FINALS.forEach((f, i) => { SECTIONS[i].final = f; });

// Track titles and levels. Titles say what you will be able to do, not what the topic is called.
const TRACK_META = [
  { title: 'Foundations', level: 'Beginner' },
  { title: 'Think Like an Engineer', level: 'Intermediate' },
  { title: 'Build Real Systems', level: 'Advanced' },
  { title: 'Teach a Machine', level: 'Expert' },
];
TRACK_META.forEach((m, i) => { SECTIONS[i].title = m.title; SECTIONS[i].level = m.level; });
export const TRACKS = SECTIONS;
export const JAVA_TRACKS = JAVA_SECTIONS;
export const WEB_TRACKS = WEB_SECTIONS;
// Colour and icon slot for a track: its position among its own language's tracks.
export const trackIndex = (section) => { const i = SECTIONS.indexOf(section); if (i >= 0) return i; const j = JAVA_SECTIONS.indexOf(section); return j >= 0 ? j : WEB_SECTIONS.indexOf(section); };

export const COURSES = [
  {
    id: 'learn-python',
    slug: 'python',
    path: '/python',
    title: 'Learn Python',
    short: 'Learn Python',
    tagline: 'From zero to your first real program',
    description: 'Start with your first print() and finish by building a text adventure engine. Short lessons, a live editor beside every one, and a project at the end of each module.',
    level: 'Beginner',
    language: 'python',
    sections: [SECTIONS[0]],
  },
  {
    id: 'speak-python',
    slug: 'further',
    path: '/further',
    title: 'Speak Python',
    short: 'Speak Python',
    tagline: 'Further on Python: data structures, algorithms and real systems',
    description: 'For when the basics feel comfortable. Data structures and algorithms, then real software systems, each track ending in a serious project.',
    level: 'Intermediate to advanced',
    language: 'python',
    sections: SECTIONS.slice(1, 3),
  },
  {
    id: 'learn-ai',
    slug: 'ai',
    path: '/ai',
    title: 'AI & Machine Learning',
    short: 'AI & ML',
    tagline: 'From numbers to a neural network you build yourself',
    description: 'Python for AI: NumPy, data, the maths behind learning and classic machine learning, then a neural network you write from scratch, and finally the same ideas in PyTorch, the framework real AI teams use.',
    level: 'Advanced',
    language: 'python',
    sections: [SECTIONS[3]],
  },
  {
    id: 'learn-java',
    slug: 'java',
    path: '/java',
    title: 'Learn Java',
    short: 'Learn Java',
    tagline: 'From your very first line to object-oriented programs',
    description: 'No experience needed. Write and run real Java beside every lesson: variables, decisions, loops, arrays, methods, classes, object-oriented design and collections, with a project at the end of each module.',
    level: 'Beginner',
    language: 'java',
    sections: [JAVA_SECTIONS[0]],
  },
  {
    id: 'speak-java',
    slug: 'java-further',
    path: '/java-further',
    title: 'Speak Java',
    short: 'Speak Java',
    tagline: 'Data structures and algorithms in Java, then real backends with Spring Boot',
    description: 'For when Java feels comfortable. First data structures and algorithms with the Java collections interviewers expect, then Spring Boot: REST APIs, databases, security and tests, the way companies build backends.',
    level: 'Intermediate to advanced',
    language: 'java',
    sections: [JAVA_SECTIONS[1], JAVA_SECTIONS[2]],
  },
  {
    id: 'learn-web',
    slug: 'web',
    path: '/web',
    title: 'Learn Web',
    short: 'Learn Web',
    tagline: 'Build pages anyone can open: HTML, CSS and JavaScript',
    description: 'No experience needed. Write HTML, style it with CSS and bring it to life with JavaScript. Press Run and the lesson flips over to show your page, right in the browser, on a computer or a phone.',
    level: 'Beginner',
    language: 'web',
    sections: WEB_SECTIONS.slice(0, 3),
  },
  {
    id: 'speak-web',
    slug: 'web-further',
    path: '/web-further',
    title: 'Speak Web',
    short: 'Speak Web',
    tagline: 'Modern JavaScript, React and servers: build real web apps',
    description: 'For when HTML, CSS and JavaScript feel comfortable. The tools developers use every day, deeper JavaScript and TypeScript, then React for interfaces and Node.js with Express and a database for the server side, ending with a full stack app online.',
    level: 'Intermediate to advanced',
    language: 'web',
    sections: WEB_SECTIONS.slice(3),
  },
];
export const getCourse = (slug) => COURSES.find((c) => c.slug === slug);
export const courseLanguage = (moduleId) => courseOfModule(moduleId)?.language || 'python';
export const courseOfModule = (moduleId) => COURSES.find((c) => c.sections.some((s) => s.modules.some((m) => m.id === moduleId)));

