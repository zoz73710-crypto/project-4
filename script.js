/* =========================================================
   FORMA — Modern Furniture & Interior  |  script.js  (Vanilla JavaScript)
   Features: search, register/login/logout, favorites,
   add/remove cart, quantity +/-, totals, cart dropdown.
   Data is saved in the browser with localStorage.
   ========================================================= */

// ---------- 1. PRODUCT DATA ----------
const products = [
  { id: 1,  name: "Modern Sofa",         price: 750, category: "Living Room", icon: "sofa",   image: "assets/images/sofa-haven.svg" },
  { id: 2,  name: "Comfort Chair",       price: 320, category: "Bedroom",     icon: "chair",  image: "assets/images/chair-lounge.svg" },
  { id: 3,  name: "Wooden Coffee Table", price: 280, category: "Living Room", icon: "table",  image: "assets/images/table-coffee.svg" },
  { id: 4,  name: "Arc Floor Lamp",      price: 210, category: "Lighting",    icon: "lamp",   image: "assets/images/lamp-arc.svg" },
  { id: 5,  name: "Platform Bed",        price: 980, category: "Bedroom",     icon: "bed",    image: "assets/images/bed-platform.svg" },
  { id: 6,  name: "Ceramic Vase",        price: 65,  category: "Home Decor",  icon: "vase",   image: "assets/images/decor-vase.svg" },
  { id: 7,  name: "Arch Loveseat",       price: 590, category: "Living Room", icon: "sofa",   image: "assets/images/sofa-arch.svg" },
  { id: 8,  name: "Dining Chair",        price: 149, category: "Dining Room", icon: "chair",  image: "assets/images/chair-oslo.svg" },
  { id: 9,  name: "Oak Coffee Table",    price: 240, category: "Living Room", icon: "table",  image: "assets/images/table-dining.svg" },
  { id: 10, name: "Dome Pendant Lamp",   price: 135, category: "Lighting",    icon: "lamp",   image: "assets/images/lamp-dome.svg" },
  { id: 11, name: "Oak Nightstand",      price: 190, category: "Bedroom",     icon: "bed",    image: "assets/images/bed-nightstand.svg" },
  { id: 12, name: "Round Wall Mirror",   price: 120, category: "Home Decor",  icon: "mirror", image: "assets/images/decor-mirror.svg" }
];

// ---------- 2. ICONS (inline SVG so no internet is needed) ----------
const heartOutline = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20.5C5.5 15.2 3 12.2 3 8.9 3 6.2 5 4.5 7.3 4.5c1.8 0 3.3 1 4.7 2.9 1.4-1.9 2.9-2.9 4.7-2.9C19 4.5 21 6.2 21 8.9c0 3.3-2.5 6.3-9 11.6z"/></svg>';
const heartFilled = '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20.5C5.5 15.2 3 12.2 3 8.9 3 6.2 5 4.5 7.3 4.5c1.8 0 3.3 1 4.7 2.9 1.4-1.9 2.9-2.9 4.7-2.9C19 4.5 21 6.2 21 8.9c0 3.3-2.5 6.3-9 11.6z"/></svg>';
const cartIcon = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 10.2a1 1 0 00.98.8h8.9a1 1 0 00.98-.78L20 8H6"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/></svg>';

// small furniture icon shown next to the category
const icons = {
  sofa:   '<rect x="5" y="5" width="14" height="8" rx="2.5"/><rect x="2" y="10" width="5" height="8" rx="2"/><rect x="17" y="10" width="5" height="8" rx="2"/><rect x="6" y="12" width="12" height="6" rx="1.5"/><rect x="5" y="18" width="2" height="2"/><rect x="17" y="18" width="2" height="2"/>',
  chair:  '<rect x="7" y="3" width="10" height="10" rx="2.5"/><rect x="5" y="12" width="14" height="4" rx="1.5"/><rect x="6" y="16" width="2.5" height="5"/><rect x="15.5" y="16" width="2.5" height="5"/>',
  table:  '<rect x="2" y="7" width="20" height="4" rx="1.5"/><rect x="4" y="11" width="2.5" height="9"/><rect x="17.5" y="11" width="2.5" height="9"/>',
  lamp:   '<path d="M7 3h10l3.5 9h-17z"/><rect x="11" y="12" width="2" height="7"/><rect x="7" y="19" width="10" height="2" rx="1"/>',
  bed:    '<rect x="2" y="5" width="3" height="15" rx="1"/><rect x="2" y="12" width="20" height="5" rx="1.5"/><rect x="6.5" y="8" width="6" height="4" rx="2"/><rect x="19" y="17" width="3" height="3"/>',
  vase:   '<path d="M9 2.5h6V6c3 2 4.2 6 3.2 10-.5 2.4-1.8 4-3.2 5.5H9C7.600 20 6.300 18.400 5.800 16 4.800 12 6 8 9 6z"/>',
  mirror: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.600"/><path d="M8 14l5-6" stroke="currentColor" stroke-width="1.600" stroke-linecap="round"/>'
};
function categoryIcon(type) {
  return '<svg class="cat-icon" viewBox="0 0 24 24" width="19" height="19" fill="currentColor">' + icons[type] + '</svg>';
}

