const allBooks = [
  {
    title: "The Subtle Art of Not Giving a F*ck",
    author: "Mark Manson",
    image: "https://images-na.ssl-images-amazon.com/images/I/71t4GI+YoUL.jpg",
    alreadyRead: true,
  },
  {
    title: "The 48 Laws of Power",
    author: "Robert Greene",
    image: "https://images-na.ssl-images-amazon.com/images/I/71aG+xDKSYL.jpg",
    alreadyRead: false,
  },
];
const listBooksSection = document.querySelector(".listBooks");
for (const book of allBooks) {
  const bookDiv = document.createElement("div");
  const details = document.createElement("p");
  details.textContent = `${book.title} written by ${book.author}`;
  if (book.alreadyRead) {
    details.style.color = "red";
  }
  const img = document.createElement("img");
  img.src = book.image;
  img.alt = `${book.title} cover`;
  img.style.width = "100px";
  bookDiv.appendChild(details);
  bookDiv.appendChild(img);
  listBooksSection.appendChild(bookDiv);
}