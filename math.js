// math.js
/** Suma segura sobre números */
export const sum = (a, b) => {
  if (Number.isNaN(a) || Number.isNaN(b)) throw new Error("sum: NaN");
  return a + b;
};

/** Promedio robusto (array vacío -> 0) */
export const avg = xs => {
  if (!Array.isArray(xs)) throw new Error("avg: xs debe ser array");
  return xs.length ? xs.reduce((a, n) => a + n, 0) / xs.length : 0;
};

/** Clamp: limita n entre [min, max] */
export const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

/** Porcentaje (0..1) de n respecto a total (total>0) */
export const ratio = (n, total) => {
  if (total <= 0) return 0;
  return n / total;
};