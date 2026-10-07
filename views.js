/*************************************************************
 * VIEWS & COMPONENTS
 *************************************************************/
function HomeView() {
  return `
    <div class="hero">
      <h1>Welcome to ShopZone</h1>
      <p style="margin: 1rem 0;">Discover top enterprise products with a seamless zero-reload experience.</p>
      <a href="#/shop" class="btn">Explore Shop</a>
    </div>
  `;
}

async function ShopView() {
  const root = document.getElementById('app-root');
  root.innerHTML = `<p>Loading inventory...</p>`;

  if (state.products.length === 0) {
    try {
      const res = await fetch('https://dummyjson.com/products');
      const data = await res.json();
      state.products = data.products;
    } catch (error) {
      return `<p>Error loading products. Please try again later.</p>`;
    }
  }

  const productCards = state.products.map(product => `
    <div class="card">
      <img src="${product.thumbnail}" alt="${product.title}" />
      <div>
        <h3>${product.title}</h3>
        <p class="price">$${product.price.toFixed(2)}</p>
      </div>
      <div style="display: flex; gap: 0.5rem; margin-top: 1rem;">
        <a href="#/product/${product.id}" class="btn btn-secondary" style="flex:1;">Details</a>
        <button class="btn" style="flex:1;" onclick="handleAddToCart(${product.id})">Add</button>
      </div>
    </div>
  `).join('');

  return `
    <h2>Products</h2>
    <br />
    <div class="grid">${productCards}</div>
  `;
}

async function ProductDetailView(id) {
  const root = document.getElementById('app-root');
  root.innerHTML = `<p>Hydrating product details...</p>`;

  try {
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    const product = await res.json();

    return `
      <a href="#/shop" class="btn btn-secondary" style="margin-bottom: 1rem;">&larr; Back to Shop</a>
      <div class="product-detail">
        <img src="${product.thumbnail}" alt="${product.title}" />
        <div>
          <h2>${product.title}</h2>
          <p style="color: #64748b; margin: 0.5rem 0;">Category: ${product.category}</p>
          <p class="price" style="font-size: 2rem; margin: 1rem 0;">$${product.price.toFixed(2)}</p>
          <p style="margin-bottom: 1.5rem; line-height: 1.6;">${product.description}</p>
          <button class="btn" onclick="handleAddToCart(${product.id})">Add to Cart</button>
        </div>
      </div>
    `;
  } catch (err) {
    return `<p>Failed to load product details.</p>`;
  }
}

function ContactView() {
  return `
    <div style="max-width: 600px; margin: 0 auto; background: white; padding: 2rem; border-radius: 8px;">
      <h2>Contact Us</h2>
      <br/>
      <form onsubmit="event.preventDefault(); alert('Message Sent!');">
        <div class="form-group">
          <label>Name</label>
          <input type="text" required placeholder="Jane Doe" />
        </div>
        <div class="form-group">
          <label>Email</label>
          <input type="email" required placeholder="jane@example.com" />
        </div>
        <div class="form-group">
          <label>Message</label>
          <textarea rows="4" required placeholder="Your enquiry..."></textarea>
        </div>
        <button type="submit" class="btn">Submit</button>
      </form>
    </div>
  `;
}

function CartView() {
  if (state.cart.length === 0) {
    return `
      <h2>Your Shopping Cart</h2>
      <p style="margin-top: 1rem;">Your cart is currently empty. <a href="#/shop">Go shopping</a>.</p>
    `;
  }

  const totalAmount = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const rows = state.cart.map(item => `
    <tr>
      <td>
        <div style="display:flex; align-items:center; gap:0.5rem;">
          <img src="${item.thumbnail}" style="width: 40px; height: 40px; object-fit: contain;" />
          <span>${item.title}</span>
        </div>
      </td>
      <td>$${item.price.toFixed(2)}</td>
      <td>
        <button class="btn btn-secondary" onclick="updateCartQuantity(${item.id}, -1)">-</button>
        <span style="margin: 0 0.5rem;">${item.quantity}</span>
        <button class="btn btn-secondary" onclick="updateCartQuantity(${item.id}, 1)">+</button>
      </td>
      <td>$${(item.price * item.quantity).toFixed(2)}</td>
    </tr>
  `).join('');

  return `
    <h2>Your Shopping Cart</h2>
    <table>
      <thead>
        <tr>
          <th>Item</th>
          <th>Price</th>
          <th>Quantity</th>
          <th>Subtotal</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>
    </table>
    <div style="margin-top: 1.5rem; text-align: right;">
      <h3>Aggregate Total: $${totalAmount.toFixed(2)}</h3>
      <br/>
      <a href="#/checkout" class="btn">Proceed to Checkout</a>
    </div>
  `;
}

function LoginView() {
  return `
    <div style="max-width: 400px; margin: 0 auto; background: white; padding: 2rem; border-radius: 8px; text-align: center;">
      <h2>Authentication Required</h2>
      <p style="margin: 1rem 0; color: #64748b;">Sign in to complete checkout.</p>
      <button class="btn" style="width: 100%;" onclick="handleLogin()">Login as Guest</button>
    </div>
  `;
}

function CheckoutView() {
  return `
    <div style="max-width: 600px; margin: 0 auto; background: white; padding: 2rem; border-radius: 8px; text-align: center;">
      <h2>Order Checkout</h2>
      <p style="margin: 1rem 0;">Thank you for testing the client-side router!</p>
      <button class="btn" onclick="handleCompleteOrder()">Place Order</button>
    </div>
  `;
}