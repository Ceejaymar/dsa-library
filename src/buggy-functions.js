// @ts-nocheck
/* eslint-disable */

/*
JavaScript Debugging Practice

HOW TO USE:
1. Keep all exercises commented out.
2. Uncomment ONE exercise at a time.
3. Before running it:
   - Explain what the function is supposed to do.
   - Predict what it will actually do.
   - Identify the bug.
   - Explain WHY it is happening.
   - Make the smallest reasonable fix.
4. Run the file and verify your solution.
5. Re-comment the exercise and move to the next one.

For an even more interview-like experience:
DO NOT run the code until you've formed a hypothesis.
*/

// ============================================================
// EXERCISE 1
// Expected: ["Carlos", "Jamie"]
// Actual: []
// ============================================================

// function getActiveUsers(users) {
//   return users.filter((user) => user.active);
// }

// const users = [
//   { name: "Carlos", active: true },
//   { name: "Sam", active: false },
//   { name: "Jamie", active: true },
// ];

// console.log(getActiveUsers(users));

// ============================================================
// EXERCISE 2
// Expected: ""
// Actual: "Anonymous"
// ============================================================

// function getDisplayName(user) {
//   return user.name ?? "Anonymous";
// }

// console.log(getDisplayName({ name: "" }));

// ============================================================
// EXERCISE 3
// Expected: [2, 4, 10, 30]
// ============================================================

// function sortScores(scores) {
//   return scores.sort((a, b) => a > b);
// }

// console.log(sortScores([10, 2, 30, 4]));

// ============================================================
// EXERCISE 4
//
// Expected:
// admin.role === "admin"
// originalUser.role === "user"
//
// Actual:
// originalUser is changed too.
// ============================================================

// function makeAdmin(user) {
//   const updatedUser = { ...user };

//   updatedUser.role = "admin";

//   return updatedUser;
// }

// const originalUser = {
//   name: "Carlos",
//   role: "user",
// };

// const admin = makeAdmin(originalUser);

// console.log("admin:", admin);
// console.log("original:", originalUser);

// ============================================================
// EXERCISE 5
// Expected: ["Carlos", "Jamie"]
// Actual: [undefined, undefined]
// ============================================================

// function getNames(users) {
//   return users.map((user) => user.name);
// }

// const users = [{ name: "Carlos" }, { name: "Jamie" }];

// console.log(getNames(users));

// ============================================================
// EXERCISE 6
//
// Expected:
// { id: 0, name: "Alex" }
//
// Actual:
// null
// ============================================================

// function getCandidateById(candidates, id) {
//   const candidate = candidates.find((candidate) => candidate.id === id);

//   if (!candidate) {
//     return null;
//   }

//   return candidate;
// }

// const candidates = [
//   { id: 0, name: "Alex" },
//   { id: 1, name: "Carlos" },
// ];

// console.log(getCandidateById(candidates, 0));

// ============================================================
// EXERCISE 7
//
// Expected:
// returned copy has "Carlos"
// original array remains unchanged
//
// Actual:
// original user is changed too.
// ============================================================

// function renameFirstUser(users) {
//   const copy = [...users];

//   copy[0] = { ...copy[0], name: "Carlos" };

//   return copy;
// }

// const users = [{ name: "Chris" }, { name: "Taylor" }];

// const updatedUsers = renameFirstUser(users);

// console.log("updated:", updatedUsers);
// console.log("original:", users);

// ============================================================
// EXERCISE 8
// Expected: 60
// ============================================================

// function calculateTotal(prices) {
//   return prices.reduce((total, price) => {
//     return total + price;
//   }, 0);
// }

// console.log(calculateTotal([10, 20, 30]));

// ============================================================
// EXERCISE 9
// Expected: true
// Actual: false
//
// Assume roles coming from the API are always lowercase.
// ============================================================

// function isRecruiter(user) {
//   return user.role === "Recruiter".toLowerCase();
// }

// console.log(
//   isRecruiter({
//     role: "recruiter",
//   }),
// );

// ============================================================
// EXERCISE 10
//
// Expected:
// [
//   { id: 1, name: "Carlos" },
//   { id: 3, name: "Taylor" }
// ]
//
// Actual:
// Candidate 2 remains.
// ============================================================

// function removeCandidate(candidates, id) {
//   const returned = candidates.filter((candidate) => candidate.id !== id);

//   return returned;
// }

// const candidates = [
//   { id: 1, name: "Carlos" },
//   { id: 2, name: "Jamie" },
//   { id: 3, name: "Taylor" },
// ];

// console.log(removeCandidate(candidates, 2));

// ============================================================
// EXERCISE 11
//
// Expected:
// [
//   { id: 1 },
//   { id: 2 },
//   { id: 3 }
// ]
//
// Actual:
// Array containing Promises.
// ============================================================

