const form = document.querySelector("form");
console.log(form);
const fnameById = document.getElementById("fname");
const lnameById = document.getElementById("lname");
console.log(fnameById, lnameById);
const fnameByName = document.getElementsByName("firstname")[0];
const lnameByName = document.getElementsByName("lastname")[0];
console.log(fnameByName, lnameByName);
const usersAnswerList = document.querySelector(".usersAnswer");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const firstName = fnameById.value.trim();
  const lastName = lnameById.value.trim();
  if (firstName === "" || lastName === "") {
    return;
  }
  usersAnswerList.innerHTML = "";
  const firstLi = document.createElement("li");
  firstLi.textContent = firstName;
  const lastLi = document.createElement("li");
  lastLi.textContent = lastName;
  usersAnswerList.appendChild(firstLi);
  usersAnswerList.appendChild(lastLi);
});