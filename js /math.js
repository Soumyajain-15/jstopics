
export const add = (a, b) => a + b;
export const sub = (a, b) => a - b;

// default export
export default function multiply(a, b) {
  return a * b;
}
function sum(...nums) {
  return nums.reduce((a, b) => a + b);
}

console.log(sum(1, 2, 3, 4));
