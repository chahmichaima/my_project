const select = document.getElementById("genres");
const display = document.getElementById("selectedValue");
console.log("Initial selected value:", select.value);
display.textContent = `Selected genre: ${select.value}`;
const classicOption = document.createElement("option");
classicOption.value = "classic";
classicOption.textContent = "Classic";
select.appendChild(classicOption);
classicOption.selected = true;
console.log("Updated selected value:", select.value);
display.textContent = `Selected genre: ${select.value}`;
select.addEventListener("change", () => {
  display.textContent = `Selected genre: ${select.value}`;
  console.log("Changed selected value:", select.value);
});