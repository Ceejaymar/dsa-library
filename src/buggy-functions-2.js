// ============================================================
// EXERCISE 26 — CLOSURES
//
// Expected:
// 1
// 2
// 3
//
// Actual:
// 3
// 3
// 3
// ============================================================

// function createCounters() {
//   const counters = [];

//   for (let i = 0; i < 3; i++) {
//     counters.push(() => i);
//   }

//   return counters;
// }

// const counters = createCounters();

// console.log(counters[0]());
// console.log(counters[1]());
// console.log(counters[2]());

// ============================================================
// EXERCISE 27 — CLOSURES
//
// Expected:
//
// counter1() → 1
// counter1() → 2
// counter2() → 1
//
// Actual:
// Figure out whether this behaves correctly.
// If it does, explain WHY each counter maintains its own state.
// ============================================================
//
// function createCounter() {
//   let count = 0;
//
//   return function () {
//     count += 1;
//     return count;
//   };
// }
//
// const counter1 = createCounter();
// const counter2 = createCounter();
//
// console.log(counter1());
// console.log(counter1());
// console.log(counter2());

// ============================================================
// EXERCISE 28 — CLOSURES
//
// Expected:
//
// "Hello Carlos"
// "Hello Jamie"
//
// Actual:
// Both functions return the same person's greeting.
//
// Find out why.
// ============================================================
//
// function createGreeters(names) {
//   const greeters = [];
//   let name;
//
//   for (let i = 0; i < names.length; i++) {
//     name = names[i];
//
//     greeters.push(() => {
//       return `Hello ${name}`;
//     });
//   }
//
//   return greeters;
// }
//
// const greeters = createGreeters([
//   "Carlos",
//   "Jamie",
// ]);
//
// console.log(greeters[0]());
// console.log(greeters[1]());

// ============================================================
// EXERCISE 29 — CLOSURES
//
// Expected:
//
// Each button handler should remember its own candidate.
//
// Actual:
// Every handler prints the same candidate.
//
// Think about WHICH variable is being captured.
// ============================================================
//
// function createCandidateHandlers(candidates) {
//   const handlers = [];
//
//   var candidate;
//
//   for (var i = 0; i < candidates.length; i++) {
//     candidate = candidates[i];
//
//     handlers.push(() => {
//       console.log(candidate.name);
//     });
//   }
//
//   return handlers;
// }
//
// const handlers = createCandidateHandlers([
//   { name: "Carlos" },
//   { name: "Jamie" },
//   { name: "Taylor" },
// ]);
//
// handlers[0]();
// handlers[1]();
// handlers[2]();

// ============================================================
// EXERCISE 30 — CLOSURES + ASYNC
//
// User starts:
//
// loadCandidate(1)
// loadCandidate(2)
//
// Expected:
// Each result is associated with the correct request.
//
// Actual:
// Think about whether the shared variable could create a bug.
//
// Assume request 2 resolves before request 1.
// ============================================================
//
// let currentCandidateId;
//
// async function loadCandidate(id) {
//   currentCandidateId = id;
//
//   const candidate = await fetchCandidate(id);
//
//   console.log(
//     `Requested ${currentCandidateId}, received ${candidate.id}`
//   );
// }
//
// async function fetchCandidate(id) {
//   const delay = id === 1 ? 1000 : 100;
//
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve({ id });
//     }, delay);
//   });
// }
//
// loadCandidate(1);
// loadCandidate(2);

// ============================================================
// EXERCISE 31 — ARGUMENTS
//
// Expected:
// 60
//
// Figure out whether this works and explain what
// the `arguments` object contains.
// ============================================================
//
// function addNumbers() {
//   let total = 0;
//
//   for (let i = 0; i < arguments.length; i++) {
//     total += arguments[i];
//   }
//
//   return total;
// }
//
// console.log(addNumbers(10, 20, 30));

// ============================================================
// EXERCISE 32 — ARGUMENTS
//
// Expected:
// ["Carlos", "Jamie"]
//
// Actual:
// Runtime error.
//
// Why does `arguments.map(...)` fail?
// ============================================================
//
// function getNames() {
//   return arguments.map(
//     (user) => user.name
//   );
// }
//
// console.log(
//   getNames(
//     { name: "Carlos" },
//     { name: "Jamie" }
//   )
// );

