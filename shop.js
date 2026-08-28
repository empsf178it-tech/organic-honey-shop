// 30 Honey Products Data
const products = [
  // Raw Honey (1-8)
  { id: 1, category: "raw", title: "Litchi Blossom Raw", price: "$24.00", size: "250g", img: "placeholder" },
  { id: 2, category: "raw", title: "Mustard Field Raw", price: "$42.00", size: "500g", img: "placeholder" },
  { id: 3, category: "raw", title: "Eucalyptus Raw", price: "$26.00", size: "250g", img: "placeholder" },
  { id: 4, category: "raw", title: "Acacia Raw Honey", price: "$48.00", size: "1000g", img: "placeholder" },
  { id: 5, category: "raw", title: "Clover Raw Honey", price: "$20.00", size: "250g", img: "placeholder" },
  { id: 6, category: "raw", title: "Orange Blossom Raw", price: "$35.00", size: "500g", img: "placeholder" },
  { id: 7, category: "raw", title: "Buckwheat Raw", price: "$57.00", size: "1000g", img: "placeholder" },
  { id: 8, category: "raw", title: "Wildflower Raw", price: "$21.00", size: "250g", img: "placeholder" },

  // Wild Forest (9-15)
  { id: 9, category: "wild", title: "Deep Forest Reserve", price: "$35.00", size: "500g", img: "placeholder" },
  { id: 10, category: "wild", title: "Himalayan Cliff Honey", price: "$75.00", size: "1000g", img: "placeholder" },
  { id: 11, category: "wild", title: "Sundarbans Mangrove", price: "$32.00", size: "250g", img: "placeholder" },
  { id: 12, category: "wild", title: "Assam Valley Wild", price: "$40.00", size: "500g", img: "placeholder" },
  { id: 13, category: "wild", title: "Midnight Foraged", price: "$38.00", size: "500g", img: "placeholder" },
  { id: 14, category: "wild", title: "Ancient Tree Honey", price: "$62.00", size: "1000g", img: "placeholder" },
  { id: 15, category: "wild", title: "Wild Mahua Honey", price: "$34.00", size: "250g", img: "placeholder" },

  // Infused (16-24)
  { id: 16, category: "infused", title: "Saffron Infused Honey", price: "$40.00", size: "250g", img: "placeholder" },
  { id: 17, category: "infused", title: "Vanilla Bean Honey", price: "$28.00", size: "250g", img: "placeholder" },
  { id: 18, category: "infused", title: "Ginger & Turmeric", price: "$35.00", size: "500g", img: "placeholder" },
  { id: 19, category: "infused", title: "Cinnamon Spiced", price: "$24.00", size: "250g", img: "placeholder" },
  { id: 20, category: "infused", title: "Lavender Infused", price: "$36.00", size: "500g", img: "placeholder" },
  { id: 21, category: "infused", title: "Chili Hot Honey", price: "$42.00", size: "500g", img: "placeholder" },
  { id: 22, category: "infused", title: "Cardamom Delight", price: "$27.00", size: "250g", img: "placeholder" },
  { id: 23, category: "infused", title: "Rose Petal Honey", price: "$49.00", size: "1000g", img: "placeholder" },
  { id: 24, category: "infused", title: "Cacao Nib Honey", price: "$30.00", size: "250g", img: "placeholder" },

  // Comb Honey (25-30)
  { id: 25, category: "comb", title: "Fresh Chunk Comb", price: "$45.00", size: "500g", img: "placeholder" },
  { id: 26, category: "comb", title: "Wild Forest Comb", price: "$85.00", size: "1000g", img: "placeholder" },
  { id: 27, category: "comb", title: "Litchi Blossom Comb", price: "$48.00", size: "500g", img: "placeholder" },
  { id: 28, category: "comb", title: "Acacia Comb Jar", price: "$50.00", size: "500g", img: "placeholder" },
  { id: 29, category: "comb", title: "Mustard Comb Reserve", price: "$42.00", size: "500g", img: "placeholder" },
  { id: 30, category: "comb", title: "The Royal Comb Box", price: "$95.00", size: "1000g", img: "placeholder" }
];

const productGrid = document.getElementById('product-grid');
const filterCheckboxes = document.querySelectorAll('.filter-cb');

// Cart State
let cart = [];

// DOM Elements for Cart Drawer
const cartIcon = document.getElementById('cart-icon');
const cartBadge = document.getElementById('cart-badge');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const cartClose = document.getElementById('cart-close');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartTotalPrice = document.getElementById('cart-total-price');
const checkoutBtn = document.getElementById('checkout-btn');

// Render products to the grid
function renderProducts(filteredProducts) {
  productGrid.innerHTML = '';
  
  if (filteredProducts.length === 0) {
    productGrid.innerHTML = '<p class="sans" style="color: #888; grid-column: 1/-1; text-align: center; padding: 4rem;">No products match your filters.</p>';
    return;
  }

  filteredProducts.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    // Convert category code to readable text
    const catText = {
      raw: 'Raw Honey', wild: 'Wild Forest', infused: 'Infused', comb: 'Comb Honey'
    }[product.category];

    // Real product image + Heart Icon
    const imageContent = `
      <div class="product-img-wrapper">
        <img src="images/shop${product.id}.webp" alt="${product.title}" loading="lazy">
        <div class="heart-icon" onclick="toggleFavorite(this)">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
        </div>
      </div>
    `;

    card.innerHTML = `
      ${imageContent}
      <div class="product-info">
        <span class="product-category serif">${catText} &nbsp;&bull;&nbsp; ${product.size}</span>
        <h3 class="product-title serif">${product.title}</h3>
        <span class="product-price sans">${product.price}</span>
        <button class="add-to-cart sans" onclick="addToCart(${product.id}, this)">Add to Cart</button>
      </div>
    `;
    
    productGrid.appendChild(card);
  });
}

