// Admin Dashboard JavaScript for ShopHub

let dashboardStats = null;
let currentTab = 'products';
let products = [];
let orders = [];
let users = [];

// Initialize admin page
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('admin.html')) {
        initializeAdminPage();
    }
});

function initializeAdminPage() {
    // Check if user is admin
    if (!ShopHub.currentUser || ShopHub.currentUser.role !== 'admin') {
        ShopHub.showToast('Access denied. Admin rights required.', 'error');
        window.location.href = 'index.html';
        return;
    }
    
    loadDashboardData();
    setupAdminEventListeners();
}

// Load dashboard data
async function loadDashboardData() {
    try {
        const response = await ShopHub.apiRequest('/admin/dashboard');
        dashboardStats = response;
        
        renderDashboardStats();
        loadTabData(currentTab);
        
    } catch (error) {
        ShopHub.handleApiError(error, 'Failed to load dashboard data');
    }
}

// Render dashboard statistics
function renderDashboardStats() {
    const statsContainer = document.getElementById('dashboard-stats');
    if (!statsContainer || !dashboardStats) return;
    
    statsContainer.innerHTML = `
        <div class="stat-card">
            <div class="stat-icon">
                <i class="fas fa-users"></i>
            </div>
            <div class="stat-value">${dashboardStats.stats.totalUsers}</div>
            <div class="stat-label">Total Users</div>
        </div>
        
        <div class="stat-card">
            <div class="stat-icon">
                <i class="fas fa-box"></i>
            </div>
            <div class="stat-value">${dashboardStats.stats.totalProducts}</div>
            <div class="stat-label">Total Products</div>
        </div>
        
        <div class="stat-card">
            <div class="stat-icon">
                <i class="fas fa-shopping-cart"></i>
            </div>
            <div class="stat-value">${dashboardStats.stats.totalOrders}</div>
            <div class="stat-label">Total Orders</div>
        </div>
        
        <div class="stat-card">
            <div class="stat-icon">
                <i class="fas fa-dollar-sign"></i>
            </div>
            <div class="stat-value">${ShopHub.formatPrice(dashboardStats.stats.totalRevenue)}</div>
            <div class="stat-label">Total Revenue</div>
        </div>
    `;
}

// Setup admin event listeners
function setupAdminEventListeners() {
    // Tab navigation
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tab = this.dataset.tab;
            switchTab(tab);
        });
    });
    
    // Product modal
    const addProductBtn = document.getElementById('add-product-btn');
    if (addProductBtn) {
        addProductBtn.addEventListener('click', openAddProductModal);
    }
    
    const productModalClose = document.getElementById('product-modal-close');
    if (productModalClose) {
        productModalClose.addEventListener('click', closeProductModal);
    }
    
    const cancelProduct = document.getElementById('cancel-product');
    if (cancelProduct) {
        cancelProduct.addEventListener('click', closeProductModal);
    }
    
    const productForm = document.getElementById('product-form');
    if (productForm) {
        productForm.addEventListener('submit', handleProductSubmit);
    }
    
    // Order status modal
    const orderStatusModalClose = document.getElementById('order-status-modal-close');
    if (orderStatusModalClose) {
        orderStatusModalClose.addEventListener('click', closeOrderStatusModal);
    }
    
    const cancelStatusUpdate = document.getElementById('cancel-status-update');
    if (cancelStatusUpdate) {
        cancelStatusUpdate.addEventListener('click', closeOrderStatusModal);
    }
    
    const orderStatusForm = document.getElementById('order-status-form');
    if (orderStatusForm) {
        orderStatusForm.addEventListener('submit', handleOrderStatusUpdate);
    }
    
    // Search and filters
    setupFilters();
}

// Switch tab
function switchTab(tab) {
    currentTab = tab;
    
    // Update tab buttons
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(button => {
        button.classList.toggle('active', button.dataset.tab === tab);
    });
    
    // Update tab content
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => {
        content.classList.toggle('active', content.id === `${tab}-tab`);
    });
    
    // Load tab data
    loadTabData(tab);
}

