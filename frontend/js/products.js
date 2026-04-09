// Products JavaScript for ShopHub

let products = [];
let categories = [];
let currentPage = 1;
let currentFilters = {
    category: 'all',
    search: '',
    sort: 'newest'
};

// Initialize products page
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('products.html')) {
        initializeProductsPage();
    }
    
    // Initialize home page products
    if (window.location.pathname.includes('index.html')) {
        initializeHomePage();
    }
});

async function initializeProductsPage() {
    try {
        await loadCategories();
        await loadProducts();
        setupEventListeners();
    } catch (error) {
        ShopHub.handleApiError(error, 'Failed to load products');
    }
}

async function initializeHomePage() {
    try {
        await loadFeaturedProducts();
        await loadCategoriesForHome();
    } catch (error) {
        ShopHub.handleApiError(error, 'Failed to load home page content');
    }
}

// Load products
async function loadProducts() {
    try {
        const params = new URLSearchParams();
        
        if (currentFilters.category !== 'all') {
            params.append('category', currentFilters.category);
        }
        
        if (currentFilters.search) {
            params.append('search', currentFilters.search);
        }
        
        params.append('page', currentPage);
        params.append('limit', 12);
        
        const response = await ShopHub.apiRequest(`/products?${params.toString()}`);
        products = response.products;
        
        renderProducts();
        renderPagination(response.pagination);
        
    } catch (error) {
        ShopHub.handleApiError(error, 'Failed to load products');
    }
}

// Load featured products for home page
async function loadFeaturedProducts() {
    try {
        const response = await ShopHub.apiRequest('/products?limit=8');
        const featuredProducts = response.products;
        
        renderFeaturedProducts(featuredProducts);
    } catch (error) {
        ShopHub.handleApiError(error, 'Failed to load featured products');
    }
}

// Load categories
async function loadCategories() {
    try {
        categories = await ShopHub.apiRequest('/products/categories');
        renderCategoryFilter();
    } catch (error) {
        ShopHub.handleApiError(error, 'Failed to load categories');
    }
}

// Load categories for home page
async function loadCategoriesForHome() {
    try {
        categories = await ShopHub.apiRequest('/products/categories');
        renderCategoriesGrid();
        renderFooterCategories();
    } catch (error) {
        ShopHub.handleApiError(error, 'Failed to load categories');
    }
}

// Render products grid
function renderProducts() {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    
    if (products.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-products">
                <i class="fas fa-box-open"></i>
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms</p>
            </div>
        `;
        return;
    }
    
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card" onclick="showProductDetails('${product._id}')">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${ShopHub.truncateText(product.name, 50)}</h3>
                <div class="product-category">${product.category}</div>
                <div class="product-price">${ShopHub.formatPrice(product.price)}</div>
                <div class="product-actions">
                    <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); quickAddToCart('${product._id}')">
                        <i class="fas fa-shopping-cart"></i>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Render featured products for home page
function renderFeaturedProducts(featuredProducts) {
    const featuredGrid = document.getElementById('featured-products');
    if (!featuredGrid) return;
    
    featuredGrid.innerHTML = featuredProducts.map(product => `
        <div class="product-card" onclick="showProductDetails('${product._id}')">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${ShopHub.truncateText(product.name, 50)}</h3>
                <div class="product-category">${product.category}</div>
                <div class="product-price">${ShopHub.formatPrice(product.price)}</div>
                <div class="product-actions">
                    <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); quickAddToCart('${product._id}')">
                        <i class="fas fa-shopping-cart"></i>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Render categories grid
function renderCategoriesGrid() {
    const categoriesGrid = document.getElementById('categories-grid');
    if (!categoriesGrid) return;
    
    const categoryIcons = {
        'Electronics': 'fa-laptop',
        'Clothing': 'fa-tshirt',
        'Books': 'fa-book',
        'Shoes': 'fa-shoe-prints',
        'Others': 'fa-box'
    };
    
    categoriesGrid.innerHTML = categories.map(category => `
        <div class="category-card" onclick="filterByCategory('${category}')">
            <div class="category-icon">
                <i class="fas ${categoryIcons[category] || 'fa-box'}"></i>
            </div>
            <div class="category-name">${category}</div>
        </div>
    `).join('');
}

// Render footer categories
function renderFooterCategories() {
    const footerCategories = document.getElementById('footer-categories');
    if (!footerCategories) return;
    
    footerCategories.innerHTML = categories.map(category => `
        <li><a href="products.html?category=${category}">${category}</a></li>
    `).join('');
}

// Render category filter
function renderCategoryFilter() {
    const categoryFilter = document.getElementById('category-filter');
    if (!categoryFilter) return;
    
    categoryFilter.innerHTML = `
        <option value="all">All Categories</option>
        ${categories.map(category => `
            <option value="${category}">${category}</option>
        `).join('')}
    `;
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
function setupEventListeners() {
    // Search input
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        const debouncedSearch = ShopHub.debounce(function() {
            currentFilters.search = this.value;
            currentPage = 1;
            loadProducts();
        }, 500);
        
        searchInput.addEventListener('input', debouncedSearch);
    }
    
    // Category filter
    const categoryFilter = document.getElementById('category-filter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', function() {
            currentFilters.category = this.value;
            currentPage = 1;
            loadProducts();
        });
    }
    
    // Sort filter
    const sortFilter = document.getElementById('sort-filter');
    if (sortFilter) {
        sortFilter.addEventListener('change', function() {
            currentFilters.sort = this.value;
            sortProducts();
        });
    }
    
    // Product modal close
    const modalClose = document.getElementById('modal-close');
    if (modalClose) {
        modalClose.addEventListener('click', () => ShopHub.closeModal(document.getElementById('product-modal')));
    }
    
    // Quantity controls
    const quantityDecrease = document.getElementById('quantity-decrease');
    const quantityIncrease = document.getElementById('quantity-increase');
    const quantityInput = document.getElementById('quantity-input');
    
    if (quantityDecrease) {
        quantityDecrease.addEventListener('click', function() {
            const currentValue = parseInt(quantityInput.value);
            if (currentValue > 1) {
                quantityInput.value = currentValue - 1;
            }
        });
    }
    
    if (quantityIncrease) {
        quantityIncrease.addEventListener('click', function() {
            const currentValue = parseInt(quantityInput.value);
            if (currentValue < 10) {
                quantityInput.value = currentValue + 1;
            }
        });
    }
    
    // Add to cart button in modal
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            const productId = this.dataset.productId;
            const quantity = parseInt(document.getElementById('quantity-input').value);
            modalAddToCart(productId, quantity);
        });
    }
}

