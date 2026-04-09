// Cart JavaScript for ShopHub

let checkoutModal = null;

// Initialize cart page
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('cart.html')) {
        initializeCartPage();
    }
});

function initializeCartPage() {
    renderCart();
    setupCartEventListeners();
}

// Render cart
function renderCart() {
    const cartItemsList = document.getElementById('cart-items-list');
    const emptyCart = document.getElementById('empty-cart');
    const cartSummary = document.getElementById('cart-summary');
    
    if (ShopHub.cart.length === 0) {
        if (cartItemsList) cartItemsList.style.display = 'none';
        if (emptyCart) emptyCart.style.display = 'block';
        if (cartSummary) cartSummary.style.display = 'none';
        return;
    }
    
    if (cartItemsList) cartItemsList.style.display = 'block';
    if (emptyCart) emptyCart.style.display = 'none';
    if (cartSummary) cartSummary.style.display = 'block';
    
    renderCartItems();
    renderCartSummary();
}

// Render cart items
function renderCartItems() {
    const cartItemsList = document.getElementById('cart-items-list');
    if (!cartItemsList) return;
    
    cartItemsList.innerHTML = ShopHub.cart.map(item => `
        <div class="cart-item" data-product-id="${item.product._id}">
            <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-image">
            <div class="cart-item-info">
                <h3 class="cart-item-name">${item.product.name}</h3>
                <div class="cart-item-category">${item.product.category}</div>
                <div class="cart-item-price">${ShopHub.formatPrice(item.product.price)}</div>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-selector">
                    <button class="quantity-btn" onclick="updateQuantity('${item.product._id}', ${item.quantity - 1})">-</button>
                    <input type="number" value="${item.quantity}" min="1" max="10" readonly>
                    <button class="quantity-btn" onclick="updateQuantity('${item.product._id}', ${item.quantity + 1})">+</button>
                </div>
                <div class="cart-item-total">${ShopHub.formatPrice(item.product.price * item.quantity)}</div>
                <button class="btn btn-delete btn-sm" onclick="removeFromCart('${item.product._id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Render cart summary
function renderCartSummary() {
    const subtotal = ShopHub.getCartTotal();
    const shipping = subtotal > 0 ? (subtotal > 100 ? 0 : 10) : 0;
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shipping + tax;
    
    const subtotalElement = document.getElementById('subtotal');
    const shippingElement = document.getElementById('shipping');
    const taxElement = document.getElementById('tax');
    const totalElement = document.getElementById('total');
    
    if (subtotalElement) subtotalElement.textContent = ShopHub.formatPrice(subtotal);
    if (shippingElement) shippingElement.textContent = ShopHub.formatPrice(shipping);
    if (taxElement) taxElement.textContent = ShopHub.formatPrice(tax);
    if (totalElement) totalElement.textContent = ShopHub.formatPrice(total);
}

// Setup cart event listeners
function setupCartEventListeners() {
    // Checkout button
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', openCheckoutModal);
    }
    
    // Checkout modal close
    const checkoutModalClose = document.getElementById('checkout-modal-close');
    if (checkoutModalClose) {
        checkoutModalClose.addEventListener('click', closeCheckoutModal);
    }
    
    // Cancel checkout
    const cancelCheckout = document.getElementById('cancel-checkout');
    if (cancelCheckout) {
        cancelCheckout.addEventListener('click', closeCheckoutModal);
    }
    
    // Checkout form
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckout);
    }
}

// Update quantity
function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1 || newQuantity > 10) return;
    
    ShopHub.updateCartQuantity(productId, newQuantity);
    renderCart();
}

// Remove from cart
function removeFromCart(productId) {
    ShopHub.removeFromCart(productId);
    renderCart();
}

// Open checkout modal
function openCheckoutModal() {
    if (!ShopHub.currentUser) {
        ShopHub.showToast('Please login to proceed with checkout', 'warning');
        window.location.href = 'login.html';
        return;
    }
    
    renderCheckoutItems();
    ShopHub.openModal('checkout-modal');
}

// Close checkout modal
function closeCheckoutModal() {
    ShopHub.closeModal(document.getElementById('checkout-modal'));
}

// Render checkout items
function renderCheckoutItems() {
    const checkoutItems = document.getElementById('checkout-items');
    const checkoutTotal = document.getElementById('checkout-total');
    
    if (!checkoutItems) return;
    
    checkoutItems.innerHTML = ShopHub.cart.map(item => `
        <div class="checkout-item">
            <div class="checkout-item-info">
                <h4>${item.product.name}</h4>
                <p>Quantity: ${item.quantity} × ${ShopHub.formatPrice(item.product.price)}</p>
            </div>
            <div class="checkout-item-price">
                ${ShopHub.formatPrice(item.product.price * item.quantity)}
            </div>
        </div>
    `).join('');
    
    const subtotal = ShopHub.getCartTotal();
    const shipping = subtotal > 100 ? 0 : 10;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    if (checkoutTotal) checkoutTotal.textContent = ShopHub.formatPrice(total);
}

// Handle checkout
async function handleCheckout(e) {
    e.preventDefault();
    
    if (!ShopHub.validateForm('checkout-form')) {
        return;
    }
    
    const formData = new FormData(e.target);
    const orderData = {
        items: ShopHub.cart.map(item => ({
            product: item.product._id,
            quantity: item.quantity
        })),
        shippingAddress: {
            street: formData.get('street'),
            city: formData.get('city'),
            state: formData.get('state'),
            zipCode: formData.get('zipCode'),
            country: formData.get('country')
        },
        paymentMethod: formData.get('paymentMethod')
    };
    
    const placeOrderBtn = document.getElementById('place-order-btn');
    ShopHub.setLoading(placeOrderBtn, true);
    
    try {
        const response = await ShopHub.apiRequest('/orders', {
            method: 'POST',
            body: JSON.stringify(orderData)
        });
        
        ShopHub.showToast('Order placed successfully!', 'success');
        
        // Clear cart
        ShopHub.cart = [];
        localStorage.removeItem('cart');
        ShopHub.updateCartCount();
        
        // Close modal and redirect to orders
        closeCheckoutModal();
        
        setTimeout(() => {
            window.location.href = 'orders.html';
        }, 2000);
        
    } catch (error) {
        ShopHub.handleApiError(error, 'Failed to place order');
    } finally {
        ShopHub.setLoading(placeOrderBtn, false);
    }
}

// Export functions for global access
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