// ============================================================
// EXERCISE 33 — ARGUMENTS
//
// Expected:
// 3
//
// Actual:
// Something unexpected happens.
//
// Pay attention to the TYPE of function.
// ============================================================
//
// const countArguments = () => {
//   return arguments.length;
// };
//
// console.log(
//   countArguments("a", "b", "c")
// );

// ============================================================
// EXERCISE 34 — ARGUMENTS
//
// Expected:
// [2, 4, 6]
//
// Actual:
// Figure out what prevents this from working.
//
// You should think about:
// - arguments
// - arrays
// - array methods
// ============================================================
//
// function doubleNumbers() {
//   return arguments.map(
//     (number) => number * 2
//   );
// }
//
// console.log(
//   doubleNumbers(1, 2, 3)
// );

// ============================================================
// EXERCISE 35 — ARGUMENTS + NESTED FUNCTION
//
// Expected:
// The inner function should print the arguments
// passed to `outer`.
//
// Actual:
// Decide WHICH arguments object the inner function sees.
//
// Expected output:
// Carlos
// Engineer
// ============================================================
//
// function outer(name, role) {
//   function inner() {
//     console.log(arguments[0]);
//     console.log(arguments[1]);
//   }
//
//   inner();
//
// }
//
// outer("Carlos", "Engineer");

// ============================================================
// EXERCISE 36 — SPREAD
//
// Expected:
//
// updated:
// { name: "Carlos", role: "admin" }
//
// original:
// { name: "Carlos", role: "user" }
//
// Determine whether the original object changes.
// ============================================================
//
// function makeAdmin(user) {
//   const updated = {
//     ...user,
//     role: "admin",
//   };
//
//   return updated;
// }
//
// const user = {
//   name: "Carlos",
//   role: "user",
// };
//
// const updated = makeAdmin(user);
//
// console.log("updated:", updated);
// console.log("original:", user);

// ============================================================
// EXERCISE 37 — SPREAD
//
// Expected:
//
// {
//   name: "Carlos",
//   role: "admin"
// }
//
// Actual:
//
// {
//   name: "Carlos",
//   role: "user"
// }
//
// Why does the order of spread matter?
// ============================================================
//
// const user = {
//   name: "Carlos",
//   role: "user",
// };
//
// const updated = {
//   role: "admin",
//   ...user,
// };
//
// console.log(updated);

// ============================================================
// EXERCISE 38 — REST
//
// Expected:
//
// first = "Carlos"
// remaining = ["Jamie", "Taylor"]
//
// Figure out what the `...remaining` syntax is doing here.
// ============================================================
//
// const candidates = [
//   "Carlos",
//   "Jamie",
//   "Taylor",
// ];
//
// const [
//   first,
//   ...remaining
// ] = candidates;
//
// console.log("first:", first);
// console.log("remaining:", remaining);

// ============================================================
// EXERCISE 39 — SPREAD + SHALLOW COPY
//
// Expected:
// Only `updated` should change.
//
// Actual:
// originalCandidate.skills also changes.
//
// Find the reason.
// ============================================================
//
// const originalCandidate = {
//   name: "Carlos",
//   skills: [
//     "JavaScript",
//     "React",
//   ],
// };
//
// const updated = {
//   ...originalCandidate,
// };
//
// updated.skills.push(
//   "TypeScript"
// );
//
// console.log(
//   "updated:",
//   updated
// );
//
// console.log(
//   "original:",
//   originalCandidate
// );

// ============================================================
// EXERCISE 40 — REST + SPREAD + DATA FLOW
//
// Expected:
//
// updateCandidate(
//   candidate,
//   { role: "admin" },
//   { active: true }
// )
//
// should return:
//
// {
//   id: 1,
//   name: "Carlos",
//   role: "admin",
//   active: true
// }
//
// Original candidate should remain unchanged.
//
// Actual:
// It does not produce the expected final object.
//
// There may be more than one thing worth discussing.
// ============================================================
//
// function updateCandidate(
//   candidate,
//   ...updates
// ) {
//   return {
//     ...updates,
//     ...candidate,
//   };
// }
//
// const candidate = {
//   id: 1,
//   name: "Carlos",
//   role: "user",
//   active: false,
// };
//
// const updatedCandidate =
//   updateCandidate(
//     candidate,
//     { role: "admin" },
//     { active: true }
//   );
//
// console.log(
//   "updated:",
//   updatedCandidate
// );
//
// console.log(
//   "original:",
//   candidate
// );
