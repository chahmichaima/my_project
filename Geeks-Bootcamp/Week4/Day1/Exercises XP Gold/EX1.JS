const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise((resolve, reject) => {
  setTimeout(resolve, 3000, 'foo');
});
function resolveAllPromises(promises) {
  return Promise.all(promises)
    .then((values) => {
      return values;
    })
    .catch((error) => {
      console.error("One of the promises rejected:", error);
      throw error;
    });
}
resolveAllPromises([promise1, promise2, promise3]).then((result) => {
  console.log(result); 
});
