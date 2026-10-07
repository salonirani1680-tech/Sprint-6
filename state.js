/*************************************************************
 * GLOBAL STATE & PERSISTENCE
 *************************************************************/
const state = {
  cart: JSON.parse(localStorage.getItem('sz_cart')) || [],
  isLoggedIn: JSON.parse(localStorage.getItem('sz_auth')) || false,
  products: []
};

function saveCart() {
  localStorage.setItem('sz_cart', JSON.stringify(state.cart));
  updateNavbar();
}

function saveAuth() {
  localStorage.setItem('sz_auth', JSON.stringify(state.isLoggedIn));
  updateNavbar();
}

function updateNavbar() {
  const countEl = document.getElementById('cart-count');
  const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  if (countEl) countEl.textContent = totalItems;

  const authNavEl = document.getElementById('auth-nav-link');
  if (authNavEl) {
    if (state.isLoggedIn) {
      authNavEl.innerHTML = `<a href="#/" id="logout-btn">Logout</a>`;
      document.getElementById('logout-btn')?.addEventListener('click', (e) => {
        e.preventDefault();
        state.isLoggedIn = false;
        saveAuth();
        router();
      });
    } else {
      authNavEl.innerHTML = `<a href="#/login">Login</a>`;
    }
  }
}

/*************************************************************
 * STATE MUTATIONS / ACTIONS
 *************************************************************/
function addToCart(product) {
  const existingItem = state.cart.find(item => item.id === product.id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    state.cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      quantity: 1
    });
  }
  saveCart();
  alert(`Added "${product.title}" to cart!`);
}

function updateCartQuantity(id, delta) {
  const item = state.cart.find(i => i.id === id);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      state.cart = state.cart.filter(i => i.id !== id);
    }
  }
  saveCart();
  router();
}