// Load tab data
async function loadTabData(tab) {
    switch (tab) {
        case 'products':
            await loadProducts();
            break;
        case 'orders':
            await loadOrders();
            break;
        case 'users':
            await loadUsers();
            break;
    }
}

// Load products
async function loadProducts() {
    try {
        const response = await ShopHub.apiRequest('/products');
        products = response.products;
        renderProducts();
    } catch (error) {
        ShopHub.handleApiError(error, 'Failed to load products');
    }
}

// Load orders
async function loadOrders() {
    try {
        const response = await ShopHub.apiRequest('/admin/orders');
        orders = response.orders;
        renderOrders();
    } catch (error) {
        ShopHub.handleApiError(error, 'Failed to load orders');
    }
}

// Load users
async function loadUsers() {
    try {
        const response = await ShopHub.apiRequest('/admin/users');
        users = response.users;
        renderUsers();
    } catch (error) {
        ShopHub.handleApiError(error, 'Failed to load users');
    }
}

// Render products table
function renderProducts() {
    const tbody = document.getElementById('products-tbody');
    if (!tbody) return;
    
    tbody.innerHTML = products.map(product => `
        <tr>
            <td>
                <img src="${product.image}" alt="${product.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;">
            </td>
            <td>${ShopHub.truncateText(product.name, 30)}</td>
            <td>${product.category}</td>
            <td>${ShopHub.formatPrice(product.price)}</td>
            <td>${product.stock}</td>
            <td>
                <div class="table-actions">
                    <button class="btn btn-edit btn-sm" onclick="editProduct('${product._id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-delete btn-sm" onclick="deleteProduct('${product._id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Render orders table
function renderOrders() {
    const tbody = document.getElementById('orders-tbody');
    if (!tbody) return;
    
    tbody.innerHTML = orders.map(order => `
        <tr>
            <td>#${order._id.substring(0, 8).toUpperCase()}</td>
            <td>${order.user.name}</td>
            <td>${ShopHub.formatDate(order.createdAt)}</td>
            <td>${order.items.length} items</td>
            <td>${ShopHub.formatPrice(order.totalAmount)}</td>
            <td>
                <span class="order-status status-${order.status.toLowerCase()}">${order.status}</span>
            </td>
            <td>
                <div class="table-actions">
                    <button class="btn btn-edit btn-sm" onclick="updateOrderStatus('${order._id}', '${order.status}')">
                        <i class="fas fa-edit"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Render users table
function renderUsers() {
    const tbody = document.getElementById('users-tbody');
    if (!tbody) return;
    
    tbody.innerHTML = users.map(user => `
        <tr>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>
                <span class="user-role ${user.role}">${user.role}</span>
            </td>
            <td>${ShopHub.formatDate(user.createdAt)}</td>
            <td>
                <div class="table-actions">
                    ${user.role !== 'admin' ? `
                        <button class="btn btn-delete btn-sm" onclick="deleteUser('${user._id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    ` : ''}
                </div>
            </td>
        </tr>
    `).join('');
}

// Setup filters
function setupFilters() {
    // Product search
    const productSearch = document.getElementById('product-search');
    if (productSearch) {
        productSearch.addEventListener('input', ShopHub.debounce(function() {
            filterProducts();
        }, 300));
    }
    
    // Product category filter
    const productCategoryFilter = document.getElementById('product-category-filter');
    if (productCategoryFilter) {
        productCategoryFilter.addEventListener('change', filterProducts);
    }
    
    // Order status filter
    const orderStatusFilter = document.getElementById('order-status-filter');
    if (orderStatusFilter) {
        orderStatusFilter.addEventListener('change', filterOrders);
    }
    
    // Order search
    const orderSearch = document.getElementById('order-search');
    if (orderSearch) {
        orderSearch.addEventListener('input', ShopHub.debounce(function() {
            filterOrders();
        }, 300));
    }
    
    // User search
    const userSearch = document.getElementById('user-search');
    if (userSearch) {
        userSearch.addEventListener('input', ShopHub.debounce(function() {
            filterUsers();
        }, 300));
    }
}

// Filter products
function filterProducts() {
    const searchTerm = document.getElementById('product-search')?.value.toLowerCase() || '';
    const category = document.getElementById('product-category-filter')?.value || 'all';
    
    const filtered = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm);
        const matchesCategory = category === 'all' || product.category === category;
        return matchesSearch && matchesCategory;
    });
    
    renderFilteredProducts(filtered);
}

// Filter orders
function filterOrders() {
    const status = document.getElementById('order-status-filter')?.value || 'all';
    const searchTerm = document.getElementById('order-search')?.value.toLowerCase() || '';
    
    const filtered = orders.filter(order => {
        const matchesStatus = status === 'all' || order.status === status;
        const matchesSearch = order.user.name.toLowerCase().includes(searchTerm) || 
                             order.user.email.toLowerCase().includes(searchTerm);
        return matchesStatus && matchesSearch;
    });
    
    renderFilteredOrders(filtered);
}

// Filter users
function filterUsers() {
    const searchTerm = document.getElementById('user-search')?.value.toLowerCase() || '';
    
    const filtered = users.filter(user => {
        return user.name.toLowerCase().includes(searchTerm) || 
               user.email.toLowerCase().includes(searchTerm);
    });
    
    renderFilteredUsers(filtered);
}

// Render filtered products
function renderFilteredProducts(filtered) {
    const tbody = document.getElementById('products-tbody');
    if (!tbody) return;
    
    tbody.innerHTML = filtered.map(product => `
        <tr>
            <td>
                <img src="${product.image}" alt="${product.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;">
            </td>
            <td>${ShopHub.truncateText(product.name, 30)}</td>
            <td>${product.category}</td>
            <td>${ShopHub.formatPrice(product.price)}</td>
            <td>${product.stock}</td>
            <td>
                <div class="table-actions">
                    <button class="btn btn-edit btn-sm" onclick="editProduct('${product._id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-delete btn-sm" onclick="deleteProduct('${product._id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Render filtered orders
function renderFilteredOrders(filtered) {
    const tbody = document.getElementById('orders-tbody');
    if (!tbody) return;
    
    tbody.innerHTML = filtered.map(order => `
        <tr>
            <td>#${order._id.substring(0, 8).toUpperCase()}</td>
            <td>${order.user.name}</td>
            <td>${ShopHub.formatDate(order.createdAt)}</td>
            <td>${order.items.length} items</td>
            <td>${ShopHub.formatPrice(order.totalAmount)}</td>
            <td>
                <span class="order-status status-${order.status.toLowerCase()}">${order.status}</span>
            </td>
            <td>
                <div class="table-actions">
                    <button class="btn btn-edit btn-sm" onclick="updateOrderStatus('${order._id}', '${order.status}')">
                        <i class="fas fa-edit"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Render filtered users
function renderFilteredUsers(filtered) {
    const tbody = document.getElementById('users-tbody');
    if (!tbody) return;
    
    tbody.innerHTML = filtered.map(user => `
        <tr>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>
                <span class="user-role ${user.role}">${user.role}</span>
            </td>
            <td>${ShopHub.formatDate(user.createdAt)}</td>
            <td>
                <div class="table-actions">
                    ${user.role !== 'admin' ? `
                        <button class="btn btn-delete btn-sm" onclick="deleteUser('${user._id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    ` : ''}
                </div>
            </td>
        </tr>
    `).join('');
}

// Product management
function openAddProductModal() {
    document.getElementById('product-modal-title').textContent = 'Add Product';
    document.getElementById('product-form').reset();
    document.getElementById('product-form').dataset.productId = '';
    ShopHub.openModal('product-modal');
}

async function editProduct(productId) {
    try {
        const product = await ShopHub.apiRequest(`/products/${productId}`);
        
        document.getElementById('product-modal-title').textContent = 'Edit Product';
        document.getElementById('product-form').dataset.productId = productId;
        
        document.getElementById('product-name').value = product.name;
        document.getElementById('product-description').value = product.description;
        document.getElementById('product-price').value = product.price;
        document.getElementById('product-stock').value = product.stock;
        document.getElementById('product-category').value = product.category;
        document.getElementById('product-image').value = product.image;
        
        ShopHub.openModal('product-modal');
    } catch (error) {
        ShopHub.handleApiError(error, 'Failed to load product');
    }
}

async function handleProductSubmit(e) {
    e.preventDefault();
    
    const productId = e.target.dataset.productId;
    const isEdit = productId && productId !== '';
    
    const productData = {
        name: document.getElementById('product-name').value,
        description: document.getElementById('product-description').value,
        price: parseFloat(document.getElementById('product-price').value),
        stock: parseInt(document.getElementById('product-stock').value),
        category: document.getElementById('product-category').value,
        image: document.getElementById('product-image').value || 'https://via.placeholder.com/300x300?text=Product+Image'
    };
    
    const submitBtn = e.target.querySelector('button[type="submit"]');
    ShopHub.setLoading(submitBtn, true);
    
    try {
        if (isEdit) {
            await ShopHub.apiRequest(`/products/${productId}`, {
                method: 'PUT',
                body: JSON.stringify(productData)
            });
            ShopHub.showToast('Product updated successfully', 'success');
        } else {
            await ShopHub.apiRequest('/products', {
                method: 'POST',
                body: JSON.stringify(productData)
            });
            ShopHub.showToast('Product added successfully', 'success');
        }
        
        closeProductModal();
        loadProducts();
        
    } catch (error) {
        ShopHub.handleApiError(error, `Failed to ${isEdit ? 'update' : 'add'} product`);
    } finally {
        ShopHub.setLoading(submitBtn, false);
    }
}

async function deleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this product?')) {
        return;
    }
    
    try {
        await ShopHub.apiRequest(`/products/${productId}`, {
            method: 'DELETE'
        });
        
        ShopHub.showToast('Product deleted successfully', 'success');
        loadProducts();
        
    } catch (error) {
        ShopHub.handleApiError(error, 'Failed to delete product');
    }
}

function closeProductModal() {
    ShopHub.closeModal(document.getElementById('product-modal'));
}

// Order management
function updateOrderStatus(orderId, currentStatus) {
    document.getElementById('order-status-form').dataset.orderId = orderId;
    document.getElementById('order-status-select').value = currentStatus;
    ShopHub.openModal('order-status-modal');
}

async function handleOrderStatusUpdate(e) {
    e.preventDefault();
    
    const orderId = e.target.dataset.orderId;
    const newStatus = document.getElementById('order-status-select').value;
    
    const submitBtn = e.target.querySelector('button[type="submit"]');
    ShopHub.setLoading(submitBtn, true);
    
    try {
        await ShopHub.apiRequest(`/admin/orders/${orderId}/status`, {
            method: 'PUT',
            body: JSON.stringify({ status: newStatus })
        });
        
        ShopHub.showToast('Order status updated successfully', 'success');
        closeOrderStatusModal();
        loadOrders();
        
    } catch (error) {
        ShopHub.handleApiError(error, 'Failed to update order status');
    } finally {
        ShopHub.setLoading(submitBtn, false);
    }
}

function closeOrderStatusModal() {
    ShopHub.closeModal(document.getElementById('order-status-modal'));
}

// User management
async function deleteUser(userId) {
    if (!confirm('Are you sure you want to delete this user?')) {
        return;
    }
    
    try {
        await ShopHub.apiRequest(`/admin/users/${userId}`, {
            method: 'DELETE'
        });
        
        ShopHub.showToast('User deleted successfully', 'success');
        loadUsers();
        
    } catch (error) {
        ShopHub.handleApiError(error, 'Failed to delete user');
    }
}

// Export functions for global access
window.editProduct = editProduct;
window.deleteProduct = deleteProduct;
window.updateOrderStatus = updateOrderStatus;
window.deleteUser = deleteUser;
