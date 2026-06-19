/* ============================================
   SneakShop — script principal (vanilla JS)
   ============================================ */

// ---------- Données produits ----------
const products = [
  { id: 1, name: "Nike Air Max", brand: "Nike", price: 149.99, desc: "Confort iconique avec amorti Air visible.",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80" },
  { id: 2, name: "Adidas Campus", brand: "Adidas", price: 109.99, desc: "Style rétro en suède pour tous les jours.",
    img: "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=600&q=80" },
  { id: 3, name: "Jordan 4", brand: "Jordan", price: 219.99, desc: "Le modèle légendaire signé Air Jordan.",
    img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=600&q=80" },
  { id: 4, name: "Puma RS-X", brand: "Puma", price: 119.99, desc: "Design audacieux et silhouette chunky.",
    img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=600&q=80" },
  { id: 5, name: "New Balance 550", brand: "New Balance", price: 134.99, desc: "Une ré-édition basket vintage très tendance.",
    img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80" },
  { id: 6, name: "Converse Chuck Taylor", brand: "Converse", price: 79.99, desc: "L'intemporel, toujours au goût du jour.",
    img: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=600&q=80" },
  { id: 7, name: "Vans Old Skool", brand: "Vans", price: 89.99, desc: "L'esprit skate avec la fameuse bande latérale.",
    img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=600&q=80" },
  { id: 8, name: "Nike Dunk Low", brand: "Nike", price: 129.99, desc: "Le classique du basketball revisité streetwear.",
    img: "https://images.unsplash.com/photo-1608379743498-63cc1d6f2f10?auto=format&fit=crop&w=600&q=80" },
];

// ---------- Sélecteurs ----------
const grid       = document.getElementById('productsGrid');
const search     = document.getElementById('searchInput');
const brandSel   = document.getElementById('brandFilter');
const cartBtn    = document.getElementById('cartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const closeCart  = document.getElementById('closeCart');
const overlay    = document.getElementById('overlay');
const cartItems  = document.getElementById('cartItems');
const cartTotal  = document.getElementById('cartTotal');
const cartCount  = document.getElementById('cartCount');
const toast      = document.getElementById('toast');
const burger     = document.getElementById('burger');
const navLinks   = document.getElementById('navLinks');

let cart = [];

// ---------- Rendu produits ----------
function renderProducts() {
  const term  = search.value.toLowerCase().trim();
  const brand = brandSel.value;

  const filtered = products.filter(p => {
    const matchTerm  = p.name.toLowerCase().includes(term);
    const matchBrand = brand === 'all' || p.brand === brand;
    return matchTerm && matchBrand;
  });

  grid.innerHTML = filtered.length ? '' : '<p style="text-align:center;color:#888;grid-column:1/-1">Aucun produit trouvé.</p>';

  filtered.forEach((p, i) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.style.animationDelay = `${i * 0.08}s`;
    card.innerHTML = `
      <div class="card-img"><img src="${p.img}" alt="${p.name}" loading="lazy" /></div>
      <div class="card-body">
        <div class="card-brand">${p.brand}</div>
        <h3 class="card-name">${p.name}</h3>
        <p class="card-desc">${p.desc}</p>
        <div class="card-footer">
          <span class="card-price">${p.price.toFixed(2)} €</span>
          <button class="btn-add" data-id="${p.id}">Ajouter</button>
        </div>
      </div>`;
    grid.appendChild(card);
  });

  // Bind boutons "Ajouter"
  grid.querySelectorAll('.btn-add').forEach(btn => {
    btn.addEventListener('click', () => addToCart(+btn.dataset.id));
  });
}

// ---------- Panier ----------
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ ...product, qty: 1 });
  updateCart();
  showToast(`${product.name} ajouté au panier !`);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCart();
}

function updateCart() {
  // Compteur
  const count = cart.reduce((s, i) => s + i.qty, 0);
  cartCount.textContent = count;

  // Liste
  if (cart.length === 0) {
    cartItems.innerHTML = '<div class="cart-empty">Votre panier est vide 🛒</div>';
  } else {
    cartItems.innerHTML = cart.map(i => `
      <div class="cart-item">
        <img src="${i.img}" alt="${i.name}" />
        <div class="cart-item-info">
          <div class="name">${i.name}</div>
          <div class="price">${i.qty} × ${i.price.toFixed(2)} €</div>
        </div>
        <button class="cart-remove" data-id="${i.id}" aria-label="Retirer">✕</button>
      </div>`).join('');
    cartItems.querySelectorAll('.cart-remove').forEach(b => {
      b.addEventListener('click', () => removeFromCart(+b.dataset.id));
    });
  }

  // Total
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  cartTotal.textContent = total.toFixed(2) + ' €';
}

// ---------- Toast notification ----------
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

// ---------- Drawer ----------
function openCart() {
  cartDrawer.classList.add('open');
  overlay.classList.add('show');
}
function closeCartFn() {
  cartDrawer.classList.remove('open');
  overlay.classList.remove('show');
}

// ---------- Events ----------
search.addEventListener('input', renderProducts);
brandSel.addEventListener('change', renderProducts);
cartBtn.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartFn);
overlay.addEventListener('click', closeCartFn);

burger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) return showToast('Votre panier est vide.');
  showToast('Merci pour votre commande ! 🎉');
  cart = [];
  updateCart();
  closeCartFn();
});

// ---------- Init ----------
renderProducts();
updateCart();