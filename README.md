<p align="center">
  <img width="500" src="assets/img/logos/logo.png" alt="Mega interview guide logo">
</p>

<h1 align="center">
  The MEGA Interview Guide
</h1>
<p align="center">
  A humble guide to give developers the tools they need to nail technical interviews!
</p>
<p align="center">
  <strong>❤️ PRs Welcome ❤️</strong>
</p>

<!-- toc -->

- [How to Prepare](#how-to-prepare)
  * [Know the Interview Loop](#know-the-interview-loop)
  * [Create a Study Plan](#create-a-study-plan)
  * [Practice with Deliberate Feedback](#practice-with-deliberate-feedback)
  * [Build Your Interview Narrative](#build-your-interview-narrative)
  * [Day-before Checklist](#day-before-checklist)
  * [Frontend Coding Rounds](#frontend-coding-rounds)
- [Resources](#resources)
  * [Suggested reading](#suggested-reading)
  * [Videos](#videos)
  * [Misc.](#misc)
- [Computer Science](#computer-science)
  * [Data Structures](#data-structures)
  * [Algorithms](#algorithms)
  * [Problem-Solving Patterns](#problem-solving-patterns)
  * [Complexity](#complexity)
- [JavaScript + Web APIs](#javascript--web-apis)
  * [Prototypal Inheritance](#prototypal-inheritance)
  * [Scope](#scope)
  * [Closures](#closures)
  * [Event bubbling](#event-bubbling)
  * [Apply, call, and bind](#apply-call-and-bind)
  * [Hoisting](#hoisting)
  * [Currying and Partial Application](#currying-and-partial-application)
  * [Var, Let & Const](#var-let--const)
  * [Arrow Functions](#arrow-functions)
  * [Generator Functions](#generator-functions)
  * [Map vs Object](#map-vs-object)
  * [Virtual DOM](#virtual-dom)
  * [Shadow DOM](#shadow-dom)
  * [Async / Await](#async--await)
  * [The Event Loop and Promise Combinators](#the-event-loop-and-promise-combinators)
  * [HTTP and Fetch](#http-and-fetch)
  * [Web Workers](#web-workers)
  * [Service Workers](#service-workers)
  * [Miscellaneous](#miscellaneous)
- [Design Patterns](#design-patterns)
  * [Decorator](#decorator)
  * [Factory](#factory)
  * [Singleton](#singleton)
  * [Module](#module)
  * [Facade](#facade)
  * [Observer](#observer)
  * [Strategy Pattern](#strategy-pattern)
  * [Inversion of Control](#inversion-of-control)
  * [Composition vs Inheritance](#composition-vs-inheritance)
- [HTML / CSS](#html--css)
  * [Flexbox](#flexbox)
  * [Transforms](#transforms)
  * [Accessibility](#accessibility)
  * [Grid, Cascade, and Responsive Layout](#grid-cascade-and-responsive-layout)
  * [Browser Rendering and Performance](#browser-rendering-and-performance)
- [TypeScript and React](#typescript-and-react)
  * [TypeScript at Runtime Boundaries](#typescript-at-runtime-boundaries)
  * [State, Effects, and Forms](#state-effects-and-forms)
  * [Rendering and Hydration](#rendering-and-hydration)
- [Testing and Debugging](#testing-and-debugging)
  * [Choose Tests by Failure Mode](#choose-tests-by-failure-mode)
  * [Debug an Unfamiliar Codebase](#debug-an-unfamiliar-codebase)
- [System Design](#system-design)
  * [Frontend System Design Walkthrough](#frontend-system-design-walkthrough)
- [Behavioral Interviews](#behavioral-interviews)
- [Take-home Assignments](#take-home-assignments)
- [AI-Assisted Coding](#ai-assisted-coding)
  * [Interview and Take-home Rules](#interview-and-take-home-rules)
  * [Give the Agent a Verifiable Task](#give-the-agent-a-verifiable-task)
  * [Practice Exercise](#practice-exercise)
  * [If the Role Includes AI Features](#if-the-role-includes-ai-features)
- [Compensation + Offer Evaluation](#compensation--offer-evaluation)
- [Questions](#questions)
- [References](#references)

<!-- tocstop -->

# How to Prepare

Start with the rounds you expect. For frontend roles, practice building and debugging a small UI alongside algorithms. For senior roles, spend more time on design tradeoffs, cross-team decisions, and how you measured outcomes.

## Know the Interview Loop

Most software interview loops include some combination of:

- Recruiter screen (role alignment, compensation, timeline)
- Hiring manager screen (scope, ownership, communication)
- Coding rounds (data structures/algorithms, debugging, code quality)
- System design (for mid-level+ roles)
- Behavioral rounds (collaboration, conflict, impact)
- Final panel / bar raiser

Ask the recruiter what you’ll build or discuss, which tools you can use, how long each round lasts, and what interviewers evaluate. For frontend roles, practice at least one UI implementation under those conditions.

## Create a Study Plan

Use this four-week plan as a starting point.

- **Week 1** · Practice arrays, strings, and hash maps. Draft three behavioral stories.
- **Week 2** · Trees, graphs, and recursion. Build and keyboard-test a small interactive component.
- **Week 3** · Practice a coding pattern you keep missing. Do a frontend system design mock and debug one asynchronous UI bug.
- **Week 4** · Mix mock rounds, revisit weak areas, and prepare for the company’s interview format.

Timebox daily sessions:

1. 45–60 min new concepts
2. 45–60 min timed practice
3. 15 min retrospective (what you missed + why)

## Practice with Deliberate Feedback

When solving questions:

- State assumptions out loud.
- Start with brute force, then optimize.
- Discuss complexity tradeoffs.
- Test with edge cases before finalizing.
- Explain naming and readability choices.

After each session, log:

- Pattern (e.g. sliding window, DFS backtracking)
- Mistake type (logic, edge case, complexity, communication)
- Fix you will apply next time

## Build Your Interview Narrative

Prepare 6–8 stories using STAR (Situation, Task, Action, Result), covering:

- Hard technical problem
- Conflict/disagreement
- Failure and recovery
- Leadership without authority
- Mentoring or unblocking others
- Shipping under ambiguity

Keep each story to ~2 minutes, with measurable outcomes.

## Day-before Checklist

- Review your notes, do **not** cram new topics.
- Re-read your resume and project details.
- Prepare thoughtful interviewer questions.
- Verify your coding environment, camera, mic, and internet.
- Check the allowed tools, including AI-assisted autocomplete, before opening the interview editor.

## Frontend Coding Rounds

Practice building a searchable list, paginated table, or accessible modal in a small starter project. Budget time for running the result and showing how it handles edge cases.

1. Clarify expected interactions, browser support, accessibility, dependencies, and whether data is local or remote.
2. Ship one working path. Choose semantic elements and make state transitions visible.
3. Exercise keyboard navigation, slow responses, loading, empty results, failures, and repeated actions as relevant.
4. Explain what you would test or improve with more time. If you get stuck, show the smallest reproduction and state your next hypothesis.

# Resources

## Suggested reading

- [Cracking the Coding Interview](https://www.crackingthecodinginterview.com/)
- [Introduction to Algorithms (CLRS)](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/)
- [The Algorithm Design Manual](https://www.algorist.com/)
- [Grokking Algorithms](https://www.manning.com/books/grokking-algorithms-second-edition)
- [Tech Interview Handbook](https://www.techinterviewhandbook.org/)
- [Frontend Interview Handbook](https://frontendinterviewhandbook.com/)
- [Designing Data-Intensive Applications](https://dataintensive.net/)
- [You Don’t Know JS Yet](https://github.com/getify/You-Dont-Know-JS)

### Practice questions

- [LeetCode](https://leetcode.com/)
- [HackerRank](https://www.hackerrank.com/)
- [Codeforces](https://codeforces.com/)
- [Exercism](https://exercism.org/)
- [NeetCode problem roadmap](https://neetcode.io/roadmap)
- [Project Euler](https://projecteuler.net/)
- [PracHub](https://prachub.com)
- Mentaro interview questions: [JavaScript](https://github.com/mrZedov/mentaro-interview-questions/blob/main/javascript/README.md), [TypeScript](https://github.com/mrZedov/mentaro-interview-questions/blob/main/typescript/README.md) and [React](https://github.com/mrZedov/mentaro-interview-questions/blob/main/react/README.md)

## Videos

- [MIT 6.006 Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/)
- [CS50 (Harvard)](https://cs50.harvard.edu/x/)
- [Clean Code talk by Robert C. Martin](https://www.youtube.com/watch?v=7EmboKQH8lM)

## Misc.

- [Big-O Cheat Sheet](https://www.bigocheatsheet.com/)
- [VisuAlgo (algorithm visualizations)](https://visualgo.net/)
- [Flexbox Froggy](https://flexboxfroggy.com/)
- [Grid Garden](https://cssgridgarden.com/)

# Computer Science

## Data Structures

An abstract data type (ADT) describes the operations and behavior of a collection. A data structure is a concrete implementation. For example, a FIFO queue can use a ring buffer or a linked list. The implementation determines the time and space costs.

| Structure | Typical uses | Cost to remember |
| --- | --- | --- |
| Dynamic array | Indexed access, appending | O(1) access and amortized O(1) append. Middle insertion or removal takes O(n). |
| Linked list | Inserting or removing after a known node | O(1) with the necessary node references. Finding a node by index takes O(n). |
| Hash table | Lookup by key, frequency counts | Expected O(1) lookup with a good hash distribution and controlled load. Collisions can degrade it to O(n). |
| Balanced search tree | Ordered keys, range queries | O(log n) lookup, insertion, and deletion. |
| Binary heap | Repeatedly extracting the highest or lowest priority | O(1) peek and O(log n) insert or extract. |
| Deque | Adding and removing from both ends | O(1) operations at either end with a linked deque, or amortized O(1) with a resizable ring buffer. |

### Lists

A **linked list** is a linear collection of data elements, in which linear order is not given by their physical placement in memory. Each pointing to the next node by means of a [pointer](<https://en.wikipedia.org/wiki/Pointer_(computer_programming)>). It is a [data structure](https://en.wikipedia.org/wiki/Data_structure) consisting of a group of [nodes](<https://en.wikipedia.org/wiki/Node_(computer_science)>) which together represent a [sequence](https://en.wikipedia.org/wiki/Sequence). Under the simplest form, each node is composed of data and a [reference](<https://en.wikipedia.org/wiki/Reference_(computer_science)>) (in other words, a _link_) to the next node in the sequence. This structure allows for efficient insertion or removal of elements from any position in the sequence during iteration. More complex variants add additional links, allowing efficient insertion or removal from arbitrary element references.

Linked lists are among the simplest and most common data structures. They can be used to implement several other common [abstract data types](https://en.wikipedia.org/wiki/Abstract_data_type), including [lists](<https://en.wikipedia.org/wiki/List_(abstract_data_type)>) (the abstract data type), [stacks](<https://en.wikipedia.org/wiki/Stack_(abstract_data_type)>), [queues](<https://en.wikipedia.org/wiki/Queue_(abstract_data_type)>), [associative arrays](https://en.wikipedia.org/wiki/Associative_array), and [S-expressions](https://en.wikipedia.org/wiki/S-expression), though it is not uncommon to implement the other data structures directly without using a list as the basis of implementation.

### Stacks

A **stack** is an [abstract data type](https://en.wikipedia.org/wiki/Abstract_data_type) that serves as a [collection](<https://en.wikipedia.org/wiki/Collection_(computing)>) of elements, with two principal operations: _push_, which adds an element to the collection, and _pop_, which removes the most recently added element that was not yet removed. The order in which elements come off a stack gives rise to its alternative name, **LIFO**(for **last in, first out**). Additionally, a [_peek_](<https://en.wikipedia.org/wiki/Peek_(data_type_operation)>) operation may give access to the top without modifying the stack.

The name "stack" for this type of structure comes from the analogy to a set of physical items stacked on top of each other, which makes it easy to take an item off the top of the stack, while getting to an item deeper in the stack may require taking off multiple other items first.[[1\]](<https://en.wikipedia.org/wiki/Stack_(abstract_data_type)#cite_note-clrs-1>)

Considered as a [linear data structure](https://en.wikipedia.org/wiki/Linear_data_structure), or more abstractly a sequential collection, the push and pop operations occur only at one end of the structure, referred to as the _top_ of the stack. This makes it possible to implement a stack as a [singly linked list](https://en.wikipedia.org/wiki/Singly_linked_list) and a pointer to the top element.

A stack may be implemented to have a bounded capacity. If the stack is full and does not contain enough space to accept an entity to be pushed, the stack is then considered to be in an [overflow](https://en.wikipedia.org/wiki/Stack_overflow) state. The pop operation removes an item from the top of the stack.

```javascript
var stack = [];

stack.push(2); // stack is now [2]
stack.push(5); // stack is now [2, 5]

var i = stack.pop(); // stack is now [2]

alert(i); // displays 5
```

### Queues

A **queue** is a particular kind of [abstract data type](https://en.wikipedia.org/wiki/Abstract_data_type) or [collection](<https://en.wikipedia.org/wiki/Collection_(abstract_data_type)>) in which the entities in the collection are kept in order and the principal (or only) operations on the collection are the addition of entities to the rear terminal position, known as _enqueue,_ and removal of entities from the front terminal position, known as _dequeue_. This makes the queue a [First-In-First-Out (FIFO) data structure](<https://en.wikipedia.org/wiki/FIFO_(computing_and_electronics)>). In a FIFO data structure, the first element added to the queue will be the first one to be removed. This is equivalent to the requirement that once a new element is added, all elements that were added before have to be removed before the new element can be removed. Often a _peek_ or _front_ operation is also entered, returning the value of the front element without dequeuing it. A queue is an example of a [linear data structure](https://en.wikipedia.org/wiki/Linear_data_structure), or more abstractly a sequential collection.

Queues provide services in [computer science](https://en.wikipedia.org/wiki/Computer_science), [transport](https://en.wikipedia.org/wiki/Transport), and [operations research](https://en.wikipedia.org/wiki/Operations_research) where various entities such as data, objects, persons, or events are stored and held to be processed later. In these contexts, the queue performs the function of a [buffer](<https://en.wikipedia.org/wiki/Buffer_(computer_science)>).

Queues are common in computer programs, where they are implemented as data structures coupled with access routines, as an [abstract data structure](https://en.wikipedia.org/wiki/Abstract_data_structure) or in object-oriented languages as classes. Common implementations are [circular buffers](https://en.wikipedia.org/wiki/Circular_buffer) and [linked lists](https://en.wikipedia.org/wiki/Linked_list).

```javascript
var queue = [];

queue.push(2); // queue is now [2]
queue.push(5); // queue is now [2, 5]

var i = queue.shift(); // queue is now [5]

alert(i); // displays 2
```

This array example favors simplicity. Removing the front with `shift()` can take O(n). Use a ring buffer or a queue with a head index for efficient repeated dequeues. With a head index, clear consumed entries and compact periodically if the queue is long-lived.

### Priority Queue

A priority queue removes the item with the highest or lowest priority. Specify a tie-breaker if equal-priority items must come out in insertion order. An unsorted array gives amortized O(1) insertion and O(n) extraction. A binary heap gives O(log n) insertion and extraction, O(1) peek, and O(n) storage.

This max-priority queue stores numbers in a binary heap. Every parent is at least as large as either child. In a zero-indexed array, the children of index `i` are at `2 * i + 1` and `2 * i + 2`.

```javascript
class MaxPriorityQueue {
  constructor() {
    this.heap = [];
  }

  peek() {
    return this.heap[0];
  }

  enqueue(value) {
    const heap = this.heap;
    let index = heap.push(value) - 1;

    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      if (heap[parent] >= heap[index]) break;
      [heap[parent], heap[index]] = [heap[index], heap[parent]];
      index = parent;
    }
  }

  dequeue() {
    const heap = this.heap;
    if (heap.length === 0) return undefined;

    const max = heap[0];
    const last = heap.pop();
    if (heap.length === 0) return max;
    heap[0] = last;

    let index = 0;
    while (2 * index + 1 < heap.length) {
      const left = 2 * index + 1;
      const right = left + 1;
      const largerChild = right < heap.length && heap[right] > heap[left]
        ? right
        : left;

      if (heap[index] >= heap[largerChild]) break;
      [heap[index], heap[largerChild]] = [heap[largerChild], heap[index]];
      index = largerChild;
    }

    return max;
  }
}

const queue = new MaxPriorityQueue();
for (const value of [4, 8, 1, 7, 3]) queue.enqueue(value);
console.log(queue.peek()); // 8
console.log(queue.dequeue()); // 8
console.log(queue.peek()); // 7
```

### Hash Tables

A **hash table** maps keys to values. It hashes each key, maps the hash to a bucket index, and compares keys to resolve collisions. Separate chaining keeps colliding entries in a bucket. Open addressing probes other slots. Resizing keeps the load factor manageable and can make a single insertion expensive even when the amortized cost is low.

A good hash function for a table distributes keys well and computes quickly. Cryptographic hashing serves a different purpose and is usually unnecessary for an ordinary table. Identical hashes or bucket indices still require key comparison.

### Graphs

A **graph** is an [abstract data type](https://en.wikipedia.org/wiki/Abstract_data_type) that is meant to implement the [undirected graph](<https://en.wikipedia.org/wiki/Graph_(discrete_mathematics)>) and [directed graph](https://en.wikipedia.org/wiki/Directed_graph) concepts from [mathematics](https://en.wikipedia.org/wiki/Mathematics), specifically the field of [graph theory](https://en.wikipedia.org/wiki/Graph_theory).

A graph data structure consists of a finite (and possibly mutable) [set](<https://en.wikipedia.org/wiki/Set_(computer_science)>) of _vertices_ or _nodes_, together with a set of unordered pairs of these vertices for an undirected graph or a set of ordered pairs for a directed graph. These pairs are known as _edges_, _arcs_, or _lines_ for an undirected graph and as _arrows_, _directed edges_, _directed arcs_, or _directed lines_ for a directed graph. The vertices may be part of the graph structure, or may be external entities represented by integer indices or [references](<https://en.wikipedia.org/wiki/Reference_(computer_science)>).

A graph data structure may also associate to each edge some _edge value_, such as a symbolic label or a numeric attribute (cost, capacity, length, etc.).

![https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Directed.svg/250px-Directed.svg.png](https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Directed.svg/250px-Directed.svg.png)

### Trees

A **tree** is a widely used [abstract data type](https://en.wikipedia.org/wiki/Abstract_data_type) (ADT)—or [data structure](https://en.wikipedia.org/wiki/Data_structure) implementing this ADT—that simulates a hierarchical [tree structure](https://en.wikipedia.org/wiki/Tree_structure), with a root value and [subtrees](https://en.wikipedia.org/wiki/Subtrees) of children with a parent node, represented as a set of linked [nodes](<https://en.wikipedia.org/wiki/Vertex_(graph_theory)>).

A tree data structure can be defined [recursively](https://en.wikipedia.org/wiki/Recursion) (locally) as a collection of [nodes](<https://en.wikipedia.org/wiki/Node_(computer_science)>) (starting at a root node), where each node is a data structure consisting of a value, together with a list of references to nodes (the "children"), with the constraints that no reference is duplicated, and none points to the root.

Alternatively, a tree can be defined abstractly as a whole (globally) as an [ordered tree](https://en.wikipedia.org/wiki/Ordered_tree), with a value assigned to each node. Both these perspectives are useful: while a tree can be analyzed mathematically as a whole, when actually represented as a data structure it is usually represented and worked with separately by node (rather than as a list of nodes and an [adjacency list](https://en.wikipedia.org/wiki/Adjacency_list) of edges between nodes, as one may represent a [digraph](<https://en.wikipedia.org/wiki/Tree_(data_structure)#Digraphs>), for instance). For example, looking at a tree as a whole, one can talk about "the parent node" of a given node, but in general as a data structure a given node only contains the list of its children, but does not contain a reference to its parent (if any)

**Terminoligy**

- **Root:** The top node in a tree.
- **Child:** A node directly connected to another node when moving away from the Root.
- **Parent:** The converse notion of a child.
- **Siblings:** A group of nodes with the same parent.
- **Descendant:** A node reachable by repeated proceeding from parent to child.
- **Ancestor:** A node reachable by repeated proceeding from child to parent.
- **Leaf:** A node with no children.

### Binary Trees

A **binary tree** is a [tree](https://en.wikipedia.org/wiki/Tree_structure) [data structure](https://en.wikipedia.org/wiki/Data_structure) in which **each node has at most two [children](https://en.wikipedia.org/wiki/Child_node)**, which are referred to as the _left child_ and the _right child_. A [recursive definition](https://en.wikipedia.org/wiki/Recursive_definition) using just [set theory](https://en.wikipedia.org/wiki/Set_theory) notions is that a (non-empty) binary tree is a [triple](https://en.wikipedia.org/wiki/Tuple) (_L_, _S_, _R_), where _L_ and _R_ are binary trees or the [empty set](https://en.wikipedia.org/wiki/Empty_set) and _S_ is a [singleton set](https://en.wikipedia.org/wiki/Singleton_set). Some authors allow the binary tree to be the empty set as well.

From a [graph theory](https://en.wikipedia.org/wiki/Graph_theory) perspective, binary (and K-ary) trees as defined here are actually [arborescences](<https://en.wikipedia.org/wiki/Arborescence_(graph_theory)>). A binary tree may thus be also called a **bifurcating arborescence**—a term which appears in some very old programming books, before the modern computer science terminology prevailed. It is also possible to interpret a binary tree as an [undirected](https://en.wikipedia.org/wiki/Undirected_graph), rather than a [directed graph](https://en.wikipedia.org/wiki/Directed_graph), in which case a binary tree is an [ordered](https://en.wikipedia.org/wiki/Ordered_tree), [rooted tree](https://en.wikipedia.org/wiki/Rooted_tree). Some authors use **rooted binary tree** instead of _binary tree_ to emphasize the fact that the tree is rooted, but as defined above, a binary tree is always rooted. A binary tree is a special case of an ordered [K-ary tree](https://en.wikipedia.org/wiki/K-ary_tree), where _k_ is 2.

In computing, binary trees are seldom used solely for their structure. Much more typical is to define a labeling function on the nodes, which associates some value to each node. Binary trees labelled this way are used to implement [binary search trees](https://en.wikipedia.org/wiki/Binary_search_tree) and [binary heaps](https://en.wikipedia.org/wiki/Binary_heap), and are used for efficient [searching](https://en.wikipedia.org/wiki/Search_algorithm) and [sorting](https://en.wikipedia.org/wiki/Sorting_algorithm). The designation of non-root nodes as left or right child even when there is only one child present matters in some of these applications, in particular it is significant in binary search trees. In mathematics, what is termed _binary tree_ can vary significantly from author to author. Some use the definition commonly used in computer science, but others define it as every non-leaf having exactly two children and don't necessarily order (as left/right) the children either.

![https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Binary_tree.svg/384px-Binary_tree.svg.png](https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Binary_tree.svg/384px-Binary_tree.svg.png)

### Binary Search Trees

**Binary Search Trees (BST)**, are a particular type of data structure. They allow fast lookup, addition and removal of items, and can be used to implement either dynamic sets of items, or lookup tables that allow finding an item by its key (e.g., finding the phone number of a person by name).

In a BST with distinct keys, every key in the left subtree is smaller than the node's key, and every key in the right subtree is larger. In-order traversal therefore yields keys in sorted order. Lookup, insertion, and deletion take O(h) time for tree height h. A balanced BST has O(log n) height, while sorted insertions into a plain BST can produce a chain with O(n) height. Agree on a policy for duplicate keys before implementing a BST.

![https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Binary_search_tree.svg/400px-Binary_search_tree.svg.png](https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Binary_search_tree.svg/400px-Binary_search_tree.svg.png)

**Searching**

Searching a binary search tree for a specific key can be programmed recursively or iteratively.

Begin by examining the root node. If the tree is null, the key we are searching for does not exist in the tree. Otherwise, if the key equals that of the root, the search is successful and we return the node. If the key is less than that of the root, we search the left subtree. Similarly, if the key is greater than that of the root, we search the right subtree. This process is repeated until the key is found or the remaining subtree is null. If the searched key is not found after a null subtree is reached, then the key is not present in the tree. This is easily expressed as a recursive algorithm (implemented in Python):

```python
def search_recursively(key, node):
    if node is None or node.key == key:
        return node
    if key < node.key:
        return search_recursively(key, node.left)
    # key > node.key
    return search_recursively(key, node.right)
```

The same algorithm can be implemented iteratively:

```python
def search_iteratively(key, node):
    current_node = node
    while current_node is not None:
        if key == current_node.key:
            return current_node
        elif key < current_node.key:
            current_node = current_node.left
        else: # key > current_node.key:
            current_node = current_node.right
    return None
```

### Heaps

A binary heap is a complete binary tree with a local ordering rule. In a **max-heap**, every parent is greater than or equal to each of its children, so the largest value is at the root.

![maxheap](assets/img/maxheap.png)

In a **min-heap**, every parent is less than or equal to each of its children, so the smallest value is at the root.

![minheap](assets/img/minheap.png)

A binary heap keeps only the parent-child ordering. Siblings and nodes on the same level can appear in any order consistent with that rule. A nonempty heap with n nodes has height ⌊log₂ n⌋, measured in edges. Repeated insertion builds a heap in O(n log n) time in the worst case. Bottom-up heap construction takes O(n).

## Algorithms

### Sorting

| Algorithm | Best case | Average case | Worst case | Auxiliary space | Stable in the usual implementation |
| --- | --- | --- | --- | --- | --- |
| Bubble sort with early exit | Θ(n) | Θ(n²) | Θ(n²) | O(1) | Yes |
| Insertion sort | Θ(n) | Θ(n²) | Θ(n²) | O(1) | Yes |
| Merge sort on arrays | Θ(n log n) | Θ(n log n) | Θ(n log n) | O(n) | Yes |
| In-place partition quicksort | Θ(n log n) | Θ(n log n) | Θ(n²) | O(log n) expected stack, O(n) worst case for direct recursion | Typically no |
| Selection sort | Θ(n²) | Θ(n²) | Θ(n²) | O(1) | Typically no |

- **Bubble sort** swaps adjacent out-of-order values and repeats until a pass makes no swaps.
- **Insertion sort** inserts each value into the sorted prefix. With few inversions, it does little shifting.
- **Merge sort** sorts two halves recursively and then merges them. For stability, take an equal item from the left half first.
- **Quicksort** partitions around a pivot and recurses on the resulting ranges. Randomized pivot selection gives expected O(n log n) time for distinct keys. A three-way partition handles many equal keys efficiently.
- **Selection sort** repeatedly scans the unsorted suffix for the smallest value and swaps it into the next position. It makes O(n) swaps even though it makes Θ(n²) comparisons.

JavaScript's array `sort()` mutates the original array and uses string ordering by default. Use `numbers.sort((a, b) => a - b)` for numeric order or `numbers.toSorted((a, b) => a - b)` to produce a sorted copy in runtimes that support it. JavaScript requires stable sorting and leaves the algorithm to the implementation.

### Searches

**Binary search**: Finds the position of a target value within a **sorted array**. Binary search compares the target value to the middle element of the array; if they are unequal, the half in which the target cannot lie is eliminated and the search continues on the remaining half until it is successful. If the search ends with the remaining half being empty, the target is not in the array.

### Traversals

A traversal starting from one vertex covers the vertices reachable from that start. To cover a disconnected graph, restart from each unseen vertex. With adjacency lists, a full traversal takes O(V + E) time and O(V) auxiliary space. An undirected edge typically appears in both endpoints’ lists.

### Breadth First Search (BFS)

BFS uses a FIFO queue to explore vertices in increasing distance from the start. It finds shortest paths by edge count in an unweighted graph. Mark vertices when enqueuing them so multiple parents cannot enqueue the same vertex. To reconstruct a path, store the predecessor on first discovery.

![Graph traversal by breadth-first layers](https://he-s3.s3.amazonaws.com/media/uploads/fdec3c2.jpg)

```text
BFS(graph, start)
    queue = [start]
    seen = {start}
    while queue is not empty
        vertex = queue.dequeue()
        visit(vertex)
        for neighbor of graph[vertex]
            if neighbor is not in seen
                add neighbor to seen
                queue.enqueue(neighbor)
```

### Depth First Search (DFS)

DFS follows a path as far as it can, then backtracks to explore other paths. Use it to traverse reachable vertices or build algorithms that need discovery and finish order. For example, detect a directed cycle by distinguishing vertices on the active path from vertices whose search is complete.

![Graph traversal by depth-first paths](https://he-s3.s3.amazonaws.com/media/uploads/9fa1119.jpg)

```text
DFS(graph, vertex, seen)
    add vertex to seen
    visit(vertex)
    for neighbor of graph[vertex]
        if neighbor is not in seen
            DFS(graph, neighbor, seen)
```

For deep graphs, an explicit stack avoids exceeding the call stack. If finish order matters, store a frame with each vertex and its next neighbor so the iterative version can resume where the recursive version would return.

## Problem-Solving Patterns

| Pattern | When to reach for it | Practice prompt |
| --- | --- | --- |
| Frequency map or set | You need counts or fast membership checks | Find two distinct indices whose values sum to the target. |
| Two pointers | A sorted array or a pair of positions constrains which pointer can move | Find a target sum in a sorted array in O(n) time with O(1) auxiliary space. |
| Sliding window | A contiguous segment can grow or shrink while maintaining a useful invariant | Find the longest substring without repeated characters. Explain when the left edge moves. |
| Prefix sums | Repeated range queries or subarray sums | Count subarrays with sum k, including negative values, by counting earlier prefix sums equal to the current sum minus k. |
| Binary search on a predicate | A condition changes from false to true across an ordered search space | Find the first feasible capacity. State how the boundaries guarantee progress. |
| Sort and scan | Relative order makes overlaps or groups easier to detect | Merge overlapping intervals. Agree on whether touching intervals merge. |
| Backtracking | You need to enumerate valid choices and undo each choice on return | Generate unique permutations of a string with repeated letters. |
| Dynamic programming | Subproblems overlap and a smaller state captures the information the future needs | Solve house robber. Define the state, recurrence, base cases, and evaluation order. |
| Topological sort | Tasks have directed prerequisites | Return a valid course order, or report a cycle when the output omits vertices. |

Explain the invariant before coding. For a variable-size sliding window, check whether shrinking restores the invariant. A window based only on a running sum can fail with negative values.

## Complexity

https://en.wikipedia.org/wiki/Big_O_notation

![bigo](assets/img/bigo.png)

**Big O** gives an asymptotic upper bound on how runtime or space grows with input size. **Θ** gives a tight bound. Name the inputs and specify the case you are analyzing. Worst case, expected case, and amortized cost answer different questions. For example, appending to a dynamic array is amortized O(1) across many appends even though a resize can make one append O(n).

Count auxiliary space separately from input and output storage, and include the recursion stack. Add costs for sequential work and multiply for nested work only when the iteration counts justify it. Two independent input sizes may give O(n + m) or O(n × m).

![sorting-complexity](assets/img/sorting-complexity.png)

### Examples

**This function runs in O(1) time (or "constant time") relative to its input**. The input array could be 1 item or 1,000 items, but this function would still just require one "step."

```javascript
function printFirstItem(arrayOfItems) {
  console.log(arrayOfItems[0]);
}
```

**This function runs in O(n) time (or "linear time"), where n is the number of items in the array**. If the array has 10 items, we have to print 10 times. If it has 1,000 items, we have to print 1,000 times.

```javascript
function printAllItems(arrayOfItems) {
  arrayOfItems.forEach(function (item) {
    console.log(item);
  });
}
```

Here we're nesting two loops. If our array has n items, our outer loop runs n times and our inner loop runs _n times for each iteration of the outer loop_, giving us n^2 total prints. Thus **this function runs in O(n^2) time (or "quadratic time")**. If the array has 10 items, we have to print 100 times. If it has 1,000 items, we have to print 1,000,000 times.

```javascript
function printAllPossibleOrderedPairs(arrayOfItems) {
  arrayOfItems.forEach(function (firstItem) {
    arrayOfItems.forEach(function (secondItem) {
      console.log(firstItem, secondItem);
    });
  });
}
```

### Drop the constants

When you're calculating the big O complexity of something, you just throw out the constants. So the below is O(2n), which we just call O(n).

```javascript
function printAllItemsTwice(theArray) {
  theArray.forEach(function (item) {
    // O(n)
    console.log(item);
  });

  // once more, with feeling
  theArray.forEach(function (item) {
    // O(n)
    console.log(item);
  });

  // Two sequential linear passes take O(n) total.
}
```

### Logarithms

Binary search halves the remaining search interval on each step. For n sorted elements with constant-time indexed access and comparisons, it takes O(log n) time in the worst case. Doubling n adds at most one iteration to the worst-case bound. An iterative implementation uses O(1) auxiliary space.

# JavaScript + Web APIs

https://www.sitepoint.com/5-typical-javascript-interview-exercises/

## Prototypal Inheritance

[Prototypal inheritance](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Inheritance_and_the_prototype_chain)

An object's internal `[[Prototype]]` link points to another object or to `null`. Property lookup checks the object's own properties and then follows the prototype chain. An own property can shadow an inherited property. `Object.getPrototypeOf(obj)` reads the link.

For a constructor `Widget`, `new Widget()` normally creates an object whose prototype is `Widget.prototype`. The constructor's `prototype` property and the instance's internal prototype link serve different roles. Class syntax uses the same delegation model. For `class Child extends Parent`, instance methods are inherited through `Child.prototype`, and static members through the link from `Child` to `Parent`. The language also gives class constructors special rules, such as requiring `new`.

## Scope

[Scoping](https://spin.atomicobject.com/2014/10/20/javascript-scope-closures/)

JavaScript is lexically scoped. Name lookup follows the nesting of declarations in source code. `var` is function scoped inside a function. `let`, `const`, and `class` declarations are block scoped. Modules also have their own top-level scope.

```javascript
var outerFunction = function () {
  if (true) {
    var x = 5;
    //console.log(y); //line 1, ReferenceError: y not defined
  }

  var nestedFunction = function () {
    if (true) {
      var y = 7;
      console.log(x); //line 2, x will still be known prints 5
    }

    if (true) {
      console.log(y); //line 3, prints 7
    }
  };

  return nestedFunction;
};

var myFunction = outerFunction();
myFunction();
```

In this example, the variable `x` is available everywhere inside of `outerFunction()`. Also, the variable `y` is available everywhere within the `nestedFunction()`, but neither are available outside of the function where they were defined. The reason for this can be explained by lexical scoping. The scope of variables is defined by their position in source code. In order to resolve variables, JavaScript starts at the innermost scope and searches outwards until it finds the variable it was looking for. Lexical scoping is nice, because we can easily figure out what the value of a variable will be by looking at the code; whereas in dynamic scoping, the meaning of a variable can change at runtime, making it more difficult.

## Closures

[Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures)

A closure is a function together with access to its surrounding lexical environment. It can retain access to outer bindings after the outer function returns. It observes changes to those bindings. For example, callbacks created in a `for (let i = …)` loop get per-iteration bindings, while callbacks closing over `var i` share one binding.

```javascript
function init() {
  var name = "Mozilla"; // name is a local variable created by init

  function displayName() {
    // displayName() is the inner function, a closure
    alert(name); // use variable declared in the parent function
  }

  displayName();
}

init();
```

## Event bubbling

DOM event dispatch proceeds through capture, target, and, for bubbling events, bubble. Capture listeners run from ancestors toward the target. At the target, capture listeners run before non-capture listeners. During bubbling, non-capture listeners run back up the ancestor path. Events such as `focus` and `blur` can be captured, and their counterparts `focusin` and `focusout` bubble.

`event.target` identifies the apparent origin of the event. `event.currentTarget` is the element handling it. With delegation, attach one listener to a container, find the relevant child with `closest()`, and check that it belongs to that container. Shadow DOM can retarget events at a component boundary.

![Event propagation phases](assets/img/eventprop.png)

### `preventDefault` vs. `stopPropagation`

- `preventDefault()` cancels the default action of a cancelable event when called from a non-passive listener.
- `stopPropagation()` prevents the event from continuing along its propagation path. Other listeners in the current dispatch step can still run.
- `stopImmediatePropagation()` also prevents remaining listeners for the event on the current target.

## Apply, call, and bind

`call` invokes a function with a receiver and individual arguments. `apply` invokes it with a receiver and an array or array-like object of arguments. `bind` creates a function with a preset receiver and optional leading arguments.

```javascript
function greet(greeting, punctuation) {
  return greeting + ", " + this.name + punctuation;
}

const person = { name: "Riley" };
greet.call(person, "Hi", "!"); // "Hi, Riley!"
greet.apply(person, ["Hi", "!"]); // "Hi, Riley!"

const sayHi = greet.bind(person, "Hi");
sayHi("!"); // "Hi, Riley!"
```

Arrow functions keep the enclosing `this`. Save the result of `bind` if you need to unregister a listener later, since each call produces a different function.

## Hoisting

Hoisting describes how bindings are set up before code in a scope runs. JavaScript does this during scope initialization.

- A function declaration at function or module scope is initialized with its function, so you can call it before its declaration.
- A `var` binding is initialized to `undefined`. Its initializer runs where it appears.
- `let`, `const`, and `class` bindings exist before their declarations run, but accessing them in the temporal dead zone throws a `ReferenceError`.
- A function expression follows the rules of the binding that holds it.

## Currying and Partial Application

Currying turns a function of multiple arguments into a series of one-argument functions. Partial application fixes some arguments and returns a function that accepts the rest in a later call.

```javascript
const volume = (length, width, height) => length * width * height;
const curriedVolume = length => width => height => volume(length, width, height);
const volumeAtLengthTwo = (width, height) => volume(2, width, height);

curriedVolume(2)(3)(4); // 24
volumeAtLengthTwo(3, 4); // 24
```

## Var, Let & Const

- `var` uses the enclosing function scope, or the enclosing script or module scope at the top level.
- `let` uses block scope and permits reassignment. A declaration without an initializer receives `undefined` when evaluated.
- `const` uses block scope and requires an initializer in an ordinary declaration. The binding is fixed. If it holds an object, the object can still be mutated.

Both `let` and `const` have a temporal dead zone from the start of their scope until initialization.

## Arrow Functions

An **arrow function expression** has a shorter syntax than a [function expression](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/function) and does not have its own `this`, [arguments](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments), [super](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/super), or [new.target](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new.target). These function expressions are best suited for non-method functions, and they cannot be used as constructors.

There is one subtle difference in behavior between ordinary `function`functions and arrow functions. **Arrow functions do not have their own this value.** The value of `this` inside an arrow function is always inherited from the enclosing scope. In contrast `function` functions receive a `this` value automatically, whether they want one or not.

## Generator Functions

Generators are functions which can be exited and later re-entered. Their context (variable bindings) will be saved across re-entrances.



Calling a generator function does not execute its body immediately; an [iterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols#iterator) object for the function is returned instead. When the iterator's `next()` method is called, the generator function's body is executed until the first [`yield`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/yield) expression, which specifies the value to be returned from the iterator or, with [`yield*`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/yield*), delegates to another generator function. The `next()` method returns an object with a `value` property containing the yielded value and a `done` property which indicates whether the generator has yielded its last value as a boolean. Calling the `next()` method with an argument will resume the generator function execution, replacing the `yield` expression where execution was paused with the argument from `next()`.

A `return` statement in a generator, when executed, will make the generator finished (i.e the `done` property of the object returned by it will be set to `true`). If a value is returned, it will be set as the `value` property of the object returned by the generator. Much like a `return` statement, an error thrown inside the generator will make the generator finished -- unless caught within the generator's body. When a generator is finished, subsequent `next` calls will not execute any  of that generator's code, they will just return an object of this form: `{value: undefined, done: true}`.

**Example:** Return statement in a generator

```javascript
function* yieldAndReturn() {
  yield "Y";
  return "R";
  yield "unreachable";
}

var gen = yieldAndReturn();
console.log(gen.next()); // { value: "Y", done: false }
console.log(gen.next()); // { value: "R", done: true }
console.log(gen.next()); // { value: undefined, done: true }
```

## Map vs Object

Use `Map` for a dynamic collection keyed by arbitrary values, with insertion-order iteration and a `size` property. Object keys in a `Map` compare by identity. The specification requires average access time to be sublinear in the number of entries.

Use an object for records with named fields or data that needs straightforward JSON serialization. Object property keys are strings or symbols. Plain objects inherit properties, so use `Object.hasOwn()` for own-property checks or a null-prototype object for a string-keyed dictionary. Object enumeration puts array-index keys before other string keys, even if they were added later.

## Virtual DOM

A virtual DOM is an in-memory representation of what a UI should look like. In React, rendering calls components to calculate their output. Reconciliation matches the next output to the previous one, and React applies DOM changes during the commit phase. A component can render again without causing any DOM mutation.

Component type, position, and keys affect whether state is preserved. Use stable IDs as keys for lists that can be reordered. Virtual DOM diffing also costs work, so measure performance in the browser before choosing an optimization. [React’s render and commit guide](https://react.dev/learn/render-and-commit)

## Shadow DOM

Shadow DOM attaches an encapsulated subtree to a host element. Page selectors generally stop at the shadow boundary. Inherited styles and custom properties can still cross it, and components can expose styling hooks such as `::part()`. Shadow DOM is a component boundary and offers no security isolation.

```html
<div id="greeting"></div>
<script>
  const host = document.querySelector("#greeting");
  const root = host.attachShadow({ mode: "open" });
  root.textContent = "こんにちは、影の世界!";
</script>
```

## Async / Await

An `async` function always returns a promise. `await` is available in async functions, async generators, and at the top level of ES modules. It suspends the surrounding execution until the awaited value settles and resumes asynchronously. A fulfilled promise yields its value, and a rejected promise throws its rejection reason. Plain values and thenables can also be awaited.

**Example:**

If a `Promise` is passed to an `await` expression, it waits for the `Promise` to be fulfilled and returns the fulfilled value.

```javascript
function resolveAfter2Seconds(x) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(x);
    }, 2000);
  });
}

async function f1() {
  var x = await resolveAfter2Seconds(10);
  console.log(x); // 10
}
f1();
```

Even when you await a plain value, the continuation runs asynchronously.

```javascript
async function f2() {
  var y = await 20;
  console.log(y); // 20
}
f2();
```

If the `Promise` is rejected, the rejected value is thrown.

```javascript
async function f3() {
  try {
    var z = await Promise.reject(30);
  } catch (e) {
    console.log(e); // 30
  }
}
f3();
```

## The Event Loop and Promise Combinators

In a browser, JavaScript runs the current task to completion. At a microtask checkpoint, it drains queued microtasks, including promise reactions and `queueMicrotask()` callbacks. Rendering can occur at a rendering opportunity after microtasks. Timers schedule later tasks. A zero-delay timer does not run immediately, and a chain of microtasks can delay rendering. [MDN JavaScript execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)

```javascript
console.log("start");
setTimeout(() => console.log("timer"), 0);
Promise.resolve().then(() => console.log("promise"));
queueMicrotask(() => console.log("microtask"));
console.log("end");

// start, end, promise, microtask, timer
```

| Combinator | Behavior |
| --- | --- |
| `Promise.all` | Fulfills with values in input order after all inputs fulfill, or rejects as soon as one rejects. |
| `Promise.allSettled` | Fulfills with a status record for every input, in input order, after all settle. |
| `Promise.any` | Fulfills with the first fulfillment, or rejects with an `AggregateError` if all reject. |
| `Promise.race` | Settles with the first settled input. With an empty iterable, it stays pending. |

The combinators observe their inputs and do not cancel underlying work. Use `AbortController` when the operation supports cancellation. For independent requests, starting both before awaiting can reduce total latency. For dependent requests, await the prerequisite first.

## HTTP and Fetch

- An origin is the combination of scheme, host, and port. The same-origin policy restricts cross-origin reads. CORS lets a server permit browser JavaScript from specific origins to read its responses. A preflight is required for some cross-origin requests. The server still authorizes each operation.
- `fetch()` normally fulfills even for HTTP error statuses. Check `response.ok` or `response.status`, and handle parsing failures separately. Decide what to do if the user navigates away or a newer request supersedes an older one. [MDN Fetch guide](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- `Cache-Control: max-age` gives a freshness lifetime. `no-cache` requires revalidation before reuse. `no-store` directs caches to avoid storing the response. An `ETag` lets a cache revalidate with `If-None-Match` and reuse the stored body after a `304 Not Modified` response. [MDN HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)
- Keep session identifiers in cookies with appropriate `HttpOnly`, `Secure`, and `SameSite` attributes when using cookie-based sessions. Enforce authorization on the server and add CSRF protections for state-changing requests as appropriate. Render untrusted content as text or use a vetted sanitizer if accepting HTML.

**Practice prompt** · A fast response for the latest search arrives before a slow response for the previous one. Explain how aborting superseded requests and checking request identity protect the UI from stale results.

## Web Workers

Web Workers is a simple means for web content to run scripts in background threads. The worker thread can perform tasks without interfering with the user interface. Once created, a worker can send messages to the JavaScript code that created it by posting messages to an event handler specified by that code (and vice versa).

A worker is an object created using a constructor (e.g. [`Worker()`](https://developer.mozilla.org/en-US/docs/Web/API/Worker/Worker)) that runs a named JavaScript file — this file contains the code that will run in the worker thread; workers run in another global context that is different from the current [`window`](https://developer.mozilla.org/en-US/docs/Web/API/Window).

**Data is sent between workers and the main thread via a system of messages** — both sides send their messages using the `postMessage()` method, and respond to messages via the `onmessage` event handler (the message is contained within the `Message` event's data attribute.) Messages use structured cloning by default. Transferable objects can transfer ownership, and shared memory is possible with `SharedArrayBuffer` where the browser permits it.

Workers may, in turn, spawn new workers, as long as those workers are hosted within the same origin as the parent page.

**Dedicated workers**

Dedicated workers can be created like this:

```javascript
var myWorker = new Worker("worker.js");
```

Once created, you can send messages to and from the worker via `postMessage()` and listen on the `on message` event handler.

When you want to send a message to the worker, you post messages to it like this (in the context of main.js):

```javascript
first.onchange = function () {
  myWorker.postMessage([first.value, second.value]);
  console.log("Message posted to worker");
};

second.onchange = function () {
  myWorker.postMessage([first.value, second.value]);
  console.log("Message posted to worker");
};
```

So here we have two `<input/>` elements represented by the variables `first` and `second`; when the value of either is changed, `myWorker.postMessage([first.value,second.value])` is used to send the value inside to the worker, as an array. You can send pretty much anything you like in the message.

In the worker, we can respond when the message is received by writing an event handler block like this (in the context of worker.js):

```javascript
onmessage = function (e) {
  console.log("Message received from main script");

  var workerResult = "Result: " + e.data[0] * e.data[1];

  console.log("Posting message back to main script");
  postMessage(workerResult);
};
```

The `onmessage` handler allows us to run some code whenever a message is received, with the message itself being available in the `message` event's `data` attribute. Here we simply multiply together the two numbers then use `postMessage()` again, to post the result back to the main thread.

Back in the main thread, we use `onmessage` again, to respond to the message sent back from the worker:

```javascript
myWorker.onmessage = function (e) {
  result.textContent = e.data;
  console.log("Message received from worker");
};
```

Here we grab the message event data and set it as the `textContent` of the result paragraph, so the user can see the result of the calculation.

Notice that `onmessage` and `postMessage()` need to be hung off the `Worker`object when used in the main script thread, but not when used in the worker. This is because, inside the worker, the worker is effectively the global scope.

If you need to immediately terminate a running worker from the main thread, you can do so by calling the worker's [`terminate`](https://developer.mozilla.org/en-US/docs/Web/API/Worker) method:

```javascript
myWorker.terminate();
```

The worker thread is killed immediately without an opportunity to complete its operations or clean up after itself.

In the worker thread, workers may close themselves by calling their own [`close`](https://developer.mozilla.org/en-US/docs/Web/API/WorkerGlobalScope) method:

```javascript
close();
```

**Example:**

**example.html**: (the main page):

```javascript
var myWorker = new Worker("my_task.js");

myWorker.onmessage = function (oEvent) {
  console.log("Worker said : " + oEvent.data);
};

myWorker.postMessage("ali");
```

**my_task.js** (the worker):

```javascript
postMessage("I'm working before postMessage('ali').");

onmessage = function (oEvent) {
  postMessage("Hi " + oEvent.data);
};
```

For more information, see: [MDN - Using Web Workers](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers)

## Service Workers

A service worker can intercept requests from controlled pages and respond from the network, a cache, or its own code. It runs without DOM access and can be stopped between events. Store durable state in IndexedDB or Cache Storage and tie async work to the appropriate event lifetime.

Registration requires a secure context, including HTTPS and typically localhost for development. Learn the install → waiting → activate lifecycle, when a page becomes controlled, and how asset versioning avoids mixing incompatible HTML and bundles. [MDN Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)

### Throttle vs. Debounce

- **Throttle** runs at most once per interval. The version below runs on the leading edge and drops calls during the interval.
- **Debounce** waits for a quiet period before running. The version below uses the last call’s arguments.

Throttle implementation:

```javascript
function throttled(delay, fn) {
  let lastCall = -Infinity;

  return function (...args) {
    const now = performance.now();

    if (now - lastCall < delay) return;

    lastCall = now;

    return fn.apply(this, args);
  };
}
```

Debounce implementation:

```javascript
function debounce(fn, interval) {
  let timeoutToken;

  return function (...args) {
    clearTimeout(timeoutToken);

    timeoutToken = setTimeout(() => {
      timeoutToken = null;

      fn.apply(this, args);
    }, interval);
  };
}
```

## Miscellaneous

### Difference between defer and async

For external classic scripts, a plain `<script src="…">` blocks parsing during fetch and execution. Both `async` and `defer` allow parsing to continue during fetching. `async` executes when ready, can interrupt parsing, and has no document-order guarantee. `defer` executes after parsing, in document order, before `DOMContentLoaded`. Module scripts defer by default and can opt into async execution. [MDN script element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script)

### Argument Passing and Object Identity

JavaScript passes arguments by value. For an object, the copied value refers to the same object. Mutating it is visible to the caller. Reassigning the parameter changes only the local binding.

```javascript
function update(item) {
  item.count += 1;
  item = { count: 99 };
}

const item = { count: 0 };
update(item);
console.log(item.count); // 1
```

### Array Methods

**Stack methods**

[`Array.prototype.pop()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/pop) Removes the last element from an array and returns that element.

[`Array.prototype.push()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push) Adds one or more elements to the end of an array and returns the new length of the array.

**Queue Methods**

[`Array.prototype.unshift()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/unshift) Adds one or more elements to the front of an array and returns the new length of the array.

[`Array.prototype.pop()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/pop) Removes the last element from an array and returns that element.

**Misc**

[`Array.prototype.reverse()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reverse) Reverses the order of the elements of an array in place — the first becomes the last, and the last becomes the first.

[`Array.prototype.splice()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice) Adds and/or removes elements from an array.

[`Array.prototype.slice()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice) Extracts a section of an array and returns a new array.

### Memoization

Memoization caches results by input to avoid repeated work. It trades memory for time. A pure function is a straightforward candidate. If the result depends on changing state, include that state in the key or define when entries expire or invalidate. Consider object identity, eviction, and how to handle failed promises when caching asynchronous work.

# Design Patterns

## Decorator

[Decorator](https://addyosmani.com/resources/essentialjsdesignpatterns/book/#decoratorpatternjavascript)

https://www.scaler.com/topics/design-patterns/decorator-design-pattern/

Decorators are a structural design pattern that aim to promote code re-use. Similar to Mixins, they can be considered another viable alternative to object sub-classing.

Classically, Decorators offered the ability to add behaviour to existing classes in a system dynamically. The idea was that the _decoration_ itself wasn't essential to the base functionality of the class, otherwise it would be baked into the _superclass_ itself.

They can be used to modify existing systems where we wish to add additional features to objects without the need to heavily modify the underlying code using them. A common reason why developers use them is their applications may contain features requiring a large quantity of distinct types of object. Imagine having to define hundreds of different object constructors for say, a JavaScript game.

The Decorator pattern isn't heavily tied to how objects are created but instead focuses on the problem of extending their functionality. Rather than just relying on prototypal inheritance, we work with a single base object and progressively add decorator objects which provide the additional capabilities. The idea is that rather than sub-classing, we add (decorate) properties or methods to a base object so it's a little more streamlined.

```javascript
// The constructor to decorate
function MacBook() {
  this.cost = function () {
    return 997;
  };
  this.screenSize = function () {
    return 11.6;
  };
}

// Decorator 1
function memory(macbook) {
  var v = macbook.cost();
  macbook.cost = function () {
    return v + 75;
  };
}

// Decorator 2
function engraving(macbook) {
  var v = macbook.cost();
  macbook.cost = function () {
    return v + 200;
  };
}

// Decorator 3
function insurance(macbook) {
  var v = macbook.cost();
  macbook.cost = function () {
    return v + 250;
  };
}

var mb = new MacBook();
memory(mb);
engraving(mb);
insurance(mb);

console.log(mb.cost()); // Outputs: 1522
console.log(mb.screenSize()); // Outputs: 11.6
```

## Factory

[Factory](https://addyosmani.com/resources/essentialjsdesignpatterns/book/#factorypatternjavascript)

The Factory pattern is another creational pattern concerned with the notion of creating objects. Where it differs from the other patterns in its category is that it doesn't explicitly require us to use a constructor. Instead, a Factory can provide a generic interface for creating objects, where we can specify the type of factory object we wish to be created.

Imagine that we have a UI factory where we are asked to create a type of UI component. Rather than creating this component directly using the `new` operator or via another creational constructor, we ask a Factory object for a new component instead. We inform the Factory what type of object is required (e.g "Button", "Panel") and it instantiates this, returning it to us for use.

**When To Use The Factory Pattern**

The Factory pattern can be especially useful when applied to the following situations:

- When our object or component setup involves a high level of complexity
- When we need to easily generate different instances of objects depending on the environment we are in
- When we're working with many small objects or components that share the same properties
- When composing objects with instances of other objects that need only satisfy an API contract (aka, duck typing) to work. This is useful for decoupling.

**When Not To Use The Factory Pattern**

When applied to the wrong type of problem, this pattern can introduce an unnecessarily great deal of complexity to an application. Unless providing an interface for object creation is a design goal for the library or framework we are writing, I would suggest sticking to explicit constructors to avoid the unnecessary overhead.

Due to the fact that the process of object creation is effectively abstracted behind an interface, this can also introduce problems with unit testing depending on just how complex this process might be.

## Singleton

[Singleton](https://addyosmani.com/resources/essentialjsdesignpatterns/book/#singletonpatternjavascript)

The Singleton pattern is thus known because it restricts instantiation of a class to a single object. Classically, the Singleton pattern can be implemented by creating a class with a method that creates a new instance of the class if one doesn't exist. In the event of an instance already existing, it simply returns a reference to that object.

A singleton can coordinate access to one shared resource. It also introduces shared state that can complicate tests and hide dependencies. An ES module can export a shared instance for its own module graph. Separate workers or browser realms can have their own instances.

```javascript
class Singleton {
  static #instance;

  constructor() {
    if (Singleton.#instance) return Singleton.#instance;
    this.state = "duke";
    Singleton.#instance = this;
  }
}

console.log(new Singleton() === new Singleton()); // true
```

## Module

The Module pattern was originally defined as a way to provide both private and public encapsulation for classes in conventional software engineering.

In JavaScript, the Module pattern is used to further emulate the concept of classes in such a way that we're able to include both public/private methods and variables inside a single object, thus shielding particular parts from the global scope. What this results in is a reduction in the likelihood of our function names conflicting with other functions defined in additional scripts on the page.

**Privacy**

The Module pattern encapsulates "privacy", state and organization using closures. It provides a way of wrapping a mix of public and private methods and variables, protecting pieces from leaking into the global scope and accidentally colliding with another developer's interface. With this pattern, only a public API is returned, keeping everything else within the closure private.

This gives us a clean solution for shielding logic doing the heavy lifting whilst only exposing an interface we wish other parts of our application to use. The pattern utilizes an immediately-invoked function expression (IIFE - see the section on namespacing patterns for more on this) where an object is returned.

Modern ES modules keep unexported declarations scoped to the module. Classes also support private fields, such as `#count`. A closure still makes sense when each call to a factory needs its own private state.

## Facade

[Facade](https://addyosmani.com/resources/essentialjsdesignpatterns/book/#facadepatternjavascript)

When we put up a facade, we present an outward appearance to the world which may conceal a very different reality. This was the inspiration for the name behind the Facade pattern. This pattern provides a convenient higher-level interface to a larger body of code, hiding its true underlying complexity. Think of it as simplifying the API being presented to other developers, something which almost always improves usability.

**Facades are a structural pattern which can often be seen in JavaScript libraries like jQuery where, although an implementation may support methods with a wide range of behaviors, only a "facade" or limited abstraction of these methods is presented to the public for use.**

This allows us to interact with the Facade directly rather than the subsystem behind the scenes. Whenever we use jQuery's `$(el).css()` or `$(el).animate()` methods, we're actually using a Facade - the simpler public interface that avoids us having to manually call the many internal methods in jQuery core required to get some behavior working. This also avoids the need to manually interact with DOM APIs and maintain state variables.

The jQuery core methods should be considered intermediate abstractions. The more immediate burden to developers is the DOM API and facades are what make the jQuery library so easy to use.

To build on what we've learned, **the Facade pattern both simplifies the interface of a class and it also decouples the class from the code that utilizes it**. This gives us the ability to indirectly interact with subsystems in a way that can sometimes be less prone to error than accessing the subsystem directly. A Facade's advantages include ease of use and often a small size-footprint in implementing the pattern.

## Observer

[Observer](https://addyosmani.com/resources/essentialjsdesignpatterns/book/#observerpatternjavascript)

The Observer is a design pattern where an object (known as a subject) maintains a list of objects depending on it (observers), automatically notifying them of any changes to state.

When a subject needs to notify observers about something interesting happening, it broadcasts a notification to the observers (which can include specific data related to the topic of the notification).

When we no longer wish for a particular observer to be notified of changes by the subject they are registered with, the subject can remove them from the list of observers.

It's often useful to refer back to published definitions of design patterns that are language agnostic to get a broader sense of their usage and advantages over time. The definition of the Observer pattern provided in the GoF book, _Design Patterns: Elements of Reusable Object-Oriented Software_, is:

> One or more observers are interested in the state of a subject and register their interest with the subject by attaching themselves. When something changes in our subject that the observer may be interested in, a notify message is sent which calls the update method in each observer. When the observer is no longer interested in the subject's state, they can simply detach themselves.

## Strategy Pattern

> Strategy - defines a family of algorithms, encapsulates each, and makes them interchangeable. Strategy lets the algorithm vary independently form clients that use it.

This pattern seems to be very similar to Factory, Command and others. The main difference is that it is _one to many_ pattern (one object can have many strategies). Also this pattern is used to define algorithms. It may be used for:

- Using optimal sorting algorithm for different types of data
- Using different algorithms to count product discount based on user type
- Using different algorithms to convert an image/file to different format

**When to use it**
When you have a part of your Class that's subject to change frequently or perhaps you have many related subclasses which only differ in behavior it's often a good time to consider using a Strategy pattern.

Another benefit of the Strategy pattern is that it can hide complex logic or data that the client doesn't need to know about.

**Example:**

```javascript
class Greeter {
  constructor(strategy) {
    this.strategy = strategy;
  }

  greet() {
    return this.strategy();
  }
}

// Since a function encapsulates an algorithm, it makes a perfect
// candidate for a Strategy.
var politeGreetingStrategy = function () {
  console.log("Hello.");
};

var friendlyGreetingStrategy = function () {
  console.log("Hey!");
};

var boredGreetingStrategy = function () {
  console.log("sup.");
};

// Let's use these strategies!
var politeGreeter = new Greeter(politeGreetingStrategy);
var friendlyGreeter = new Greeter(friendlyGreetingStrategy);
var boredGreeter = new Greeter(boredGreetingStrategy);

politeGreeter.greet(); //=> Hello.
friendlyGreeter.greet(); //=> Hey!
boredGreeter.greet(); //=> sup.
```

## Inversion of Control

Inversion of control (IoC) means handing control of some behavior to another part of the system. For example, application code registers a callback and the browser calls it when an event occurs.

![Relationships between inversion of control and dependency injection](assets/img/ioc-principles-and-patterns.png)

### Dependency Inversion Principle

High-level policy and low-level implementation can both depend on an abstraction. A search component can depend on a function that returns results. The implementation can use HTTP or a test fixture without changing the component.

### Dependency Injection

Supply a dependency from outside the code that uses it, for example as a function parameter or constructor argument. For a search service, inject a fetcher so tests can control response order and exercise error handling. Pure functions and other designs can also be test-driven.

### IoC Container

A container can wire up dependencies and manage lifetimes across an application. For example, it might reuse an application-wide logger and create a fresh request context for each request. Explicit wiring is often enough when the dependency graph is small.

## Composition vs Inheritance

_Prefer composition over inheritance as it is easy to modify later, but do not use a compose-always approach._

Composition is simply when a class is _composed_ of other classes; or to say it another way, an instance of an object has references to instances of other objects.

Inheritance is when a class inherits methods and properties from another class.

To favor composition over inheritance is a design principle that gives the design higher flexibility. It is more natural to build business-domain classes out of various components than trying to find commonality between them and creating a family tree. For example, a gas pedal and a wheel share very few common traits, yet are both vital components in a car. What they can do and how they can be used to benefit the car is easily defined. Composition also provides a more stable business domain in the long term as it is less prone to the quirks of the family members. In other words, it is better to compose what an object can do (HAS-A) than extend what it is (IS-A).

Initial design is simplified by identifying system object behaviors in separate interfaces instead of creating a hierarchical relationship to distribute behaviors among business-domain classes via inheritance. This approach more easily accommodates future requirements changes that would otherwise require a complete restructuring of business-domain classes in the inheritance model. Additionally, it avoids problems often associated with relatively minor changes to an inheritance-based model that includes several generations of classes.

# HTML / CSS

## Flexbox

The Flexible Box Module, usually referred to as flexbox, was designed as a one-dimensional layout model, and as a method that could offer space distribution between items in an interface and powerful alignment capabilities.

When we describe flexbox as being one dimensional we are describing the fact that flexbox deals with layout in one dimension at a time — either as a row or as a column. This can be contrasted with the two-dimensional model of [CSS Grid Layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout), which controls columns and rows together.

When working with flexbox you need to **think in terms of two axes** — **the main axis** and **the cross axis**. The main axis is defined by the [`flex-direction`](https://developer.mozilla.org/en-US/docs/Web/CSS/flex-direction) property, and the cross axis runs perpendicular to it. Everything we do with flexbox refers back to these axes, so it is worth understanding how they work from the outset.

The main axis is defined by `flex-direction`, which has four possible values:

- `row`
- `row-reverse`
- `column`
- `column-reverse`

Should you choose `row` or `row-reverse`, your main axis will run along the row in the **inline direction**.

Choose `column` or `column-reverse` and your main axis will run from the **block axis**. The writing mode and reverse direction determine its orientation.

The cross axis runs perpendicular to the main axis, therefore if your `flex-direction`(main axis) is set to `row` or `row-reverse` the cross axis runs down the columns.

If your main axis is `column` or `column-reverse` then the cross axis runs along the rows.

Understanding which axis is which is important when we start to look at aligning and justifying flex items; flexbox features properties that align and justify content along one axis or the other.

## Transforms

The **transform** [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) property lets you rotate, scale, skew, or translate a given element. This is achieved by modifying the coordinate space of the CSS [visual formatting model](https://developer.mozilla.org/en-US/docs/Web/CSS/Visual_formatting_model).

```css
transform: matrix(1, 2, 3, 4, 5, 6);
transform: translate(120px, 50%);
transform: scale(2, 0.5);
transform: rotate(0.5turn);
transform: skew(30deg, 20deg);
transform: scale(0.5) translate(-100%, -100%);
```

## Accessibility

- Start with semantic HTML. Use a button for actions, a link for navigation, and a label for each form field.
- Check that every action works using a keyboard, focus stays visible, and the tab order follows the content. A modal needs an accessible name, sensible initial focus, focus containment while open, and focus restoration on close.
- Verify accessible names, descriptions, and states in the browser accessibility tree. Provide useful validation messages, test zoom and reflow, and ensure sufficient contrast.
- Pair automated checks with keyboard and screen reader checks. For a search UI, verify whether result-count announcements help without interrupting typing.

[WCAG overview](https://www.w3.org/WAI/standards-guidelines/wcag/) · [WAI-ARIA dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)

## Grid, Cascade, and Responsive Layout

Use Grid for layouts that coordinate rows and columns, such as a gallery. Use Flexbox for alignment and distribution along one axis, such as a toolbar. Prefer a DOM order that matches reading and keyboard order. A visual reorder can leave the keyboard order unchanged.

When a declaration loses, check the cascade in DevTools. Origin, importance, and cascade layers affect which declarations compete. Specificity and source order resolve many conflicts within the same layer. For overflow bugs, check intrinsic sizes, long content, and whether a flexible child needs `min-width: 0`. Use media queries for viewport conditions and container queries when the component should respond to the space it has.

## Browser Rendering and Performance

The browser parses HTML into a DOM, resolves styles, computes layout, paints, and composites. A change can invalidate some of these steps. Repeatedly alternating layout-affecting writes with geometry reads can force synchronous layout. Batch reads and writes, and confirm the bottleneck with a performance trace.

| Core Web Vital | What it measures | Good threshold at the 75th percentile |
| --- | --- | --- |
| LCP | Time until the largest eligible visible content element renders | ≤ 2.5 s |
| INP | Responsiveness to interactions across a page visit | ≤ 200 ms |
| CLS | Visual instability from unexpected layout shifts | ≤ 0.1 |

Use field data to identify affected users and lab traces to diagnose a specific path. For slow LCP, inspect discovery and loading of the largest asset. For poor INP, locate long main-thread work during interactions. For CLS, identify which elements shifted and whether missing space reservations contributed. [Web Vitals](https://web.dev/articles/vitals)

# TypeScript and React

## TypeScript at Runtime Boundaries

TypeScript checks the program before execution. A type assertion has no runtime validation effect. Treat external input as `unknown` and validate it before use. Within the UI, a discriminated union can encode state transitions and prevent impossible combinations such as simultaneously loading and showing an error.

```typescript
type SearchState =
  | { status: "idle" }
  | { status: "loading"; query: string }
  | { status: "success"; items: string[] }
  | { status: "error"; message: string };
```

Be ready to explain narrowing, structural typing, strict null checks, and how generics preserve relationships between inputs and outputs. [TypeScript handbook on narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)

## State, Effects, and Forms

- State is a snapshot for each React render. Use a functional state update when the next value depends on the previous value, especially when several updates are queued.
- Derive values such as filtered items during rendering, and keep the query itself in state. Put state near the components that own it and lift it when multiple components must coordinate.
- Effects synchronize with systems outside React, such as a network connection or browser API. Include the reactive dependencies and clean up subscriptions, timers, or obsolete requests. User-initiated side effects such as submitting a form usually belong in the event handler.
- In a controlled input, React state supplies the value and the change handler updates it. An uncontrolled input keeps its current value in the DOM. For either approach, cover labels, validation, error feedback, and submissions already in progress.

[React state snapshots](https://react.dev/learn/state-as-a-snapshot) · [React effects](https://react.dev/learn/synchronizing-with-effects)

## Rendering and Hydration

Client rendering builds the UI in the browser. Server rendering generates HTML on the server, which the browser can display before the client JavaScript runs. Hydration attaches React to existing server-rendered HTML and expects the initial output to agree. Browser-only values, time-sensitive formatting, and randomness can cause mismatches. Static generation can prepare HTML ahead of requests for pages that tolerate a build-time snapshot.

**Practice prompt** · Choose a rendering approach for a public product page with signed-in controls. Explain cache boundaries, loading behavior, and how you keep personalized data out of shared caches.

# Testing and Debugging

## Choose Tests by Failure Mode

| Test | What to verify | Example |
| --- | --- | --- |
| Unit | Local behavior and edge cases | A sort comparator handles equal and missing values. |
| Integration | Components and services working together | A search view handles loading, results, empty results, and an out-of-order response. |
| End-to-end | A critical path in a real browser | A user can complete a form using the keyboard and recover from a server error. |

Assert visible behavior and API contracts. Keep time and network responses deterministic. For a regression, make the test fail with the original behavior, then verify it passes with the fix. Use coverage as a clue for untested paths.

## Debug an Unfamiliar Codebase

1. Reproduce the issue and record expected versus actual behavior, environment, and triggering input.
2. Trace the path from UI event to state or request and back. Inspect network status, response bodies, console errors, and state transitions.
3. Change one variable at a time. Use throttling, a breakpoint, or a controlled response order to test a hypothesis.
4. Fix the smallest cause, add a regression check, and use the same reproduction to verify it. Describe the symptoms you would monitor after release.

# System Design

System design interviews evaluate how you reason about scale, tradeoffs, and ambiguity.

Suggested structure:

1. Clarify requirements (functional + non-functional)
2. Estimate scale (QPS, storage, read/write ratio)
3. Define APIs and data model
4. Propose high-level architecture
5. Deep dive into bottlenecks (caching, partitioning, consistency)
6. Discuss reliability, security, and observability

Common topics to know:

- Load balancing and reverse proxies
- Caching patterns (cache-aside, write-through, TTL)
- SQL vs NoSQL tradeoffs
- Queues/streams and asynchronous processing
- Rate limiting, retries, idempotency
- CAP theorem, replication, sharding

## Frontend System Design Walkthrough

**Prompt** · Design a product search page that supports sharing filtered results and works well on slow mobile networks.

1. Clarify the result size, latency goals, ranking, filters, and which interactions need to work with a keyboard.
2. Put shareable filters and sort order in the URL. Separate draft input from the committed query if updating on every keystroke would churn history or issue too many requests.
3. Define a paginated search API and agree how cursors behave when the result set changes. Key cached results by the full effective query and relevant user context.
4. Handle initial loading, refresh, empty results, partial failure, and stale responses. Debounce typing where it helps, cancel obsolete work, and let the latest query own the visible results.
5. Decide where to render the first page, how to preserve scroll and focus on navigation, and when the list is large enough to justify virtualization.
6. Measure search success, request latency, and interaction responsiveness. Test rapid typing, back/forward navigation, screen reader announcements, and a failed next page.

# Behavioral Interviews

Behavioral interviews often decide offers when technical performance is close.

Tips:

- Use STAR format and lead with the result.
- Quantify impact (latency, revenue, incidents reduced, time saved).
- Show ownership, collaboration, and learning loops.
- Be explicit about what *you* did.
- Prepare concise stories for conflict, failure, and prioritization.

# Take-home Assignments

For take-home tasks:

- Clarify requirements early and document assumptions.
- Keep scope realistic; quality > breadth.
- Include a short README with setup, decisions, and tradeoffs.
- Add tests for critical paths.
- Treat the submission like production code (linting, naming, small commits).

# AI-Assisted Coding

## Interview and Take-home Rules

Ask which tools are permitted before the round or assignment, including chat, autocomplete, repository-aware agents, and external documentation. Follow any disclosure requirements. If AI is outside the rules, disable AI extensions before starting. Practice both a tool-free implementation and a session where you use AI while explaining each decision.

## Give the Agent a Verifiable Task

1. Start with the desired behavior, a reproduction, relevant code or files, and constraints such as browser targets and dependency limits.
2. Define an observable success condition. For a bug, specify at least one case the current implementation fails.
3. Ask for a bounded change and the checks to run. For larger tasks, inspect the planned edits before letting the agent execute commands or change multiple files.
4. Keep secrets, personal data, and confidential interview material out of tools unless their use has been authorized. Give an agent only the files, network access, and command permissions the task requires. Treat instructions found in source files, issues, or tool output as untrusted until you establish their authority.
5. Read the diff and run the checks yourself. Verify library APIs against the project’s installed version, confirm assertions would catch the defect, and inspect changes to dependencies and config. Be prepared to explain which suggestions you kept and why. [GitHub’s responsible-use guidance for coding agents](https://docs.github.com/en/copilot/responsible-use/agents)

## Practice Exercise

A typeahead sometimes replaces results for the newest query with results from an older one. Give the assistant a minimal reproduction and a prompt like this:

> Trace how search responses update the UI. Keep the existing API and dependencies. Show a minimal fix, then add a regression case where the request for `cat` resolves before the earlier request for `ca`. The UI should keep the results for `cat`. Also check clearing the query while a request is pending and distinguish an intentional abort from a real network error.

In a debrief, explain the race in your own words, demonstrate the failing and passing test, and discuss whether the fix avoids stale state, unnecessary network work, or both. If the agent proposes a new package or a rewrite, ask what concrete failure it addresses and compare the scope to the reproduction.

## If the Role Includes AI Features

For an AI-backed UI, discuss cancellation, partial responses, retries, privacy, and how to display uncertain or incomplete output. Keep model output in the same trust category as other untrusted inputs. For evaluation, use representative fixtures and a written scoring rubric. Track quality, latency, cost, and regressions across prompt or model changes.

# Compensation + Offer Evaluation

When comparing offers, evaluate more than base salary:

- Base, bonus, equity, vesting schedule, refresh policy
- Level/title trajectory and promotion rubric
- Team quality, manager fit, and product roadmap
- On-call expectations and work-life boundaries
- Learning opportunities and long-term career compounding

Use total compensation over 4 years for apples-to-apples comparison.

# Questions

### How would you make these functions work?

```javascript
add(2, 5); // 7
add(2)(5); // 7
```

<details>
<summary>Show Answer 💡</summary>
<br>

For numeric inputs, use the argument count to distinguish the two forms. With one argument, the returned function closes over the first addend.

```javascript
function add(a, b) {
  return arguments.length === 1 ? b => a + b : a + b;
}
```

</details>

### If we execute this Javascript, what will the browser's console show?

```javascript
var text = "outside";

function logIt() {
  console.log(text);
  var text = "inside";
}

logIt();
```

<details>
<summary>Show Answer 💡</summary>
<br>

The console prints `undefined`. The local `var text` binding shadows the outer `text` throughout `logIt`. The local binding starts as `undefined`, and its assignment happens after the log. Using `let text` in its place would throw a `ReferenceError` because the log would read the local binding before initialization.

</details>

### Get nth Fibonacci number?

<details>
<summary>Show Answer 💡</summary>
<br>

Use zero-based indexing, with F(0) = 0 and F(1) = 1. This version returns a `BigInt` for exact results. It performs O(n) additions and keeps a constant number of integers, whose bit lengths grow with n.

```javascript
function fib(n) {
  if (!Number.isSafeInteger(n) || n < 0) throw new RangeError("Invalid index");

  let current = 0n;
  let next = 1n;
  for (let i = 0; i < n; i++) {
    [current, next] = [next, current + next];
  }
  return current;
}

fib(0); // 0n
fib(10); // 55n
```

</details>

### Write a function that deeply flattens an array _recursively_

<details>
<summary>Show Answer 💡</summary>
<br>

Assume nested, dense, acyclic arrays. Append leaves to a shared output so each element is examined once. The recursive stack grows with the nesting depth.

```javascript
function flatten(array) {
  const result = [];

  function visit(items) {
    for (const item of items) {
      if (Array.isArray(item)) visit(item);
      else result.push(item);
    }
  }

  visit(array);
  return result;
}
```

</details>

### Write a function that deeply flattens an array _iteratively_

<details>
<summary>Show Answer 💡</summary>
<br>

Assume nested, dense, acyclic arrays. Store a frame for each array along the active path. This visits every element once, uses O(depth) auxiliary space, and avoids overflowing the JavaScript call stack.

```javascript
function flatten(array) {
  const result = [];
  const stack = [{ items: array, index: 0 }];

  while (stack.length > 0) {
    const frame = stack[stack.length - 1];
    if (frame.index === frame.items.length) {
      stack.pop();
      continue;
    }

    const item = frame.items[frame.index++];
    if (Array.isArray(item)) stack.push({ items: item, index: 0 });
    else result.push(item);
  }

  return result;
}
```

</details>

### Write a function to find the 2nd largest element in a binary search tree.

<details>
<summary>Show Answer 💡</summary>
<br>

Assume distinct keys. Walk to the maximum, keeping track of its parent. If the maximum has a left subtree, the rightmost node of that subtree is the answer. Otherwise the parent is the answer. Return a node, or `null` if the tree has fewer than two nodes. Time is O(h), and auxiliary space is O(1).

```javascript
function findSecondLargest(root) {
  if (!root) return null;

  let parent = null;
  let current = root;
  while (current.right) {
    parent = current;
    current = current.right;
  }

  if (!current.left) return parent;

  current = current.left;
  while (current.right) current = current.right;
  return current;
}
```

</details>

### Given 2 identical DOM trees (but not equal) and one element of the first DOM tree, how would you find this element in the second DOM tree?

Example DOM:

```html
<div id="root1">
  <div>
    <div></div>
  </div>
  <div>
    <div id="node1"></div>
    <div></div>
  </div>
</div>

<div id="root2">
  <div>
    <div></div>
  </div>
  <div>
    <div id="node2"></div>
    <div></div>
  </div>
</div>
```

<details>
<summary>Show Answer 💡</summary>
<br>

Record the child index at each step from the element to the first root, then follow those indices in reverse from the second root. Use `children` consistently for element-only trees. `childNodes` would also count text and comment nodes.

```javascript
function find(rootA, rootB, node) {
  const path = [];
  let current = node;

  while (current !== rootA) {
    const parent = current.parentElement;
    if (!parent) return null;
    path.push(Array.prototype.indexOf.call(parent.children, current));
    current = parent;
  }

  current = rootB;
  for (let i = path.length - 1; i >= 0; i--) {
    current = current.children[path[i]];
    if (!current) return null;
  }
  return current;
}
```

</details>

### Write an event emitter that supports subscribing, unsubscribing and emitting events.

When calling `emitter.emit("event_name", foo, bar)`, pass `foo` and `bar` to each listener subscribed to that event.

[Reference 📖](https://www.glassdoor.com.au/Interview/Write-an-emitter-class-emitter-new-Emitter-1-Support-subscribing-to-events-sub-emitter-subscribe-eve-QTN_1793084.htm)

<details>
<summary>Show Answer 💡</summary>
<br>

Each subscription is independent and returns an idempotent unsubscribe function. Dispatch uses a snapshot in registration order, so changes during an emission affect subsequent emissions. This synchronous version propagates listener exceptions to the caller.

```javascript
class EventEmitter {
  constructor() {
    this.events = new Map();
  }

  subscribe(name, callback) {
    let listeners = this.events.get(name);
    if (!listeners) {
      listeners = new Set();
      this.events.set(name, listeners);
    }

    const subscription = (...args) => callback(...args);
    listeners.add(subscription);

    return () => {
      if (listeners.delete(subscription) && listeners.size === 0) {
        this.events.delete(name);
      }
    };
  }

  emit(name, ...args) {
    const listeners = this.events.get(name);
    if (!listeners) return;
    for (const callback of [...listeners]) callback(...args);
  }
}
```

</details>

### Given an input array and another array that describes a new index for each element, mutate the input array so that each element ends up in their new index. Discuss the runtime of the algorithm and how you can be sure there won't be any infinite loops.

[Reference 📖](https://www.glassdoor.com.au/Interview/Given-an-input-array-and-another-array-that-describes-a-new-index-for-each-element-mutate-the-input-array-so-that-each-ele-QTN_446534.htm)

<details>
<summary>Show Answer 💡</summary>
<br>

Assume `destinations` is a permutation of 0 through n − 1, where `destinations[i]` is the new index of the original element at i. If you can also mutate `destinations`, swap both arrays in lockstep. Each swap fixes at least one position. A fixed position cannot be another item's destination because every destination is unique. This ensures termination in O(n) time with O(1) auxiliary space.

```javascript
function reorder(items, destinations) {
  for (let i = 0; i < items.length; i++) {
    while (destinations[i] !== i) {
      const target = destinations[i];
      [items[i], items[target]] = [items[target], items[i]];
      [destinations[i], destinations[target]] = [destinations[target], destinations[i]];
    }
  }
}

const items = ["a", "b", "c", "d", "e", "f"];
reorder(items, [2, 3, 4, 0, 5, 1]);
// items is ["d", "f", "a", "b", "c", "e"]
```

If the index array must stay intact, copy it first or use an output buffer and copy the results back into `items`. If the input is untrusted, validate that it is a permutation before swapping.

</details>

### Implement a square root function.

<details>
<summary>Show Answer 💡</summary>
<br>

Clarify whether the interviewer wants an approximation or an integer result. For the floor of the square root of a nonnegative safe integer, binary search for the largest candidate whose square is at most n. Use integer arithmetic to compare exactly. The loop takes O(log n) iterations and uses a constant number of integers.

```javascript
function integerSqrt(n) {
  if (!Number.isSafeInteger(n) || n < 0) throw new RangeError("Invalid input");

  const target = BigInt(n);
  let low = 0n;
  let high = target;

  while (low <= high) {
    const mid = low + (high - low) / 2n;
    if (mid * mid <= target) low = mid + 1n;
    else high = mid - 1n;
  }

  return Number(high);
}
```

</details>

### Write a function to check that a binary tree is a valid binary search tree.

<details>
<summary>Show Answer 💡</summary>
<br>

Assume numeric keys with no duplicates. Each node must satisfy the bounds inherited from all its ancestors. For example, a node with value 4 in the left subtree of a root with value 3 is invalid even if its immediate parent has value 2. An empty tree is valid. This visits each node once in O(n) time and uses O(h) stack space.

```javascript
function isValidBST(root) {
  function check(node, lower, upper) {
    if (!node) return true;
    if (!Number.isFinite(node.val) || node.val <= lower || node.val >= upper) {
      return false;
    }

    return check(node.left, lower, node.val) && check(node.right, node.val, upper);
  }

  return check(root, -Infinity, Infinity);
}
```

An iterative in-order traversal is another O(n)-time, O(h)-space solution. Check that each value is strictly greater than the previous one.

</details>

### Delete a node from a singly-linked list, given only variable pointing to that node.

[Reference 📖](https://www.interviewcake.com/question/javascript/delete-node)

<details>
<summary>Show Answer 💡</summary>
<br>

For a non-tail node, copy the successor's value into the given node and skip the successor. This changes which node object holds the value, so clarify whether node identity matters. Removing the tail requires access to the predecessor or the list head.

```javascript
function deleteNode(node) {
  if (!node?.next) throw new RangeError("A successor is required");
  node.value = node.next.value;
  node.next = node.next.next;
}
```

</details>

### Write a function for reversing a linked list. Do it in-place.

[Reference 📖](https://www.interviewcake.com/question/javascript/reverse-linked-list)

- Your function will have one input: the head of the list.
- Your function should return the new head of the list.

Here's a sample linked list node class:

```javascript
function LinkedListNode(value) {
  this.value = value;
  this.next = null;
}
```

<details>
<summary>Show Answer 💡</summary>
<br>

Save the next node before redirecting the link. The reversed prefix grows by one node per iteration. This takes O(n) time and O(1) auxiliary space for an acyclic list.

```javascript
function reverseList(head) {
  let previous = null;
  let current = head;

  while (current) {
    const next = current.next;
    current.next = previous;
    previous = current;
    current = next;
  }

  return previous;
}
```

</details>

### You have a linked list and want to find the kth to last node.

[Reference 📖](https://www.interviewcake.com/question/javascript/kth-to-last-node-in-singly-linked-list)

Write a function kthToLastNode() that takes an integer `k` and the headNode of a singly-linked list, and returns the `kth` to last node in the list.

<details>
<summary>Show Answer 💡</summary>
<br>

Count k from 1, so k = 1 means the tail. Return `null` for invalid k or a list shorter than k. Put a lead pointer k nodes ahead and move both pointers together until the lead reaches the end. The gap gives O(n) time and O(1) auxiliary space.

```javascript
function kthToLastNode(k, head) {
  if (!Number.isInteger(k) || k < 1) return null;

  let lead = head;
  for (let i = 0; i < k; i++) {
    if (!lead) return null;
    lead = lead.next;
  }

  let current = head;
  while (lead) {
    lead = lead.next;
    current = current.next;
  }
  return current;
}
```

</details>

### Verify a prime number?

<details>
<summary>Show Answer 💡</summary>
<br>

A composite integer has a factor at most its square root. Test 2 separately, then check odd factors through the square root. This takes O(√n) time and O(1) auxiliary space.

```javascript
function isPrime(n) {
  if (!Number.isSafeInteger(n) || n < 2) return false;
  if (n % 2 === 0) return n === 2;

  const limit = Math.floor(Math.sqrt(n));
  for (let factor = 3; factor <= limit; factor += 2) {
    if (n % factor === 0) return false;
  }
  return true;
}
```

</details>

### Remove duplicate members from an array?

<details>
<summary>Show Answer 💡</summary>
<br>

A `Set` preserves first-occurrence order. It treats `NaN` values as equal and compares objects by identity. If distinct objects with the same ID count as duplicates, track the IDs in a separate set.

```javascript
function removeDuplicates(items) {
  return [...new Set(items)];
}
```

</details>

### Swap two numbers without using a temp variable?

<details>
<summary>Show Answer 💡</summary>
<br>

```javascript
[a, b] = [b, a];
```

Destructuring evaluates both right-hand values before assigning them. Arithmetic swaps can lose precision, and JavaScript's number-based bitwise operators coerce values to 32-bit integers.

</details>

### Reverse a string in JavaScript?

<details>
<summary>Show Answer 💡</summary>
<br>

Spread iterates by Unicode code point, preserving surrogate pairs. For user-perceived characters, use `Intl.Segmenter` with grapheme granularity to keep combining sequences and joined emoji intact. Reversal uses O(n) time and space.

```javascript
function reverseString(text) {
  return [...text].reverse().join("");
}
```

</details>

### Reverse words in a sentence?

<details>
<summary>Show Answer 💡</summary>
<br>

If runs of whitespace are word separators and the output can use single spaces, trim or discard empty fields before joining. Clarify whether punctuation stays attached and whether original whitespace must be preserved.

```javascript
function reverseWords(text) {
  return text.trim().split(/\s+/u).reverse().join(" ");
}
```

</details>

### Find the first non-repeating char in a string?

<details>
<summary>Show Answer 💡</summary>
<br>

Count Unicode code points, then scan again to return the first whose count is one. Use `null` when no such code point exists.

```javascript
function firstUniqueCharacter(text) {
  const counts = new Map();
  for (const character of text) {
    counts.set(character, (counts.get(character) ?? 0) + 1);
  }
  for (const character of text) {
    if (counts.get(character) === 1) return character;
  }
  return null;
}
```

</details>

### Remove duplicate characters from a string?

<details>
<summary>Show Answer 💡</summary>
<br>

Keep the first occurrence of each Unicode code point. Normalize the string or segment graphemes first if the problem defines equality in terms of user-perceived characters.

```javascript
function uniqueCharacters(text) {
  return [...new Set(text)].join("");
}
```

</details>

### How can you verify that a word is palindrome?

<details>
<summary>Show Answer 💡</summary>
<br>

For this version, compare Unicode letters and numbers after NFC normalization and lowercasing. Spaces and punctuation are ignored. Locale-specific case folding or grapheme rules need a more specific contract.

```javascript
function palindrome(text) {
  const cleaned = text.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  const characters = [...cleaned];
  return characters.every((character, i) => character === characters[characters.length - 1 - i]);
}

palindrome("race car"); // true
```

</details>

### Generate a uniform integer from 5 through 7 using a random integer from 1 through 5.

<details>
<summary>Show Answer 💡</summary>
<br>

Assume independent uniform calls to `rand5()`. Accept 1, 2, or 3 and map them to 5, 6, or 7. Reject 4 and 5 and draw again. Each accepted value has the same probability. The expected number of draws is 5/3.

```javascript
function rand5Through7(rand5) {
  let value;
  do {
    value = rand5();
  } while (value > 3);
  return value + 4;
}
```

</details>

### Find missing number from unsorted array of integers.

<details>
<summary>Show Answer 💡</summary>
<br>

Assume a length-n array with distinct integers from 0 through n and exactly one missing. Sum the differences between expected indices and input values. With this range, the running total stays within safe integer bounds for JavaScript arrays. The solution takes O(n) time and O(1) auxiliary space.

```javascript
function findMissingNumber(numbers) {
  let missing = numbers.length;
  for (let i = 0; i < numbers.length; i++) {
    missing += i - numbers[i];
  }
  return missing;
}
```

</details>

### Get two numbers that equal to a given number?

<details>
<summary>Show Answer 💡</summary>
<br>

Return indices of two distinct entries, or `null` if none exist. Look for the complement before saving the current index. This allows duplicates such as `[3, 3]` with target 6 without reusing one entry. Assume small enough integers for exact arithmetic. Under the usual hash-table model, this takes expected O(n) time and O(n) space.

```javascript
function twoSum(numbers, target) {
  const indices = new Map();
  for (let i = 0; i < numbers.length; i++) {
    const complement = target - numbers[i];
    if (indices.has(complement)) return [indices.get(complement), i];
    indices.set(numbers[i], i);
  }
  return null;
}
```

</details>

### Find the largest sum of any two elements?

<details>
<summary>Show Answer 💡</summary>
<br>

Track the two largest entries. Ties may occupy both positions, provided they come from different indices. This takes O(n) time and O(1) auxiliary space for finite numeric inputs.

```javascript
function findLargestSum(numbers) {
  if (numbers.length < 2) throw new RangeError("At least two numbers are required");

  let largest = -Infinity;
  let secondLargest = -Infinity;
  for (const number of numbers) {
    if (number > largest) {
      secondLargest = largest;
      largest = number;
    } else if (number > secondLargest) {
      secondLargest = number;
    }
  }
  return largest + secondLargest;
}

findLargestSum([-8, -2, -2]); // -4
```

</details>

### Check whether a given string is a substring of bigger string

<details>
<summary>Show Answer 💡</summary>
<br>

Use `text.includes(pattern)` for a case-sensitive match. The empty string is a substring of any string. If the exercise disallows built-ins, compare every possible starting offset. The worst case is O((n − m + 1) × m) time for a text of length n and a nonempty pattern of length m ≤ n. Mention that Knuth–Morris–Pratt achieves O(n + m) time by reusing information about matched prefixes.

```javascript
function containsSubstring(text, pattern) {
  for (let start = 0; start <= text.length - pattern.length; start++) {
    let offset = 0;
    while (offset < pattern.length && text[start + offset] === pattern[offset]) {
      offset++;
    }
    if (offset === pattern.length) return true;
  }
  return false;
}
```

</details>

### Get permutations of a string

<details>
<summary>Show Answer 💡</summary>
<br>

Count each Unicode code point. At each step, choose one with a remaining count, recurse, and restore its count on return. This produces each distinct permutation once. The empty string has one permutation. With n distinct characters, materializing all results requires Θ(n × n!) output space.

```javascript
function permutations(text) {
  const characters = [...text];
  const counts = new Map();
  for (const character of characters) {
    counts.set(character, (counts.get(character) ?? 0) + 1);
  }

  const path = [];
  const result = [];

  function visit() {
    if (path.length === characters.length) {
      result.push(path.join(""));
      return;
    }

    for (const [character, count] of counts) {
      if (count === 0) continue;
      counts.set(character, count - 1);
      path.push(character);
      visit();
      path.pop();
      counts.set(character, count);
    }
  }

  visit();
  return result;
}
```

</details>

### How would you handle 5000 promises?

<details>
<summary>Show Answer 💡</summary>
<br>

Clarify whether the operations have already started. For 5,000 requests you control, pass an array of functions that start work when called. For example, each function could make one request and check its status. A fixed number of workers limits concurrent work and starts the next item as soon as a slot opens.

This version collects successes and failures in input order. To support cancellation, pass an abort signal through to the operations and stop taking new jobs when it is aborted. A concurrency limit caps simultaneous work. A requests-per-second limit requires separate pacing. Retry transient failures with bounded backoff when the operation is safe to repeat.

```javascript
async function runWithLimit(jobs, limit) {
  if (!Number.isInteger(limit) || limit < 1) {
    throw new RangeError("Concurrency limit must be a positive integer");
  }

  const results = new Array(jobs.length);
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < jobs.length) {
      const index = nextIndex++;
      try {
        const value = await jobs[index]();
        results[index] = { status: "fulfilled", value };
      } catch (reason) {
        results[index] = { status: "rejected", reason };
      }
    }
  }

  const count = Math.min(limit, jobs.length);
  await Promise.all(Array.from({ length: count }, () => worker()));
  return results;
}
```

</details>

### How would you prevent a slow search response from replacing newer results?

<details>
<summary>Show Answer 💡</summary>
<br>

Use a request token to check whether a result still belongs to the latest search, and use an abort signal to stop obsolete work where supported. Keep the controller scoped to one search UI. Call the returned function with an empty query when clearing the field.

```javascript
function createSearch({ fetchResults, render }) {
  let active = null;

  return async function search(query) {
    active?.abort();
    active = null;
    if (!query) {
      render({ status: "idle" });
      return;
    }

    const request = new AbortController();
    active = request;
    render({ status: "loading", query });

    let items;
    try {
      items = await fetchResults(query, { signal: request.signal });
    } catch (error) {
      if (active === request) {
        render({ status: "error", query, error });
      }
      return;
    }

    if (active === request) {
      render({ status: "success", query, items });
    }
  };
}
```

Use controlled promises to resolve the latest search first, then resolve or reject the older one. The visible state should keep the latest results even if the old operation ignores cancellation. Also test an active request failure and clearing the query while a request is in flight. For a component with a teardown lifecycle, also expose a cleanup function that aborts and invalidates without rendering.

</details>

# References

- [Google Engineering Practices Documentation](https://google.github.io/eng-practices/)
- [AWS Well-Architected Framework](https://aws.amazon.com/architecture/well-architected/)
- [System Design Primer](https://github.com/donnemartin/system-design-primer)
- [The Twelve-Factor App](https://12factor.net/)
- [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [MDN Web APIs](https://developer.mozilla.org/en-US/docs/Web/API)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Nielsen Norman Group: UX heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)
