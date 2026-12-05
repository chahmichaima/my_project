const container = document.getElementById("container");
const clearBtn = document.getElementById("clear");
const intervalId = setInterval(() => {
  const currentParagraphs = container.querySelectorAll("p").length;
  if (currentParagraphs >= 5) {
    clearInterval(intervalId);
    return;
  }
  const p = document.createElement("p");
  p.textContent = "Hello World";
  container.appendChild(p);
  if (container.querySelectorAll("p").length >= 5) {
    clearInterval(intervalId);
  }
}, 2000);
clearBtn.addEventListener("click", () => {
  clearInterval(intervalId);
});