// async function fetchUser(id) {
//   return { id };
// }

// async function getUsers(ids) {
//   return Promise.all(ids.map((id) => fetchUser(id)));
// }

// getUsers([1, 2, 3]).then((users) => {
//   console.log(users);
// });

// ============================================================
// EXERCISE 12
//
// Expected:
// Function waits for every status and then returns:
//
// ["active", "active", "active"]
//
// Actual:
// []
// ============================================================

// async function fetchStatus(id) {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("active");
//     }, 100);
//   });
// }

// async function getCandidateStatuses(candidates) {
//   // const statuses = [];

//   // candidates.forEach(async (candidate) => {
//   //   const status = await fetchStatus(candidate.id);

//   //   statuses.push(status);
//   // });

//   const statuses = await Promise.all(
//     candidates.map((candidate) => fetchStatus(candidate.id)),
//   );

//   return statuses;
// }

// const candidates = [{ id: 1 }, { id: 2 }, { id: 3 }];

// getCandidateStatuses(candidates).then((statuses) => {
//   console.log(statuses);
// });

// ============================================================
// EXERCISE 13
//
// Expected:
// {
//   frontend: 2,
//   backend: 1
// }
//
// Actual:
// {
//   frontend: NaN,
//   backend: NaN
// }
// ============================================================

// function incrementCounts(categories) {
//   const counts = {};

//   categories.forEach((category) => {
//     counts[category] = (counts[category] ?? 0) + 1;
//   });

//   return counts;
// }

// console.log(incrementCounts(["frontend", "backend", "frontend"]));

// ============================================================
// EXERCISE 14
//
// Expected: 0
// Actual: -1
// ============================================================

// function getCandidateIndex(candidates, name) {
//   const index = candidates.findIndex((candidate) => candidate.name === name);

//   if (index === -1) {
//     return -1;
//   }

//   return index;
// }

// const candidates = [{ name: "Carlos" }, { name: "Jamie" }];

// console.log(getCandidateIndex(candidates, "Carlos"));

// ============================================================
// EXERCISE 15
//
// Expected:
// [12, 15, 20]
//
// Actual:
// Unexpected values.
// ============================================================

// function normalizeIds(ids) {
//   return ids.map((id) => parseInt(id));
// }

// console.log(normalizeIds(["12", "15", "20"]));

// ============================================================
// EXERCISE 16
//
// Expected:
// [
//   { selected: true },
//   { selected: false },
//   { selected: false }
// ]
//
// Actual:
// All three rows become selected.
// ============================================================

// function createRows(count) {
//   return new Array(count).fill(null).map(() => ({
//     selected: false,
//   }));
// }

// const rows = createRows(3);

// rows[0].selected = true;

// console.log(rows);

// ============================================================
// EXERCISE 17
//
// Expected:
// 0
// 1
// 2
//
// Actual:
// 3
// 3
// 3
// ============================================================

// function scheduleLogs() {
//   for (let i = 0; i < 3; i++) {
//     setTimeout(() => {
//       console.log(i);
//     }, 100);
//   }
// }

// scheduleLogs();

// ============================================================
// EXERCISE 18
//
// Expected:
// updated.notifications.email === false
// settings.notifications.email === true
//
// Actual:
// Both are false.
// ============================================================

// function updateSettings(settings) {
//   const updated = {
//     ...settings,
//     notifications: { ...settings.notifications },
//   };

//   updated.notifications.email = false;

//   return updated;
// }

// const settings = {
//   theme: "dark",

//   notifications: {
//     email: true,
//     sms: true,
//   },
// };

// const updatedSettings = updateSettings(settings);

// console.log("updated:", updatedSettings);
// console.log("original:", settings);

// ============================================================
// EXERCISE 19
//
// Expected:
// Failure gets caught and null is returned.
//
// Actual:
// Promise rejection escapes the catch block.
// ============================================================

// function fetchCandidate(id) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       reject(new Error("Network error"));
//     }, 100);
//   });
// }

// async function loadCandidate(id) {
//   try {
//     return await fetchCandidate(id).then((candidate) => {
//       return candidate;
//     });
//   } catch (error) {
//     console.error("Failed to load candidate");

//     return null;
//   }
// }

// loadCandidate(123)
//   .then((candidate) => {
//     console.log(candidate);
//   })
//   .catch((error) => {
//     console.log("Error escaped loadCandidate:", error.message);
//   });

// ============================================================
// EXERCISE 20
//
// Expected:
// [
//   { id: 1, name: "Carlos" },
//   { id: 2, name: "Jamie" }
// ]
//
// Actual:
// All three remain.
// ============================================================