// ---------- 3. PAGE ELEMENTS ----------
const pages = {
  home: document.getElementById("page-home"),
  login: document.getElementById("page-login"),
  register: document.getElementById("page-register"),
  cart: document.getElementById("page-cart")
};
const productsGrid = document.getElementById("productsGrid");
const searchType = document.getElementById("searchType");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const helloText = document.getElementById("helloText");
const cartBtn = document.getElementById("cartBtn");
const cartCount = document.getElementById("cartCount");
const cartDropdown = document.getElementById("cartDropdown");
const logoutBtn = document.getElementById("logoutBtn");
const cartItemsBox = document.getElementById("cartItems");
const totalPriceBox = document.getElementById("totalPrice");
const favItemsBox = document.getElementById("favItems");

// ---------- 4. STORAGE HELPERS ----------
function getUsers() {
  return JSON.parse(localStorage.getItem("formaUsers")) || [];
}

function saveUsers(users) {
  localStorage.setItem("formaUsers", JSON.stringify(users));
}

// the logged-in user is kept in localStorage (Remember Me) or sessionStorage
function getCurrentUser() {
  const saved = localStorage.getItem("formaCurrentUser") || sessionStorage.getItem("formaCurrentUser");
  return saved ? JSON.parse(saved) : null;
}

// each user has their own cart and favorites
function getCart() {
  const user = getCurrentUser();
  if (!user) return [];
  return JSON.parse(localStorage.getItem("formaCart_" + user.email)) || [];
}

function saveCart(cart) {
  const user = getCurrentUser();
  localStorage.setItem("formaCart_" + user.email, JSON.stringify(cart));
}

function getFavorites() {
  const user = getCurrentUser();
  if (!user) return [];
  return JSON.parse(localStorage.getItem("formaFav_" + user.email)) || [];
}

function saveFavorites(favs) {
  const user = getCurrentUser();
  localStorage.setItem("formaFav_" + user.email, JSON.stringify(favs));
}

function findProduct(id) {
  return products.find(function (p) { return p.id === id; });
}

// ---------- 5. HOME PAGE: SHOW + SEARCH ----------
// one product card (used on the home page and for favorites)
function productCardHTML(p, isFav, inCart, showButton) {
  let bottom = "";
  if (showButton) {
    const cartButton = inCart
      ? '<button class="btn btn-remove" data-action="remove" data-id="' + p.id + '">' + cartIcon + 'Remove from Cart</button>'
      : '<button class="btn btn-solid btn-cart" data-action="add" data-id="' + p.id + '">' + cartIcon + 'Add to Cart</button>';
    bottom = '<div class="card-bottom"><span class="card-price">$' + p.price + '</span>' + cartButton + '</div>';
  }

  return '<div class="card">' +
    '<div class="card-media">' +
      '<img class="card-img" src="' + p.image + '" alt="' + p.name + '">' +
      '<button class="fav-btn' + (isFav ? ' active' : '') + '" data-action="fav" data-id="' + p.id + '" aria-label="Favorite">' + (isFav ? heartFilled : heartOutline) + '</button>' +
    '</div>' +
    '<div class="card-body">' +
      '<h5 class="card-title">' + p.name + '</h5>' +
      '<p class="card-category">' + categoryIcon(p.icon) + '<span>' + p.category + '</span></p>' +
      bottom +
    '</div>' +
  '</div>';
}

function renderProducts(list) {
  const cart = getCart();
  const favs = getFavorites();
  productsGrid.innerHTML = "";

  if (list.length === 0) {
    productsGrid.innerHTML = '<p class="no-results">No products found.</p>';
    return;
  }

  list.forEach(function (p) {
    const inCart = cart.some(function (item) { return item.id === p.id; });
    productsGrid.innerHTML += productCardHTML(p, favs.includes(p.id), inCart, true);
  });
}

