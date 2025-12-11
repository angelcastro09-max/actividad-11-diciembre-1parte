// playground.js
// Pruebas manuales para la librería de mini-utilidades

import { M, S, A, D } from "./index.js";

console.log("=== MATH ===");
console.log("sum(2, 3) =", M.sum(2, 3)); // 5
console.log("avg([2, 4, 6]) =", M.avg([2, 4, 6])); // 4
console.log("avg([]) =", M.avg([])); // 0
console.log("clamp(12, 0, 10) =", M.clamp(12, 0, 10)); // 10
console.log("ratio(25, 100) =", M.ratio(25, 100)); // 0.25
console.log("ratio(10, 0) =", M.ratio(10, 0)); // 0

console.log("\n=== STRINGS ===");
console.log('compact("   hola   mundo   ") =', S.compact("   hola   mundo   ")); // "hola mundo"
console.log('title("hola mundo") =', S.title("hola mundo")); // "Hola Mundo"
console.log('slug("¡Hola Mundo 2025!") =', S.slug("¡Hola Mundo 2025!")); // "hola-mundo-2025"
console.log('slug("   texto raro ### ") =', S.slug("   texto raro ### ")); // "texto-raro"

console.log("\n=== ARRAYS ===");
console.log("unique([1, 2, 2, 3]) =", A.unique([1, 2, 2, 3])); // [1, 2, 3]
console.log("chunk([1, 2, 3, 4, 5], 2) =", A.chunk([1, 2, 3, 4, 5], 2)); // [[1,2],[3,4],[5]]
console.log("chunk([], 3) =", A.chunk([], 3)); // []
console.log(
  "groupBy([{t:'a'},{t:'b'},{t:'a'}], x => x.t) =",
  A.groupBy([{ t: "a" }, { t: "b" }, { t: "a" }], x => x.t)
); // { a: [...], b: [...] }

console.log("\n=== DATES ===");
console.log("ymd() =", D.ymd()); // Fecha actual en formato YYYY-MM-DD
console.log("ymd(new Date('2025-01-02')) =", D.ymd(new Date("2025-01-02"))); // "2025-01-02"
console.log("ymd(1735776000000) =", D.ymd(1735776000000)); // timestamp → "2024-12-31"