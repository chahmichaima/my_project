const STORAGE_KEYS = {
  FAVORITES: "shaylux_favorites_v1",
  THEME: "shaylux_theme_v1"
};
let items = [...catalogItems];
let activeCategory = "All";
let searchQuery = "";
let sortBy = "default";
let favorites = loadFavorites();
const cardsGrid = document.getElementById("cards-grid");
const emptyState = document.getElementById("empty-state");
const resetFiltersBtn = document.getElementById("reset-filters-btn");
const searchInput = document.getElementById("search-input");
const categoryButtons = document.querySelectorAll(".filter-btn");
const sortSelect = document.getElementById("sort-select");
const themeToggle = document.getElementById("theme-toggle");
const addItemForm = document.getElementById("add-item-form");
const itemTitleInput = document.getElementById("item-title");
const itemCategoryInput = document.getElementById("item-category");
const itemPriceInput = document.getElementById("item-price");
const itemImageInput = document.getElementById("item-image");
const itemShortInput = document.getElementById("item-short");
const itemDetailsInput = document.getElementById("item-details");
const modal = document.getElementById("detail-modal");
const modalBackdrop = document.getElementById("modal-backdrop");
const modalClose = document.getElementById("modal-close");
const modalImage = document.getElementById("modal-image");
const modalCategory = document.getElementById("modal-category");
const modalTitle = document.getElementById("modal-title");
const modalMetric = document.getElementById("modal-metric");
const modalDetails = document.getElementById("modal-details");
function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.FAVORITES));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}
function saveFavorites() {
  localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
}
function toggleFavorite(itemId) {
  if (favorites.includes(itemId)) {
    favorites = favorites.filter((id) => id !== itemId);
  } else {
    favorites.push(itemId);
  }
  saveFavorites();
  updateView();
}
function getFilteredAndSortedItems() {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filtered = items.filter((item) => {
    const matchesCategory =
      activeCategory === "All" ||
      (activeCategory === "Favorites"
        ? favorites.includes(item.id)
        : item.category === activeCategory);
    const matchesSearch =
      normalizedQuery === "" ||
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.shortDescription.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });
  const sorted = [...filtered];
  if (sortBy === "title-asc") {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortBy === "title-desc") {
    sorted.sort((a, b) => b.title.localeCompare(a.title));
  } else if (sortBy === "price-high") {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sortBy === "price-low") {
    sorted.sort((a, b) => a.price - b.price);
  }

  return sorted;
}
function renderItems(data) {
  cardsGrid.innerHTML = "";
  if (data.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }
  emptyState.classList.add("hidden");
  for (const item of data) {
    const article = document.createElement("article");
    article.className = "card";
    const img = document.createElement("img");
    img.className = "card-image";
    img.src = item.image || FALLBACK_IMAGE;
    img.alt = item.title;
    img.addEventListener("error", () => {
      img.src = FALLBACK_IMAGE;
    });
    const body = document.createElement("div");
    body.className = "card-body";
    const topRow = document.createElement("div");
    topRow.className = "card-top";
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = item.category;
    const favBtn = document.createElement("button");
    favBtn.type = "button";
    const isFav = favorites.includes(item.id);
    favBtn.className = `fav-btn ${isFav ? "active" : ""}`;
    favBtn.textContent = isFav ? "♥" : "♡";
    favBtn.setAttribute("aria-label", `Toggle favorite for ${item.title}`);
    favBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleFavorite(item.id);
    });
    topRow.appendChild(badge);
    topRow.appendChild(favBtn);
    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = item.title;
    const metric = document.createElement("p");
    metric.className = "metric";
    metric.textContent = item.metric;
    const desc = document.createElement("p");
    desc.className = "card-desc";
    desc.textContent = item.shortDescription;
    body.appendChild(topRow);
    body.appendChild(title);
    body.appendChild(metric);
    body.appendChild(desc);
    article.appendChild(img);
    article.appendChild(body);
    article.addEventListener("click", () => openModal(item));
    cardsGrid.appendChild(article);
  }
}
function updateView() {
  const visibleItems = getFilteredAndSortedItems();
  renderItems(visibleItems);
}
function openModal(item) {
  modalImage.src = item.image || FALLBACK_IMAGE;
  modalImage.alt = item.title;
  modalCategory.textContent = item.category;
  modalTitle.textContent = item.title;
  modalMetric.textContent = item.metric;
  modalDetails.textContent = item.fullDetails;
  modal.classList.remove("hidden");
}
function closeModal() {
  modal.classList.add("hidden");
}
searchInput.addEventListener("input", (event) => {
  searchQuery = event.target.value;
  updateView();
});
categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    updateView();
  });
});
sortSelect.addEventListener("change", (event) => {
  sortBy = event.target.value;
  updateView();
});
resetFiltersBtn.addEventListener("click", () => {
  activeCategory = "All";
  searchQuery = "";
  sortBy = "default";
  searchInput.value = "";
  sortSelect.value = "default";
  categoryButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === "All");
  });
  updateView();
});
addItemForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = itemTitleInput.value.trim();
  const category = itemCategoryInput.value;
  const price = Number(itemPriceInput.value);
  const imageUrl = itemImageInput.value.trim();
  const shortDescription = itemShortInput.value.trim();
  const fullDetails = itemDetailsInput.value.trim();
  if (!title || Number.isNaN(price) || price <= 0 || !shortDescription || !fullDetails) {
    return;
  }
  const newItem = {
    id: Date.now(),
    title,
    category,
    image: imageUrl || FALLBACK_IMAGE,
    price,
    metric: `${price} MAD · New addition`,
    shortDescription,
    fullDetails
  };
  items = [newItem, ...items];
  addItemForm.reset();
  updateView();
});
function applyTheme(theme) {
  const isLight = theme === "light";
  document.body.classList.toggle("light-theme", isLight);
  themeToggle.textContent = isLight ? "Dark Mode" : "Light Mode";
  localStorage.setItem(STORAGE_KEYS.THEME, isLight ? "light" : "dark");
}
themeToggle.addEventListener("click", () => {
  const currentIsLight = document.body.classList.contains("light-theme");
  applyTheme(currentIsLight ? "dark" : "light");
});
modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});
applyTheme(localStorage.getItem(STORAGE_KEYS.THEME) || "dark");
updateView();