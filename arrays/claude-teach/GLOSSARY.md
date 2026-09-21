# Array Patterns Glossary

The canonical language for this workspace. Every lesson uses these words in this
way. A term is added here only once the user can use it correctly — the glossary
is a record of compressed understanding, not a dictionary to read ahead.

Terms grow one lesson at a time. All five planned patterns are now taught.

## Terms

**Pattern**:
A reusable problem shape with a standard code template. Recognising the pattern
is most of the work; typing it is the rest.
_Avoid_: trick, technique of the day

**Trigger**:
The phrase in a problem statement that tells you which pattern to reach for
(e.g. "sorted" + "find a pair" → opposite-ends two pointers).
_Avoid_: hint, signal, keyword

**Two pointers**:
Walking two index variables through an array under a rule, so one linear pass
replaces a nested loop.
_Avoid_: double loop, sliding two things

**Opposite-ends two pointers**:
Two pointers that start at index `0` and `n - 1` and move toward each other
until they meet. The go-to for "sorted array, find a pair".
_Avoid_: converging pointers, left-right search

**In-place**:
Working on the input array itself using O(1) extra space, instead of building a
new array.
_Avoid_: without a copy, mutating

**Same-direction two pointers**:
Two pointers that both start at the front and move forward at different speeds —
a slow **write** pointer and a fast **read** pointer, compacting kept elements
into the front of the array. The go-to for "remove/keep/dedupe in place".
_Avoid_: fast-slow pointers (reserved for cycle detection), runner technique

**Read pointer**:
In a same-direction pass, the pointer that scans every element, one per loop
iteration, deciding whether each is worth keeping. Nicknamed the **Scanner** in
lessons.
_Avoid_: i

**Write pointer**:
In a same-direction pass, the pointer marking the next open slot for a kept
element. Only advances when the read pointer finds a keeper. The answer is
usually the final write value (or write + 1). Nicknamed the **Collector** in
lessons.
_Avoid_: k, dest, insert pointer

**Keep question**:
The yes/no question a read/write pass asks about each element — "should this
one end up in my final answer?" The only thing that changes between problems;
the read/write mechanism around it never does.
_Avoid_: keep rule, filter condition

**Sliding window**:
A run of neighbouring elements (the frame) whose left and right edges only ever
move forward. **Fixed size:** exactly _k_ wide; both edges move together, the
**leaver** drops out on the left and the **newcomer** joins on the right, so the
total updates in O(1). **Variable size:** the right edge always steps and the
left edge steps only while a rule is broken, so each element enters once and
leaves at most once.
_Avoid_: moving range, subarray scan

**Prefix sum**:
An array where entry _i_ holds the total of the first _i_ elements (entry 0 is
0), so the total of any range is one subtraction:
`prefix[right + 1] - prefix[left]`. Built once in O(n); each query is O(1).
_Avoid_: cumulative array, running total array
