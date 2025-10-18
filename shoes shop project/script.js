// 🧱 List of shoes (with online image URLs)
const products = [
  { name: "Air Runner", price: 17, category: "men", img: "images - Copy.jpeg" },

    { name: "Urban Classic", price: 34, category: "men", img: "download.jpeg" },
  { name: "SportX Pro", price: 29, category: "sports", img: "download (1).jpeg" },
  { name: "Comfy Women Sneaker", price: 50, category: "women", img: "download (2).jpeg" },
  { name: "Street Casual", price: 35, category: "casual", img: "download (3).jpeg" },
  { name: "MaxSport Runner", price: 21, category: "sports", img: "down;oad 56.jpeg" },
  { name: "Daily Comfort", price: 85, category: "casual", img: "images.jpeg" },
  { name: "Elite Heels", price: 14, category: "women", img: "Elite Heels.jpeg" },
 { name: "sliper ", price: 10, category: "men", img: "sliper.jpeg" },
  { name: "metro shoes ", price: 24, category: "women", img: "metro shoes.jpeg" },
   { name: " white sports fashion ", price: 13, category: "men", img: "white sports fashion.jpeg" },
    { name: "starlet ", price: 19, category: "men", img: "starlet.jpeg" },
          
      { name: "leather", price: 14, category: "men", img: "leather.jpeg" },

];

let cart = [];

const productList = document.getElementById('product-list');
const searchInput = document.getElementById('search');
const categorySelect = document.getElementById('category');
const cartPopup = document.getElementById('cart');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');
const cartBtn = document.getElementById('cartBtn');

function renderProducts(filterText = "", category = "all") {
  productList.innerHTML = '';
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(filterText.toLowerCase()) &&
    (category === "all" || p.category === category)
  );

  filtered.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML =   `

      <img src="${p.img}" alt="Rs{p.name}">
      <h3>$${p.name}</h3>
      <p>$${p.price}</p>
      <button onclick="addToCart('${p.name}', ${p.price})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}
renderProducts();

searchInput.addEventListener('input', () => renderProducts(searchInput.value, categorySelect.value));
categorySelect.addEventListener('change', () => renderProducts(searchInput.value, categorySelect.value));

function addToCart(name, price) {
  cart.push({ name, price });
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = '';
  let total = 0;
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item.name - item.price;
    cartItems.appendChild(li);
    total += item.price;
  });
  cartTotal.textContent = total;
  cartCount.textContent = cart.length;
}

cartBtn.onclick = () => (cartPopup.style.display = 'flex');
function closeCart() { cartPopup.style.display = 'none'; }

async function checkout() {
  if (cart.length === 0) return alert("Cart is empty!");
  const order = {
    name: "Guest User",
    items: cart,
    total: cart.reduce((sum, i) => sum + i.price, 0)
  };
  const res = await fetch("http://localhost:5000/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order)
  });
  const result = await res.json();
  if (result.success) {
    alert("✅ Order placed successfully!");
    cart = [];
    updateCart();
    closeCart();
  }
}

document.getElementById('contactForm').addEventListener('submit', async e => {
  e.preventDefault();
  const data = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    message: document.getElementById('message').value
  };
  const res = await fetch("http://localhost:5000/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  const result = await res.json();
  document.getElementById('formResponse').textContent = result.success
    ? "✅ Message sent!"
    : "❌ Error sending message.";
  e.target.reset();
});



