function biggestNumberInArray(arrayNumber) {
  let biggest = 0;
  for (const item of arrayNumber) {
    if (typeof item === "number" && !Number.isNaN(item) && item > biggest) {
      biggest = item;
    }
  }
  return biggest;
}
const array = [-1, 0, 3, 100, 99, 2, 99];
const array2 = ["a", 3, 4, 2];
const array3 = [];
console.log(biggestNumberInArray(array));  
console.log(biggestNumberInArray(array2)); 
console.log(biggestNumberInArray(array3)); 