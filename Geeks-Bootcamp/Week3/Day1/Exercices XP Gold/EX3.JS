function swapCase(str) {
  let result = "";
  for (const char of str) {
    if (char === char.toUpperCase() && char !== char.toLowerCase()) {
      result += char.toLowerCase();
    } else if (char === char.toLowerCase() && char !== char.toUpperCase()) {
      result += char.toUpperCase();
    } else {
      result += char;
    }
  }
  return result;
}
console.log(swapCase("The Quick Brown Fox")); 