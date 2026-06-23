const products = [
  { id: 1, name: "iPhone 15 Pro Case", price: 65000, img: "https://images.unsplash.com/photo-1603313011101-31c726a55d43?w=300" },
  { id: 2, name: "AirPods Pro 2", price: 450000, img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300" }
  // ... qolgan mahsulotlar shu yerga
];

let favs = JSON.parse(localStorage.getItem('favs')) || [];
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function nav(id, el) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  el.classList.add('active');
}

function render() {
  document.getElementById('main-grid').innerHTML = products.map(p => `
    <div class="card">
      <img src="${p.img}" class="card-img">
      <h4>${p.name}</h4>
      <p>${p.price} so'm</p>
      <button class="buy-btn" onclick="addToCart(${p.id})">Savatga</button>
    </div>
  `).join('');
  renderCart();
}

function addToCart(id) {
  const p = products.find(x => x.id === id);
  cart.push(p);
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(p.name + " savatga qo'shildi!");
  renderCart();
}

function renderCart() {
  const container = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  container.innerHTML = cart.map(p => `<p>${p.name} - ${p.price} so'm</p>`).join('');
  const total = cart.reduce((sum, p) => sum + p.price, 0);
  totalEl.innerText = "Jami: " + total + " so'm";
}

render();