function searchProducts() {
  const text = searchInput.value.trim().toLowerCase();
  const type = searchType.value; // "name" or "category"

  const result = products.filter(function (p) {
    if (type === "category") {
      return p.category.toLowerCase().includes(text);
    }
    return p.name.toLowerCase().includes(text);
  });

  renderProducts(result);
}

// ---------- 6. CART + FAVORITES ACTIONS ----------
function requireLogin() {
  if (getCurrentUser()) return true;
  alert("Please login first.");
  location.hash = "#login";
  return false;
}

function addToCart(id) {
  if (!requireLogin()) return;
  const cart = getCart();
  if (!cart.some(function (item) { return item.id === id; })) {
    cart.push({ id: id, qty: 1 });
    saveCart(cart);
  }
  refreshAll();
}

function removeFromCart(id) {
  const cart = getCart().filter(function (item) { return item.id !== id; });
  saveCart(cart);
  refreshAll();
}

function changeQty(id, change) {
  const cart = getCart();
  const item = cart.find(function (i) { return i.id === id; });
  if (!item) return;
  item.qty = item.qty + change;
  if (item.qty < 1) item.qty = 1; // quantity never goes below 1
  saveCart(cart);
  refreshAll();
}

function toggleFavorite(id) {
  if (!requireLogin()) return;
  let favs = getFavorites();
  if (favs.includes(id)) {
    favs = favs.filter(function (f) { return f !== id; });
  } else {
    favs.push(id);
  }
  saveFavorites(favs);
  refreshAll();
}

function getTotalQty() {
  let total = 0;
  getCart().forEach(function (item) { total += item.qty; });
  return total;
}

function getTotalPrice() {
  let total = 0;
  getCart().forEach(function (item) {
    total += findProduct(item.id).price * item.qty;
  });
  return total;
}

// ---------- 7. HEADER + CART DROPDOWN ----------
function renderHeader() {
  const user = getCurrentUser();
  if (user) {
    document.body.classList.add("logged-in");
    helloText.textContent = "Hello, " + user.firstName;
    cartCount.textContent = getTotalQty();
  } else {
    document.body.classList.remove("logged-in");
    cartDropdown.classList.remove("open");
  }
}

function renderDropdown() {
  const cart = getCart();
  let html = "";

  if (cart.length === 0) {
    html += '<p class="mini-empty">Your cart is empty.</p>';
  }

  cart.forEach(function (item) {
    const p = findProduct(item.id);
    html +=
      '<div class="mini-item">' +
        '<strong>' + p.name + '</strong>' +
        '<span class="mini-price">Price: $' + (p.price * item.qty) + '</span>' +
        '<span class="qty-box">' +
          '<button class="qty-btn" data-action="minus" data-id="' + p.id + '">-</button>' +
          '<span class="qty-num">' + item.qty + '</span>' +
          '<button class="qty-btn" data-action="plus" data-id="' + p.id + '">+</button>' +
        '</span>' +
      '</div>';
  });

  html += '<a href="#cart" class="btn view-all">View All Products</a>';
  cartDropdown.innerHTML = html;
}