// function getUniqueCandidates(candidates) {
//   // return [...new Set(candidates)];

//   return [
//     ...new Map(
//       candidates.map((candidate) => [candidate.id, candidate]),
//     ).values(),
//   ];
// }

// const candidates = [
//   { id: 1, name: "Carlos" },
//   { id: 1, name: "Carlos" },
//   { id: 2, name: "Jamie" },
// ];

// console.log(getUniqueCandidates(candidates));

// ============================================================
// EXERCISE 21
//
// User searches:
//
// "app"
// then immediately
// "apple"
//
// "app" request takes 2000ms
// "apple" request takes 500ms
//
// Expected:
// UI ends showing APPLE results.
//
// Actual:
// UI sometimes ends showing APP results.
//
// Think about:
// - What sequence of events occurs?
// - Why is this nondeterministic in real applications?
// - How would you prevent stale results?
// ============================================================

// function searchCandidates(query) {
//   const delay = query === "app" ? 2000 : 500;

//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve([`Result for "${query}"`]);
//     }, delay);
//   });
// }

// function renderResults(results) {
//   console.log("Rendering:", results);
// }

// let latestQuery;

// async function handleSearch(query) {
//   latestQuery = query;

//   const results = await searchCandidates(query);

//   if (query !== latestQuery) {
//     return;
//   }

//   renderResults(results);
// }

// handleSearch("app");
// handleSearch("apple");

// ============================================================
// EXERCISE 22
//
// Expected:
// Previous state is not modified.
//
// Actual:
// Object inside previous state changes too.
// ============================================================

// function updateCandidateStatus(candidates, id, status) {
//   const nextCandidates = structuredClone(candidates);

//   const candidate = nextCandidates.find((candidate) => candidate.id === id);

//   candidate.status = status;

//   return nextCandidates;
// }

// const candidates = [
//   {
//     id: 1,
//     name: "Carlos",
//     status: "new",
//   },
//   {
//     id: 2,
//     name: "Jamie",
//     status: "new",
//   },
// ];

// const updatedCandidates = updateCandidateStatus(candidates, 1, "interview");

// console.log("updated:", updatedCandidates);

// console.log("original:", candidates);

// ============================================================
// EXERCISE 23
//
// Expected:
// A 404 response is treated as a failure.
//
// Actual:
// fetch resolves successfully and code attempts
// to use the response as though request succeeded.
// ============================================================

// global.fetch = async function () {
//   return {
//     ok: false,
//     status: 404,

//     async json() {
//       return {
//         error: "Candidate not found",
//       };
//     },
//   };
// };

// async function loadCandidate(id) {
//   try {
//     const response = await fetch(`/api/candidates/${id}`);

//     if (!response.ok) {
//       throw new Error(`Request failed: ${response.status}`);
//     }

//     const candidate = await response.json();

//     return candidate;
//   } catch (error) {
//     return null;
//   }
// }

// loadCandidate(123).then((candidate) => {
//   console.log(candidate);
// });

// ============================================================
// EXERCISE 24
//
// Expected:
// {
//   valid: true
// }
//
// Actual:
// {
//   valid: false,
//   error: "Missing fields"
// }
//
// 0 is a valid value for yearsExperience.
// ============================================================

// function validateCandidate(candidate) {
//   if (!candidate.name ?? !candidate.yearsExperience) {
//     return {
//       valid: false,
//       error: "Missing fields",
//     };
//   }

//   return {
//     valid: true,
//   };
// }

// console.log(
//   validateCandidate({
//     name: "Carlos",
//     yearsExperience: 0,
//   }),
// );

// ============================================================
// EXERCISE 25
//
// REALISTIC MULTI-BUG EXERCISE
//
// Requirements:
//
// 1. Load candidates.
// 2. Keep only active candidates.
// 3. Sort by score, highest first.
// 4. Return their names.
// 5. Do NOT mutate the API response.
//
// Expected:
//
// ["Taylor", "Carlos"]
//
// There is more than one thing worth discussing.
// ============================================================

async function fetchCandidates() {
  return [
    {
      id: 1,
      name: "Carlos",
      active: true,
      score: 85,
    },
    {
      id: 2,
      name: "Jamie",
      active: false,
      score: 95,
    },
    {
      id: 3,
      name: "Taylor",
      active: true,
      score: 92,
    },
  ];
}

async function getTopCandidates() {
  const candidates = await fetchCandidates();

  const activeCandidates = candidates.filter((candidate) => candidate.active);

  activeCandidates.sort((a, b) => {
    return a.score < b.score;
  });

  const names = activeCandidates.map((candidate) => {
    candidate.reviewed = true;

    return candidate.name;
  });

  return names;
}

getTopCandidates().then((names) => {
  console.log(names);
});
