// ==========================================
// ЭТАП 1. База данных (15 товаров, 4 категории)
// ==========================================
const products = [
  { id: 1, name: "Ноутбук MacBook Air 13", category: "Электроника", price: 65000, rating: 5, inStock: true },
  { id: 2, name: "Смартфон Samsung Galaxy A36 5G", category: "Электроника", price: 32000, rating: 4, inStock: true },
  { id: 3, name: "Беспроводные наушники Hoco W56", category: "Электроника", price: 7500, rating: 4, inStock: false },
  { id: 4, name: "Умные часы Samsung Galaxy Watch 6", category: "Электроника", price: 12000, rating: 3, inStock: true },
  { id: 5, name: "Кофемашина Jura E8", category: "Бытовая техника", price: 28000, rating: 5, inStock: true },
  { id: 6, name: "Пылесос Dreame R20", category: "Бытовая техника", price: 19500, rating: 4, inStock: true },
  { id: 7, name: "Блендер Kitfort KT-1340", category: "Бытовая техника", price: 4200, rating: 2, inStock: false },
  { id: 8, name: "Микроволновая печь Xiaomi Microwave Oven", category: "Бытовая техника", price: 8900, rating: 4, inStock: true },
  { id: 9, name: "Компьютерное кресло Cougar Armor One", category: "Мебель", price: 15400, rating: 5, inStock: true },
  { id: 10, name: "Письменный стол", category: "Мебель", price: 11200, rating: 4, inStock: true },
  { id: 11, name: "Стеллаж книжный", category: "Мебель", price: 6300, rating: 3, inStock: false },
  { id: 12, name: "Беговые кроссовки", category: "Одежда и обувь", price: 8500, rating: 5, inStock: true },
  { id: 13, name: "Зимняя куртка", category: "Одежда и обувь", price: 14000, rating: 4, inStock: true },
  { id: 14, name: "Рюкзак городской", category: "Одежда и обувь", price: 3800, rating: 4, inStock: true },
  { id: 15, name: "Шарф шерстяной", category: "Одежда и обувь", price: 1500, rating: 1, inStock: false }
];

// ==========================================
// ЭТАП 2. Базовые функции (циклы и switch)
// ==========================================

function logAllProducts(items) {
  for (const item of items) {
    console.log(`${item.name} — ${item.price} руб. — ${item.category}`);
  }
}

function countProducts(items) {
  let total = 0;
  let inStockCount = 0;
  for (let i = 0; i < items.length; i++) {
    total++;
    if (items[i].inStock) {
      inStockCount++;
    }
  }
  return { total, inStockCount };
}

function findProductById(items, id) {
  for (let i = 0; i < items.length; i++) {
    if (items[i].id === id) {
      return items[i];
    }
  }
  return null;
}

function getMinMaxPriceProducts(items) {
  if (items.length === 0) return { min: null, max: null };
  let min = items[0];
  let max = items[0];

  for (const item of items) {
    if (item.price < min.price) min = item;
    if (item.price > max.price) max = item;
  }
  return { min, max };
}

function getRatingDescription(rating) {
  switch (rating) {
    case 1: return "Очень плохой";
    case 2: return "Плохой";
    case 3: return "Средний";
    case 4: return "Хороший";
    case 5: return "Отличный";
    default: return "Нет оценки";
  }
}

// ==========================================
// ЭТАП 3. Встроенные методы массивов
// ==========================================

const filterByCategory = (items, category) => 
  category === "all" ? items : items.filter(item => item.category === category);

const filterByPriceRange = (items, minPrice, maxPrice) => 
  items.filter(item => item.price >= minPrice && item.price <= maxPrice);

const getInStockProducts = (items) => 
  items.filter(item => item.inStock);

const searchByName = (items, query) => 
  items.filter(item => item.name.toLowerCase().includes(query.toLowerCase().trim()));

const findFirstByMinRating = (items, minRating) => 
  items.find(item => item.rating > minRating);

const sortByPrice = (items, direction = "asc") => 
  [...items].sort((a, b) => direction === "asc" ? a.price - b.price : b.price - a.price);

const sortByRating = (items) => 
  [...items].sort((a, b) => b.rating - a.rating);

const sortByName = (items) => 
  [...items].sort((a, b) => a.name.localeCompare(b.name));

const formatProductsToStrings = (items) => 
  items.map(item => `${item.name} — ${item.price} руб.`);

const applyDiscount = (items, discountPercent) => 
  items.map(item => ({
    ...item,
    price: Math.round(item.price * (1 - discountPercent / 100))
  }));

const getTotalPrice = (items) => 
  items.reduce((sum, item) => sum + item.price, 0);

