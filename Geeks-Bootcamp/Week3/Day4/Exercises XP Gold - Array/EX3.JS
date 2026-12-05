const arrayNum = [1, 2, 4, 5, 8, 9];
const newArray = arrayNum.map((num, i) => {
    console.log(num, i);
    alert(num);
    return num * 2;
});
// Answer: i represents the index of the current element in arrayNum.
// During the loop, i takes the values: 0, 1, 2, 3, 4, 5.