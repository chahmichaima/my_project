const container = document.getElementById("container");
console.log(container);
const lists = document.querySelectorAll("ul.list");
const firstList = lists[0];
const secondList = lists[1];
firstList.children[1].textContent = "Richard";
secondList.children[1].remove();
const myName = "YourName";
for (const ul of lists) {
  ul.firstElementChild.textContent = myName;
}
for (const ul of lists) {
  ul.classList.add("student_list");
}
firstList.classList.add("university", "attendance");
container.style.backgroundColor = "lightblue";
container.style.padding = "10px";
for (const li of document.querySelectorAll("li")) {
  if (li.textContent.trim() === "Dan") {
    li.style.display = "none";
  }
}
for (const li of document.querySelectorAll("li")) {
  if (li.textContent.trim() === "Richard") {
    li.style.border = "1px solid black";
  }
}
document.body.style.fontSize = "18px";
if (container.style.backgroundColor === "lightblue") {
  const x = firstList.children[0].textContent.trim();
  const y = firstList.children[1].textContent.trim();
  alert(`Hello ${x} and ${y}`);
}