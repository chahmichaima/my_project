let allBoldItems;
const paragraph = document.querySelector("p");
function getBoldItems() {
  allBoldItems = paragraph.querySelectorAll("strong");
}
function highlight() {
  for (const item of allBoldItems) {
    item.style.color = "blue";
  }
}
function returnItemsToDefault() {
  for (const item of allBoldItems) {
    item.style.color = "black";
  }
}
getBoldItems();
paragraph.addEventListener("mouseover", highlight);
paragraph.addEventListener("mouseout", returnItemsToDefault);