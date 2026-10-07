/*************************************************************
 * EVENT HANDLERS & APP INITIALIZATION
 *************************************************************/
window.handleAddToCart = async function(id) {
  let product = state.products.find(p => p.id === id);
  if (!product) {
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    product = await res.json();
  }
  addToCart(product);
};

window.handleLogin = function() {
  state.isLoggedIn = true;
  saveAuth();
  window.location.hash = '#/checkout';
};

window.handleCompleteOrder = function() {
  alert("Order placed successfully!");
  state.cart = [];
  saveCart();
  window.location.hash = '#/';
};

// Bind Navigation Events
window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', () => {
  updateNavbar();
  router();
});