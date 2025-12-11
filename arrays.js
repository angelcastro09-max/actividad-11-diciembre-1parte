export const unique = xs => [...new Set(xs)];

export const chunk = (xs, size = 2) => {
  if (size <= 0) throw new Error("chunk: size>0");
  const out = [];
  for (let i = 0; i < xs.length; i += size) {
    out.push(xs.slice(i, i + size));
  }
  return out;
};


export const groupBy = (xs, keyFn) =>
  xs.reduce((acc, x) => {
    const k = keyFn(x);
    (acc[k] ??= []).push(x);
    return acc;
  }, {});