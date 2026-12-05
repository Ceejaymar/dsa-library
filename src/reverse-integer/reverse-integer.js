export function reverseInteger(int) {
  const stringInt = int.toString().split("").reverse().join("");

  if (int < 0) {
    return parseInt(stringInt) * -1;
  }

  return parseInt(stringInt);
}