// ---------- 8. CART PAGE ----------
function renderCartPage() {
  const cart = getCart();
  cartItemsBox.innerHTML = "";

  if (cart.length === 0) {
    cartItemsBox.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
  }

  cart.forEach(function (item) {
    const p = findProduct(item.id);
    cartItemsBox.innerHTML +=
      '<div class="cart-item">' +
        '<div class="cart-thumb"><img src="' + p.image + '" alt="' + p.name + '"></div>' +
        '<div class="cart-info">' +
          '<h4>' + p.name + '</h4>' +
          '<p>Category: ' + p.category + '</p>' +
          '<p>Price: $' + (p.price * item.qty) + '</p>' +
          '<div class="cart-controls">' +
            '<span class="qty-box">' +
              '<button class="qty-btn" data-action="minus" data-id="' + p.id + '">-</button>' +
              '<span class="qty-num">' + item.qty + '</span>' +
              '<button class="qty-btn" data-action="plus" data-id="' + p.id + '">+</button>' +
            '</span>' +
            '<button class="btn btn-remove" data-action="remove" data-id="' + p.id + '">Remove from Cart</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  });

  totalPriceBox.textContent = "Total Price: $" + getTotalPrice().toFixed(2);

  // favorites list
  const favs = getFavorites();
  favItemsBox.innerHTML = "";

  if (favs.length === 0) {
    favItemsBox.innerHTML = '<p class="fav-empty">You have no favorite items.</p>';
  }

  favs.forEach(function (id) {
    favItemsBox.innerHTML += productCardHTML(findProduct(id), true, false, false);
  });
}

// redraw everything that depends on the cart / favorites
function refreshAll() {
  renderHeader();
  renderDropdown();
  searchProducts();
  renderCartPage();
}

// ---------- 9. CLICK EVENTS (one listener per area) ----------
function handleActionClick(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;

  if (action === "add") addToCart(id);
  if (action === "remove") removeFromCart(id);
  if (action === "plus") changeQty(id, 1);
  if (action === "minus") changeQty(id, -1);
  if (action === "fav") toggleFavorite(id);
}

productsGrid.addEventListener("click", handleActionClick);
cartDropdown.addEventListener("click", function (e) {
  e.stopPropagation(); // keep the dropdown open while using + and -
  handleActionClick(e);
  if (e.target.classList.contains("view-all")) {
    cartDropdown.classList.remove("open");
  }
});
cartItemsBox.addEventListener("click", handleActionClick);
favItemsBox.addEventListener("click", handleActionClick);

searchBtn.addEventListener("click", searchProducts);
searchInput.addEventListener("input", searchProducts); // live search while typing
searchType.addEventListener("change", searchProducts);
searchInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") searchProducts();
});

cartBtn.addEventListener("click", function (e) {
  e.stopPropagation();
  cartDropdown.classList.toggle("open");
});

// close the dropdown when clicking anywhere else on the page
document.addEventListener("click", function () {
  cartDropdown.classList.remove("open");
});

logoutBtn.addEventListener("click", function () {
  localStorage.removeItem("formaCurrentUser");
  sessionStorage.removeItem("formaCurrentUser");
  location.hash = "#home";
  refreshAll();
});

// ---------- 10. REGISTER ----------
document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const message = document.getElementById("registerMessage");
  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const email = document.getElementById("regEmail").value.trim().toLowerCase();
  const password = document.getElementById("regPassword").value;

  message.className = "form-message error";

  if (firstName === "" || lastName === "" || email === "" || password === "") {
    message.textContent = "Please fill in all fields.";
    return;
  }
  if (!email.includes("@") || !email.includes(".")) {
    message.textContent = "Please enter a valid email address.";
    return;
  }
  if (password.length < 6) {
    message.textContent = "Password must be at least 6 characters.";
    return;
  }

  const users = getUsers();
  if (users.some(function (u) { return u.email === email; })) {
    message.textContent = "This email is already registered.";
    return;
  }

  users.push({ firstName: firstName, lastName: lastName, email: email, password: password });
  saveUsers(users);

  message.className = "form-message success";
  message.textContent = "Account created! Redirecting to login...";
  this.reset();
  setTimeout(function () {
    message.textContent = "";
    location.hash = "#login";
  }, 1200);
});

// ---------- 11. LOGIN ----------
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const message = document.getElementById("loginMessage");
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;
  const remember = document.getElementById("rememberMe").checked;

  message.className = "form-message error";

  if (email === "" || password === "") {
    message.textContent = "Please enter your email and password.";
    return;
  }

  const user = getUsers().find(function (u) {
    return u.email === email && u.password === password;
  });

  if (!user) {
    message.textContent = "Wrong email or password.";
    return;
  }

  const info = JSON.stringify({ firstName: user.firstName, lastName: user.lastName, email: user.email });
  if (remember) {
    localStorage.setItem("formaCurrentUser", info);
  } else {
    sessionStorage.setItem("formaCurrentUser", info);
  }

  message.textContent = "";
  this.reset();
  location.hash = "#home";
  refreshAll();
});

// ---------- 12. SIMPLE PAGE SWITCHING (uses the # in the address) ----------
function showPage() {
  let name = location.hash.replace("#", "") || "home";
  if (!pages[name]) name = "home";

  const loggedIn = getCurrentUser() !== null;

  // protect pages
  if (name === "cart" && !loggedIn) { location.hash = "#login"; return; }
  if ((name === "login" || name === "register") && loggedIn) { location.hash = "#home"; return; }

  Object.keys(pages).forEach(function (key) {
    pages[key].style.display = key === name ? "block" : "none";
  });

  // login + register pages show only the logo in the header
  document.body.classList.toggle("minimal-header", name === "login" || name === "register");
  cartDropdown.classList.remove("open");

  refreshAll();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", showPage);
showPage();
