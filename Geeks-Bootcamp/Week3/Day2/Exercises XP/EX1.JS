const article = document.querySelector("article");
const h1 = article.firstElementChild;
console.log(h1);
const paragraphs = article.querySelectorAll("p");
const lastParagraph = paragraphs[paragraphs.length - 1];
article.removeChild(lastParagraph);
const h2 = article.querySelector("h2");
h2.addEventListener("click", () => {
  h2.style.backgroundColor = "red";
});
const h3 = article.querySelector("h3");
h3.addEventListener("click", () => {
  h3.style.display = "none";
});
const boldBtn = document.getElementById("boldBtn");
boldBtn.addEventListener("click", () => {
  const currentParagraphs = article.querySelectorAll("p");
  for (const p of currentParagraphs) {
    p.style.fontWeight = "bold";
  }
});
h1.addEventListener("mouseover", () => {
  const randomSize = Math.floor(Math.random() * 101);
  h1.style.fontSize = `${randomSize}px`;
});
const secondParagraph = paragraphs[1];
secondParagraph.addEventListener("mouseover", () => {
  secondParagraph.classList.add("fade-out");
});