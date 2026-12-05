function makeAllCaps(words) {
  return new Promise((resolve, reject) => {
    const allStrings = words.every((word) => typeof word === "string");

    if (allStrings) {
      resolve(words.map((word) => word.toUpperCase()));
    } else {
      reject("Error: All elements in the array must be strings.");
    }
  });
}
function sortWords(words) {
  return new Promise((resolve, reject) => {
    if (words.length > 4) {
      resolve([...words].sort());
    } else {
      reject("Error: Array length must be greater than 4.");
    }
  });
}
makeAllCaps([1, "pear", "banana"])
  .then((arr) => sortWords(arr))
  .then((result) => console.log("Test 1:", result))
  .catch((error) => console.log("Test 1 error:", error));
makeAllCaps(["apple", "pear", "banana"])
  .then((arr) => sortWords(arr))
  .then((result) => console.log("Test 2:", result))
  .catch((error) => console.log("Test 2 error:", error));
makeAllCaps(["apple", "pear", "banana", "melon", "kiwi"])
  .then((arr) => sortWords(arr))
  .then((result) => console.log("Test 3:", result))
  .catch((error) => console.log("Test 3 error:", error));