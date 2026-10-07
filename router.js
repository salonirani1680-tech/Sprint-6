/*************************************************************
 * CLIENT-SIDE ROUTER ENGINE
 *************************************************************/
async function router() {
  const root = document.getElementById('app-root');
  const hash = window.location.hash || '#/';

  // Route Matching Engine
  if (hash === '#/' || hash === '') {
    root.innerHTML = HomeView();
  } else if (hash === '#/shop') {
    root.innerHTML = await ShopView();
  } else if (hash.startsWith('#/product/')) {
    const id = hash.split('/')[2];
    root.innerHTML = await ProductDetailView(id);
  } else if (hash === '#/contact') {
    root.innerHTML = ContactView();
  } else if (hash === '#/cart') {
    root.innerHTML = CartView();
  } else if (hash === '#/login') {
    root.innerHTML = LoginView();
  } else if (hash === '#/checkout') {
    // Protected Route Interceptor
    if (!state.isLoggedIn) {
      window.location.hash = '#/login';
      return;
    }
    root.innerHTML = CheckoutView();
  } else {
    root.innerHTML = `<h2>404 - Page Not Found</h2><br/><a href="#/" class="btn">Go Home</a>`;
  }
}