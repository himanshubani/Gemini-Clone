export const uid = (p = "") =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}-${p}`;
export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
