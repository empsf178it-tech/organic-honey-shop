const summaryItemsContainer = document.getElementById('summary-items');
const summarySubtotal = document.getElementById('summary-subtotal');
const summaryTotal = document.getElementById('summary-total');
const checkoutForm = document.getElementById('checkout-form');
const successOverlay = document.getElementById('success-overlay');
const paymentMethods = document.querySelectorAll('.payment-method');

// Payment method toggle visual
paymentMethods.forEach(method => {
  method.addEventListener('click', () => {
    paymentMethods.forEach(m => m.classList.remove('active'));
    method.classList.add('active');
  });
});

// Load cart data from localStorage
let cartData = [];
try {
  const storedCart = localStorage.getItem('assamHoneyCart');
  if (storedCart) {
    cartData = JSON.parse(storedCart);
  }
} catch (e) {
  console.error("Failed to load cart data", e);
}

// Render Order Summary
function renderOrderSummary() {
  if (cartData.length === 0) {
    summaryItemsContainer.innerHTML = '<p class="sans" style="color: #888;">Your cart is empty.</p>';
    summarySubtotal.textContent = '$0.00';
    summaryTotal.textContent = '$0.00';
    return;
  }

  let total = 0;
  summaryItemsContainer.innerHTML = '';

  cartData.forEach(item => {
    const itemPriceNum = parseFloat(item.price.replace('$', ''));
    total += itemPriceNum * item.qty;

    const div = document.createElement('div');
    div.className = 'summary-item sans';
    div.innerHTML = `
      <div class="summary-item-img" style="width: 60px; height: 60px; flex-shrink: 0;">
        <img src="images/shop${item.id}.webp" alt="${item.title}" style="width:100%; height:100%; object-fit:cover; border-radius:8px;">
      </div>
      <div class="summary-item-info" style="display: flex; flex-direction: column; justify-content: center; margin-left: 1rem;">
        <h4 style="margin: 0 0 0.2rem 0; font-size: 14px;">${item.title} <span style="color:#aaa; font-weight:normal;">(x${item.qty})</span></h4>
        <span class="summary-item-price" style="color: #d4af37; font-size: 13px;">$${(itemPriceNum * item.qty).toFixed(2)}</span>
      </div>
    `;
    summaryItemsContainer.appendChild(div);
  });

  const formattedTotal = '$' + total.toFixed(2);
  summarySubtotal.textContent = formattedTotal;
  summaryTotal.textContent = formattedTotal; // Free shipping
}

// Handle Form Submission (Place Order)
checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  if (cartData.length === 0) {
    alert("You cannot place an order with an empty cart!");
    return;
  }

  // Show success overlay
  successOverlay.classList.add('active');
  
  // Clear cart
  localStorage.removeItem('assamHoneyCart');
});

// Init
renderOrderSummary();