// Sort products
function sortProducts() {
    switch (currentFilters.sort) {
        case 'price-low':
            products.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            products.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
        default:
            products.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            break;
    }
    
    renderProducts();
}

// Change page
function changePage(page) {
    currentPage = page;
    loadProducts();
}

// Filter by category
function filterByCategory(category) {
    window.location.href = `products.html?category=${category}`;
}

// Show product details
async function showProductDetails(productId) {
    try {
        const product = await ShopHub.apiRequest(`/products/${productId}`);
        renderProductModal(product);
        ShopHub.openModal('product-modal');
    } catch (error) {
        ShopHub.handleApiError(error, 'Failed to load product details');
    }
}

// Render product modal
function renderProductModal(product) {
    const modalName = document.getElementById('modal-product-name');
    const modalImage = document.getElementById('modal-product-image');
    const modalPrice = document.getElementById('modal-product-price');
    const modalCategory = document.getElementById('modal-product-category');
    const modalDescription = document.getElementById('modal-product-description');
    const modalStock = document.getElementById('modal-product-stock');
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    
    if (modalName) modalName.textContent = product.name;
    if (modalImage) modalImage.src = product.image;
    if (modalImage) modalImage.alt = product.name;
    if (modalPrice) modalPrice.textContent = ShopHub.formatPrice(product.price);
    if (modalCategory) modalCategory.textContent = product.category;
    if (modalDescription) modalDescription.textContent = product.description;
    if (modalStock) {
        modalStock.innerHTML = `
            <i class="fas fa-box"></i>
            <span>In Stock: ${product.stock}</span>
        `;
    }
    if (addToCartBtn) {
        addToCartBtn.dataset.productId = product._id;
        addToCartBtn.disabled = product.stock <= 0;
    }
    
    // Reset quantity
    const quantityInput = document.getElementById('quantity-input');
    if (quantityInput) {
        quantityInput.value = 1;
        quantityInput.max = Math.min(product.stock, 10);
    }
}

// Quick add to cart
async function quickAddToCart(productId) {
    try {
        const product = await ShopHub.apiRequest(`/products/${productId}`);
        ShopHub.addToCart(product, 1);
    } catch (error) {
        ShopHub.handleApiError(error, 'Failed to add product to cart');
    }
}

// Modal add to cart
async function modalAddToCart(productId, quantity) {
    try {
        const product = await ShopHub.apiRequest(`/products/${productId}`);
        ShopHub.addToCart(product, quantity);
        ShopHub.closeModal(document.getElementById('product-modal'));
    } catch (error) {
        ShopHub.handleApiError(error, 'Failed to add product to cart');
    }
}

// Check URL parameters for initial filters
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    
    if (urlParams.has('category')) {
        currentFilters.category = urlParams.get('category');
        
        // Update category filter dropdown
        const categoryFilter = document.getElementById('category-filter');
        if (categoryFilter) {
            categoryFilter.value = currentFilters.category;
        }
    }
    
    if (urlParams.has('search')) {
        currentFilters.search = urlParams.get('search');
        
        // Update search input
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.value = currentFilters.search;
        }
    }
});

// Export functions for global access
window.showProductDetails = showProductDetails;
window.quickAddToCart = quickAddToCart;
window.changePage = changePage;
window.filterByCategory = filterByCategory;
