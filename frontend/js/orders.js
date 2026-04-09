// Orders JavaScript for ShopHub

let orders = [];
let currentPage = 1;
let currentStatusFilter = 'all';

// Initialize orders page
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('orders.html')) {
        initializeOrdersPage();
    }
});

function initializeOrdersPage() {
    if (!ShopHub.currentUser) {
        ShopHub.showToast('Please login to view your orders', 'warning');
        window.location.href = 'login.html';
        return;
    }
    
    loadOrders();
    setupOrdersEventListeners();
}

// Load orders
async function loadOrders() {
    try {
        const params = new URLSearchParams();
        
        if (currentStatusFilter !== 'all') {
            params.append('status', currentStatusFilter);
        }
        
        params.append('page', currentPage);
        params.append('limit', 10);
        
        const response = await ShopHub.apiRequest(`/orders?${params.toString()}`);
        orders = response.orders;
        
        renderOrders();
        renderPagination(response.pagination);
        
    } catch (error) {
        ShopHub.handleApiError(error, 'Failed to load orders');
    }
}

// Render orders
function renderOrders() {
    const ordersList = document.getElementById('orders-list');
    if (!ordersList) return;
    
    if (orders.length === 0) {
        ordersList.innerHTML = `
            <div class="no-orders">
                <i class="fas fa-box-open"></i>
                <h3>No orders found</h3>
                <p>You haven't placed any orders yet</p>
                <a href="products.html" class="btn btn-primary">Start Shopping</a>
            </div>
        `;
        return;
    }
    
    ordersList.innerHTML = orders.map(order => `
        <div class="order-card" onclick="showOrderDetails('${order._id}')">
            <div class="order-header">
                <div class="order-id">Order #${order._id.substring(0, 8).toUpperCase()}</div>
                <div class="order-status status-${order.status.toLowerCase()}">${order.status}</div>
            </div>
            <div class="order-info">
                <div class="order-info-item">
                    <i class="fas fa-calendar"></i>
                    <span>${ShopHub.formatDate(order.createdAt)}</span>
                </div>
                <div class="order-info-item">
                    <i class="fas fa-box"></i>
                    <span>${order.items.length} items</span>
                </div>
                <div class="order-info-item">
                    <i class="fas fa-dollar-sign"></i>
                    <span>${ShopHub.formatPrice(order.totalAmount)}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Render pagination
function renderPagination(pagination) {
    const paginationElement = document.getElementById('pagination');
    if (!paginationElement) return;
    
    if (pagination.pages <= 1) {
        paginationElement.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `
        <button ${pagination.page <= 1 ? 'disabled' : ''} onclick="changePage(${pagination.page - 1})">
            <i class="fas fa-chevron-left"></i>
        </button>
    `;
    
    // Page numbers
    for (let i = 1; i <= pagination.pages; i++) {
        if (i === 1 || i === pagination.pages || (i >= pagination.page - 1 && i <= pagination.page + 1)) {
            paginationHTML += `
                <button class="${i === pagination.page ? 'active' : ''}" onclick="changePage(${i})">${i}</button>
            `;
        } else if (i === pagination.page - 2 || i === pagination.page + 2) {
            paginationHTML += `<span>...</span>`;
        }
    }
    
    // Next button
    paginationHTML += `
        <button ${pagination.page >= pagination.pages ? 'disabled' : ''} onclick="changePage(${pagination.page + 1})">
            <i class="fas fa-chevron-right"></i>
        </button>
    `;
    
    paginationElement.innerHTML = paginationHTML;
}

// Setup event listeners
function setupOrdersEventListeners() {
    // Status filter
    const statusFilter = document.getElementById('status-filter');
    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            currentStatusFilter = this.value;
            currentPage = 1;
            loadOrders();
        });
    }
    
    // Order modal close
    const orderModalClose = document.getElementById('order-modal-close');
    if (orderModalClose) {
        orderModalClose.addEventListener('click', () => ShopHub.closeModal(document.getElementById('order-modal')));
    }
}

// Show order details
async function showOrderDetails(orderId) {
    try {
        const order = await ShopHub.apiRequest(`/orders/${orderId}`);
        renderOrderDetails(order);
        ShopHub.openModal('order-modal');
    } catch (error) {
        ShopHub.handleApiError(error, 'Failed to load order details');
    }
}

// Render order details
function renderOrderDetails(order) {
    const orderDetails = document.getElementById('order-details');
    if (!orderDetails) return;
    
    orderDetails.innerHTML = `
        <div class="order-detail-header">
            <div class="order-detail-info">
                <h3>Order #${order._id.substring(0, 8).toUpperCase()}</h3>
                <p>Placed on ${ShopHub.formatDate(order.createdAt)}</p>
            </div>
            <div class="order-detail-status">
                <span class="order-status status-${order.status.toLowerCase()}">${order.status}</span>
            </div>
        </div>
        
        <div class="order-sections">
            <div class="order-section">
                <h4>Order Items</h4>
                <div class="order-items">
                    ${order.items.map(item => `
                        <div class="order-item">
                            <img src="${item.product.image}" alt="${item.product.name}" class="order-item-image">
                            <div class="order-item-info">
                                <h5>${item.product.name}</h5>
                                <p>Quantity: ${item.quantity}</p>
                                <p>${ShopHub.formatPrice(item.price)} each</p>
                            </div>
                            <div class="order-item-total">
                                ${ShopHub.formatPrice(item.price * item.quantity)}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="order-section">
                <h4>Shipping Address</h4>
                <div class="shipping-address">
                    <p>${order.shippingAddress.street}</p>
                    <p>${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zipCode}</p>
                    <p>${order.shippingAddress.country}</p>
                </div>
            </div>
            
            <div class="order-section">
                <h4>Payment Method</h4>
                <p>${order.paymentMethod}</p>
            </div>
            
            <div class="order-section">
                <h4>Order Summary</h4>
                <div class="order-summary">
                    <div class="summary-row">
                        <span>Subtotal:</span>
                        <span>${ShopHub.formatPrice(order.totalAmount)}</span>
                    </div>
                    <div class="summary-row">
                        <span>Shipping:</span>
                        <span>${ShopHub.formatPrice(0)}</span>
                    </div>
                    <div class="summary-row">
                        <span>Tax:</span>
                        <span>${ShopHub.formatPrice(0)}</span>
                    </div>
                    <div class="summary-divider"></div>
                    <div class="summary-row total">
                        <span>Total:</span>
                        <span>${ShopHub.formatPrice(order.totalAmount)}</span>
                    </div>
                </div>
            </div>
        </div>
        
        ${order.status === 'Pending' ? `
            <div class="order-actions">
                <button class="btn btn-danger" onclick="cancelOrder('${order._id}')">
                    <i class="fas fa-times"></i>
                    Cancel Order
                </button>
            </div>
        ` : ''}
    `;
}

// Cancel order
async function cancelOrder(orderId) {
    if (!confirm('Are you sure you want to cancel this order?')) {
        return;
    }
    
    try {
        await ShopHub.apiRequest(`/orders/${orderId}/cancel`, {
            method: 'PUT'
        });
        
        ShopHub.showToast('Order cancelled successfully', 'success');
        ShopHub.closeModal(document.getElementById('order-modal'));
        loadOrders();
        
    } catch (error) {
        ShopHub.handleApiError(error, 'Failed to cancel order');
    }
}

// Change page
function changePage(page) {
    currentPage = page;
    loadOrders();
}

// Export functions for global access
window.showOrderDetails = showOrderDetails;
window.cancelOrder = cancelOrder;
window.changePage = changePage;