const getAverages = (items) => {
  if (items.length === 0) return { avgPrice: 0, avgRating: 0 };
  const totalPrice = getTotalPrice(items);
  const totalRating = items.reduce((sum, item) => sum + item.rating, 0);
  return {
    avgPrice: Math.round(totalPrice / items.length),
    avgRating: (totalRating / items.length).toFixed(1)
  };
};

const groupByCategory = (items) => 
  items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

// ==========================================
// ЭТАП 4. Комбинированные функции (цепочки)
// ==========================================

const getAvailableByCategorySorted = (items, category) => 
  items
    .filter(item => item.category === category)
    .filter(item => item.inStock)
    .sort((a, b) => a.price - b.price);

const getCategoryShowcase = (items, category, topN = 3) => 
  items
    .filter(item => item.category === category)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, topN)
    .map(item => `${item.name} — ${item.price} руб. — ★${item.rating}`);

function generateCatalogStats(items) {
  const { total, inStockCount } = countProducts(items);
  const totalCost = getTotalPrice(items);
  const { avgPrice } = getAverages(items);
  const { min, max } = getMinMaxPriceProducts(items);
  const categoriesCount = Object.keys(groupByCategory(items)).length;

  return {
    total,
    inStockCount,
    totalCost,
    avgPrice,
    mostExpensive: max ? `${max.name} (${max.price} ₽)` : "—",
    cheapest: min ? `${min.name} (${min.price} ₽)` : "—",
    categoriesCount
  };
}

// ==========================================
// ЭТАП 5. Связь со страницей (кнопки и отрисовка)
// ==========================================

let currentProducts = [...products];

const catalogGrid = document.getElementById("catalog-grid");
const statsContainer = document.getElementById("stats-container");
const searchInput = document.getElementById("search-input");
const categorySelect = document.getElementById("category-select");
const minPriceInput = document.getElementById("min-price");
const maxPriceInput = document.getElementById("max-price");
const discountInput = document.getElementById("discount-input");

function renderCatalog(items) {
  catalogGrid.innerHTML = "";
  if (items.length === 0) {
    catalogGrid.innerHTML = "<p>Товары не найдены.</p>";
    return;
  }

  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <span class="badge">${item.category}</span>
      <h3>${item.name}</h3>
      <p class="price">${item.price.toLocaleString()} руб.</p>
      <p>Рейтинг: ★ ${item.rating} (${getRatingDescription(item.rating)})</p>
      <p class="${item.inStock ? 'in-stock' : 'out-of-stock'}">
        ${item.inStock ? '✔ В наличии' : '✖ Нет в наличии'}
      </p>
    `;
    catalogGrid.appendChild(card);
  });
}

function renderStats(items) {
  const stats = generateCatalogStats(items);
  statsContainer.innerHTML = `
    <div><strong>Всего товаров:</strong> ${stats.total} (в наличии: ${stats.inStockCount})</div>
    <div><strong>Категорий:</strong> ${stats.categoriesCount}</div>
    <div><strong>Общая стоимость:</strong> ${stats.totalCost.toLocaleString()} руб.</div>
    <div><strong>Средняя цена:</strong> ${stats.avgPrice.toLocaleString()} руб.</div>
    <div><strong>Самый дорогой:</strong> ${stats.mostExpensive}</div>
    <div><strong>Самый дешёвый:</strong> ${stats.cheapest}</div>
  `;
}

function updateView(sortedList = null) {
  let result = sortedList || [...currentProducts];
  
  result = searchByName(result, searchInput.value);
  result = filterByCategory(result, categorySelect.value);
  
  const min = Number(minPriceInput.value) || 0;
  const max = Number(maxPriceInput.value) || Infinity;
  result = filterByPriceRange(result, min, max);

  renderCatalog(result);
  renderStats(result);
}

searchInput.addEventListener("input", () => updateView());
categorySelect.addEventListener("change", () => updateView());
minPriceInput.addEventListener("input", () => updateView());
maxPriceInput.addEventListener("input", () => updateView());

document.getElementById("sort-price-asc").addEventListener("click", () => {
  updateView(sortByPrice(currentProducts, "asc"));
});

document.getElementById("sort-price-desc").addEventListener("click", () => {
  updateView(sortByPrice(currentProducts, "desc"));
});

document.getElementById("sort-rating").addEventListener("click", () => {
  updateView(sortByRating(currentProducts));
});

document.getElementById("apply-discount-btn").addEventListener("click", () => {
  const discount = Number(discountInput.value);
  if (discount > 0 && discount < 100) {
    currentProducts = applyDiscount(products, discount);
    updateView();
  }
});

document.getElementById("reset-btn").addEventListener("click", () => {
  currentProducts = [...products];
  searchInput.value = "";
  categorySelect.value = "all";
  minPriceInput.value = "";
  maxPriceInput.value = "";
  discountInput.value = "";
  updateView();
});

// Запуск при открытии страницы
logAllProducts(products);
updateView();