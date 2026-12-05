const resolvedThree = Promise.resolve(3);
resolvedThree.then((value) => console.log(value)); 
const rejectedBoo = Promise.reject("Boo!");
rejectedBoo.catch((error) => console.log(error)); 