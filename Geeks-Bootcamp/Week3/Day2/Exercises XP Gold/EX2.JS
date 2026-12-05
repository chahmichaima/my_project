const colorSelect = document.getElementById("colorSelect");
const removeBtn = document.querySelector('input[type="button"]');
function removecolor() {
  const selectedIndex = colorSelect.selectedIndex;
  if (selectedIndex !== -1) {
    colorSelect.remove(selectedIndex);
  }
}
removeBtn.addEventListener("click", removecolor);