function generateOddSeries(a) {
  //non-positive inputs produce an empty line
  if (a <= 0) return "";

  // If 'a' is even, use previous odd; else keep 'a'
  const count = (a % 2 === 0) ? a - 1 : a;

  const out = [];
  for (let i = 0; i < count; i++) {
    out.push(2 * i + 1);
  }

  // Return as comma-separated string
  return out.join(", ");
}
const x = 6;
for (let a = 1; a <= x; a++) {
  console.log(`Input a = ${a},=> ${generateOddSeries(a)}`);
}
