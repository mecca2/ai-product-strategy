export function addDays(d: Date, n: number) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

/** The coming Friday (today if today is Friday). */
export function nextFriday(from = new Date()) {
  return addDays(from, (5 - from.getDay() + 7) % 7);
}

export function toISO(d: Date) {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
