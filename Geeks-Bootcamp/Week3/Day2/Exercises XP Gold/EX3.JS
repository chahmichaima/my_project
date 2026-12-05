let shoppingList = [];
const root = document.getElementById("root");
const form = document.createElement("form");
const input = document.createElement("input");
input.type = "text";
input.placeholder = "Type item to buy...";
const addButton = document.createElement("button");
addButton.type = "button";
addButton.textContent = "AddItem";
form.appendChild(input);
form.appendChild(addButton);
root.appendChild(form);
const clearButton = document.createElement("button");
clearButton.type = "button";
clearButton.textContent = "ClearAll";
root.appendChild(clearButton);
const listElement = document.createElement("ul");
root.appendChild(listElement);
function renderList() {
  listElement.innerHTML = "";
  for (const item of shoppingList) {
    const li = document.createElement("li");
    li.textContent = item;
    listElement.appendChild(li);
  }
}
function addItem() {
  const value = input.value.trim();
  if (value === "") {
    return;
  }
  shoppingList.push(value);
  input.value = "";
  renderList();
}
function clearAll() {
  shoppingList = [];
  renderList();
}
addButton.addEventListener("click", addItem);
clearButton.addEventListener("click", clearAll);