// Favorite Toggle Logic
function toggleFavorite(el) {
  el.classList.toggle('active');
}

// Filter Logic
function applyFilters() {
  const checkedCategories = Array.from(document.querySelectorAll('.filter-cb[data-type="category"]:checked')).map(cb => cb.value);
  const checkedPrices = Array.from(document.querySelectorAll('.filter-cb[data-type="price"]:checked')).map(cb => cb.value);
  const checkedSizes = Array.from(document.querySelectorAll('.filter-cb[data-type="size"]:checked')).map(cb => cb.value);

  const filtered = products.filter(product => {
    const categoryMatch = checkedCategories.length === 0 || checkedCategories.includes(product.category);
    const sizeMatch = checkedSizes.length === 0 || checkedSizes.includes(product.size);
    let priceMatch = true;
    if (checkedPrices.length > 0) {
      const priceNum = parseFloat(product.price.replace('$', ''));
      priceMatch = checkedPrices.some(range => {
        if (range === 'under30') return priceNum < 30;
        if (range === '30to50') return priceNum >= 30 && priceNum <= 50;
        if (range === 'over50') return priceNum > 50;
        return false;
      });
    }
    return categoryMatch && sizeMatch && priceMatch;
  });

  renderProducts(filtered);
}

// Event Listeners for Filters
filterCheckboxes.forEach(cb => {
  cb.addEventListener('change', applyFilters);
});


/* ==================== CART LOGIC ==================== */

function addToCart(productId, btn = null) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  
  // Check if already in cart to increase quantity, or add new
  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  
  updateCartUI();
  
  // Visual feedback on the button
  if (btn) {
    const originalText = btn.textContent;
    btn.textContent = 'Added ✓';
    btn.style.backgroundColor = '#d4af37';
    btn.style.color = '#000';
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.backgroundColor = '';
      btn.style.color = '';
    }, 1500);
  }
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartUI();
}

function updateCartUI() {
  // Update Badge
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  if (totalItems > 0) {
    cartBadge.textContent = totalItems;
    cartBadge.classList.add('active');
  } else {
    cartBadge.classList.remove('active');
  }

  // Render Cart Items
  cartItemsContainer.innerHTML = '';
  let totalPrice = 0;
  
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="sans" style="color: #888; text-align: center; margin-top: 2rem;">Your cart is empty.</p>';
  } else {
    cart.forEach(item => {
      const itemPriceNum = parseFloat(item.price.replace('$', ''));
      totalPrice += itemPriceNum * item.qty;
      
      const itemEl = document.createElement('div');
      itemEl.className = 'cart-item';
      itemEl.innerHTML = `
        <div class="cart-item-img">IMG ${item.id}</div>
        <div class="cart-item-info">
          <div class="cart-item-title serif">${item.title}</div>
          <div class="cart-item-price sans">${item.price} x ${item.qty}</div>
          <span class="cart-item-remove sans" onclick="removeFromCart(${item.id})">Remove</span>
        </div>
      `;
      cartItemsContainer.appendChild(itemEl);
    });
  }

  // Update Total
  cartTotalPrice.textContent = '$' + totalPrice.toFixed(2);
}

// Drawer Toggles
function openCartDrawer() {
  cartDrawer.classList.add('active');
  cartOverlay.classList.add('active');
}
function closeCartDrawer() {
  cartDrawer.classList.remove('active');
  cartOverlay.classList.remove('active');
}

cartIcon.addEventListener('click', openCartDrawer);
cartClose.addEventListener('click', closeCartDrawer);
cartOverlay.addEventListener('click', closeCartDrawer);

checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  // Save to localStorage
  localStorage.setItem('assamHoneyCart', JSON.stringify(cart));
  // Navigate to checkout
  window.location.href = 'checkout.html';
});

// Initial Render
renderProducts(products);
updateCartUI();

/* ==================== BULK ORDER MODAL LOGIC ==================== */
const bulkModal = document.getElementById('bulk-modal');
const bulkOverlay = document.getElementById('bulk-overlay');

function openBulkModal() {
  bulkModal.classList.add('active');
  bulkOverlay.classList.add('active');
}

function closeBulkModal() {
  bulkModal.classList.remove('active');
  bulkOverlay.classList.remove('active');
}

function submitBulkOrder(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  const originalText = btn.textContent;
  
  btn.textContent = 'Enquiry Sent ✓';
  btn.style.backgroundColor = '#4caf50';
  btn.style.color = '#fff';
  
  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.backgroundColor = '';
    btn.style.color = '';
    closeBulkModal();
    e.target.reset();
  }, 2000);
}
