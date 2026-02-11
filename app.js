/**
 * Luxe E-Commerce Logic
 */

// --- Mock Data ---
// --- Mock Data ---
const productImages = {
    Aksesoris: [
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1627123424574-181ce5171c98?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1576053139778-7e32f5f0d803?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1587304724213-9aa7c805253a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    ],
    Tekno: [
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1587829741301-dc798b91a603?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1611186871348-5fa94459f47a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    ],
    Fashion: [
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1551028919-ac66c5f80144?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1515347619252-60a6bf4fffce?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    ],
    Rumah: [
        "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1507764923504-cd90bf7da1e8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1616486029423-aaa478965c96?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    ]
};

const productNames = {
    Aksesoris: ["Jam Minimalis", "Kacamata Klasik", "Dompet Kulit", "Tas Travel", "Gelang Perak", "Tote Bag Kanvas", "Ikat Pinggang Premium", "Pengatur Kunci", "Topi Beanie", "Syal Sutra"],
    Tekno: ["Headphone Nirkabel", "Speaker Pintar", "Keyboard Mekanik", "Mouse Ergonomis", "Hub USB-C", "Power Bank", "Stand Tablet", "Webcam HD", "Bohlam Pintar", "Pad Pengisi Daya"],
    Fashion: ["Ransel Urban", "Kaos Katun", "Jaket Denim", "Celana Linen", "Sweater Wol", "Sepatu Kets", "Sepatu Lari", "Celana Pendek Atletik", "Jaket Bomber", "Kaos Polo"],
    Rumah: ["Mug Keramik", "Lilin Aromaterapi", "Lampu Meja", "Bantal Sofa", "Pot Sukulen", "Jam Dinding", "Set Diffuser", "Poster Abstrak", "Nampan Saji", "Vas Kaca"]
};

// Generate 50 Products
const products = [];
const categories = ['Aksesoris', 'Tekno', 'Fashion', 'Rumah'];

for (let i = 1; i <= 50; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const nameList = productNames[category];
    const name = nameList[Math.floor(Math.random() * nameList.length)];
    const imageList = productImages[category];
    const image = imageList[Math.floor(Math.random() * imageList.length)];

    const adjectives = ["Premium", "Klasik", "Modern", "Urban", "Esensial", "Elegan", "Tahan Lama", "Terbatas", "Unggulan", "Ramah Lingkungan"];
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];

    let price = Math.floor(Math.random() * (300 - 20) + 20) + 0.99;

    let isOnSale = Math.random() < 0.3;
    let description = isOnSale ? "Penawaran terbatas. Kualitas premium dengan harga hemat." : "Produk andalan koleksi Anda. Dirancang untuk individu modern.";

    products.push({
        id: i,
        name: `${name} ${adj}`, // Swap order for ID (Noun then Adjective)
        price: parseFloat(price.toFixed(2)),
        originalPrice: isOnSale ? parseFloat((price * 1.3).toFixed(2)) : null,
        category: category,
        image: image,
        rating: (Math.random() * (5.0 - 4.0) + 4.0).toFixed(1),
        description: description,
        isNew: Math.random() < 0.2
    });
}

// --- State ---
let cart = JSON.parse(localStorage.getItem('luxe_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('luxe_wishlist')) || [];

// --- DOM Elements ---
const productGrid = document.getElementById('product-grid');
const flashSaleContainer = document.getElementById('flash-sale-container');
const cartToggleBtn = document.getElementById('cart-toggle');
const closeCartBtn = document.getElementById('close-cart');
const cartOverlay = document.getElementById('cart-overlay');
const cartDrawer = document.getElementById('cart-drawer');
const cartItemsContainer = document.getElementById('cart-items');
const cartCountEl = document.getElementById('cart-count');
const mobileCartCountEl = document.getElementById('mobile-cart-count');
const cartTotalEl = document.getElementById('cart-total-price');
const searchInput = document.getElementById('search-input');
const toastContainer = document.getElementById('toast-container');
const categoryBtns = document.querySelectorAll('.btn-secondary');

// Quick View Modal
const quickViewModal = document.getElementById('quick-view-modal');
const quickViewBody = document.getElementById('quick-view-body');
const sortSelect = document.getElementById('sort-select'); // New Element

// --- Functions ---

/**
 * Render products to the grid
 */
function renderProducts(filterCategory = 'All', searchQuery = '') {
    let filtered = products;

    if (filterCategory !== 'All') {
        filtered = filtered.filter(p => p.category === filterCategory);
    }

    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter(p => p.name.toLowerCase().includes(query));
    }

    productGrid.innerHTML = filtered.map(product => {
        const isWishlisted = wishlist.includes(product.id);
        return `
        <article class="product-card">
            <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id}, event)">
                <i class="ph-${isWishlisted ? 'fill' : 'bold'} ph-heart"></i>
            </button>
            <div class="product-image-container" onclick="openQuickView(${product.id})">
                <img src="${product.image}" alt="${product.name}" class="product-image">
            </div>
            <div class="product-info">
                <div class="product-meta">
                    <span class="product-category">${product.category}</span>
                    <span class="star-rating"><i class="ph-fill ph-star"></i> ${product.rating}</span>
                </div>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id}, event)" aria-label="Add to Cart">
                        <i class="ph ph-plus-bold"></i> Add
                    </button>
                </div>
            </div>
        </article>
    `}).join('');
}

/**
 * Render Flash Sale Items 
 */
function renderFlashSale() {
    // Just reusing main products for demo, ideally different dataset
    const flashProducts = [products[0], products[2], products[5], products[7]];

    flashSaleContainer.innerHTML = flashProducts.map(product => `
        <div class="product-card" style="min-width: 250px; width: 250px;">
            <div class="product-image-container" style="height: 200px; margin-bottom: 0.5rem;" onclick="openQuickView(${product.id})">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div style="position: absolute; top: 0; left: 0; background: var(--primary); color: white; padding: 4px 8px; font-size: 0.75rem;">
                    FLASH SALE
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title" style="font-size: 0.9rem;">${product.name}</h3>
                <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <span class="product-price" style="font-size: 1rem;">$${(product.price * 0.8).toFixed(2)}</span>
                    <span style="text-decoration: line-through; color: var(--text-muted); font-size: 0.8rem;">$${product.price}</span>
                </div>
            </div>
        </div>
    `).join('');
}

/**
 * Quick View Modal Logic
 */
function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    quickViewBody.innerHTML = `
        <div style="flex: 1; height: 100%; min-height: 300px;">
            <img src="${product.image}" style="width: 100%; height: 100%; object-fit: cover;" alt="${product.name}">
        </div>
        <div style="flex: 1; padding: 2rem; display: flex; flex-direction: column; justify-content: center;">
            <span style="font-size: 0.875rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem;">${product.category}</span>
            <h2 style="font-family: var(--font-heading); margin-bottom: 1rem; font-size: 2rem;">${product.name}</h2>
            <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem;">
                <span style="font-size: 1.5rem; color: var(--primary); font-weight: 500;">$${product.price.toFixed(2)}</span>
                <span class="star-rating"><i class="ph-fill ph-star"></i> ${product.rating}</span>
            </div>
            <p style="color: var(--text-muted); margin-bottom: 2rem; line-height: 1.6;">
                ${product.description || "Experience premium quality with this refined piece, designed to elevate your everyday lifestyle."}
            </p>
            <button class="btn btn-primary" onclick="addToCart(${product.id}); closeQuickView();" style="width: 100%;">Add to Cart</button>
        </div>
    `;

    quickViewModal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeQuickView() {
    quickViewModal.classList.remove('open');
    document.body.style.overflow = '';
}

/**
 * Wishlist Logic
 */
function toggleWishlist(productId, event) {
    if (event) event.stopPropagation(); // Prevent opening quick view

    const index = wishlist.indexOf(productId);
    if (index === -1) {
        wishlist.push(productId);
        showToast('Added to Wishlist', 'success');
    } else {
        wishlist.splice(index, 1);
        showToast('Removed from Wishlist', 'success'); // Using 'success' just for the icon style
    }

    localStorage.setItem('luxe_wishlist', JSON.stringify(wishlist));
    renderProducts(document.querySelector('.btn-secondary[style*="background: var(--text-main)"]')?.textContent || 'All', searchInput?.value || '');
}

/**
 * Add item to cart
 */
function addToCart(productId, event) {
    if (event) event.stopPropagation();

    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showToast(`Added ${product.name} to cart`, 'success');
}

/**
 * Remove item from cart
 */
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

/**
 * Update quantity
 */
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCart();
    }
}

/**
 * Update Cart UI and Storage
 */
function updateCart() {
    // Filter out invalid items just in case localstorage has bad data
    cart = cart.filter(item => item && item.price && item.quantity);
    localStorage.setItem('luxe_cart', JSON.stringify(cart));

    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountEl.textContent = totalCount;
    if (mobileCartCountEl) mobileCartCountEl.textContent = totalCount;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div style="text-align: center; color: var(--text-muted); padding-top: 2rem; display: flex; flex-direction: column; align-items: center; gap: 1rem;">
                <i class="ph ph-shopping-bag" style="font-size: 3rem; color: #E5E7EB;"></i>
                <p>Your cart is currently empty.</p>
                <button class="btn btn-primary" onclick="closeCart()">Start Shopping</button>
            </div>
        `;
        cartTotalEl.textContent = '$0.00';
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">$${Number(item.price).toFixed(2)}</div>
                <div class="cart-item-controls">
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span style="font-weight: 500; min-width: 20px; text-align: center;">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button onclick="removeFromCart(${item.id})" style="background: none; border: none; color: var(--text-muted); cursor: pointer;">
                        Remove
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalEl.textContent = `$${total.toFixed(2)}`;
}

/**
 * Toast Notification
 */
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="ph-fill ${type === 'success' ? 'ph-check-circle' : 'ph-warning-circle'}" style="font-size: 1.5rem;"></i>
        <span>${message}</span>
    `;

    toastContainer.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/**
 * Countdown Timer
 */
function startFlashSaleTimer() {
    const countdownEl = document.getElementById('countdown-timer');
    let time = 2 * 60 * 60;

    setInterval(() => {
        const hours = Math.floor(time / 3600);
        const minutes = Math.floor((time % 3600) / 60);
        const seconds = time % 60;

        countdownEl.innerHTML = `
            <span>${hours.toString().padStart(2, '0')}</span>:
            <span>${minutes.toString().padStart(2, '0')}</span>:
            <span>${seconds.toString().padStart(2, '0')}</span>
        `;
        time--;
        if (time < 0) time = 2 * 60 * 60; // Reset
    }, 1000);
}

/**
 * Toggle Cart Drawer
 */
function openCart() {
    cartOverlay.classList.add('open');
    cartDrawer.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartOverlay.classList.remove('open');
    cartDrawer.classList.remove('open');
    document.body.style.overflow = '';
}

// --- Event Listeners ---
cartToggleBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
quickViewModal.addEventListener('click', (e) => {
    if (e.target === quickViewModal) closeQuickView();
});


// Search Listener
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        renderProducts('All', e.target.value);
    });
}

// Category Listeners
categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Reset styles
        categoryBtns.forEach(b => {
            b.style.background = 'transparent';
            b.style.color = 'var(--text-main)';
        });
        // Active style
        btn.style.background = 'var(--primary)';
        btn.style.color = 'white';

        const category = btn.textContent;
        renderProducts(category);
    });
});

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
const closeMobileMenuBtn = document.getElementById('close-mobile-menu');
const mobileMenu = document.getElementById('mobile-menu');

function openMobileMenu() {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
}

if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileMenu);
if (closeMobileMenuBtn) closeMobileMenuBtn.addEventListener('click', closeMobileMenu);

// Global Expose
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.closeCart = closeCart;
window.closeMobileMenu = closeMobileMenu;
window.openCart = openCart;
window.openQuickView = openQuickView;
window.closeQuickView = closeQuickView;
window.toggleWishlist = toggleWishlist;
window.showToast = showToast;
window.updateCardQuantity = updateCardQuantity;
window.processPayment = processPayment;
window.closeCheckout = closeCheckout;
window.selectPaymentMethod = selectPaymentMethod;
window.scrollFlashSale = scrollFlashSale;

// Sort Listener
if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
        const activeCategoryBtn = document.querySelector('.btn-secondary[style*="background: var(--text-main)"]');
        const category = activeCategoryBtn ? activeCategoryBtn.textContent : 'All';
        renderProducts(category, searchInput?.value || '', e.target.value);
    });
}

// Scroll Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

function observeElements() {
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// New Actions (Helper)
function updateCardQuantity(productId, change, event) {
    if (event) event.stopPropagation();
    updateQuantity(productId, change);
}

function getCardActionHTML(product) {
    const cartItem = cart.find(item => item.id === product.id);
    if (cartItem) {
        return `
         <div class="card-quantity-controls" onclick="event.stopPropagation()">
            <button class="card-qty-btn" onclick="updateCardQuantity(${product.id}, -1)">-</button>
            <div class="card-qty-val">${cartItem.quantity}</div>
            <button class="card-qty-btn" onclick="updateCardQuantity(${product.id}, 1)">+</button>
        </div>
        `;
    } else {
        return `
        <button class="add-to-cart-btn" onclick="addToCart(${product.id}, event)" aria-label="Tambah ke Keranjang">
            <i class="ph ph-plus-bold"></i> Tambah
        </button>
        `;
    }
}

// --- Functions ---

/**
 * Render products to the grid
 */
function renderProducts(filterCategory = 'Semua', searchQuery = '', sortMethod = 'default') {
    let filtered = [...products];

    // 1. Filter by Category / Type
    if (filterCategory === 'Produk Terbaru' || filterCategory === 'New Arrivals') {
        filtered = filtered.filter(p => p.isNew);
    } else if (filterCategory === 'Sale') {
        filtered = filtered.filter(p => p.originalPrice);
    } else if (filterCategory === 'Collections') {
        // Showing All
    } else if (filterCategory !== 'Semua' && filterCategory !== 'All') {
        filtered = filtered.filter(p => p.category === filterCategory);
    }

    // 2. Filter by Search
    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter(p => p.name.toLowerCase().includes(query));
    }

    // 3. Sort
    if (sortMethod === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortMethod === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortMethod === 'name-asc') {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    productGrid.innerHTML = filtered.map((product, index) => {
        return createProductCardHTML(product, index, wishlist.includes(product.id));
    }).join('');

    // Re-observe new elements
    observeElements();
    // This is simple logic, assumes button exists for category
    categoryBtns.forEach(btn => {
        if (btn.textContent === filterCategory) {
            categoryBtns.forEach(b => {
                b.style.background = 'transparent';
                b.style.color = 'var(--text-main)';
            });
            btn.style.background = 'var(--primary)';
            btn.style.color = 'white';
        }
    });

    observeElements();
}

// Updated Cart Function
function updateCart() {
    // Filter out invalid items just in case localstorage has bad data
    cart = cart.filter(item => item && item.price && item.quantity);
    localStorage.setItem('luxe_cart', JSON.stringify(cart));

    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountEl.textContent = totalCount;
    if (mobileCartCountEl) mobileCartCountEl.textContent = totalCount;

    // Refresh Product Cards UI (only the action buttons)
    products.forEach(product => {
        const actionContainer = document.getElementById(`product-actions-${product.id}`);
        if (actionContainer) {
            actionContainer.innerHTML = getCardActionHTML(product);
        }
    });

    // ... Rest of Drawer Logic ...
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div style="text-align: center; color: var(--text-muted); padding-top: 2rem; display: flex; flex-direction: column; align-items: center; gap: 1rem;">
                <i class="ph ph-shopping-bag" style="font-size: 3rem; color: #E5E7EB;"></i>
                <p>Your cart is currently empty.</p>
                <button class="btn btn-primary" onclick="closeCart()">Start Shopping</button>
            </div>
        `;
        cartTotalEl.textContent = '$0.00';
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">$${Number(item.price).toFixed(2)}</div>
                <div class="cart-item-controls">
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span style="font-weight: 500; min-width: 20px; text-align: center;">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button onclick="removeFromCart(${item.id})" style="background: none; border: none; color: var(--text-muted); cursor: pointer;">
                        Remove
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalEl.textContent = `$${total.toFixed(2)}`;
}

// Checkout Logic
const checkoutModal = document.getElementById('checkout-modal');
const checkoutItemsContainer = document.getElementById('checkout-items');
const checkoutTotalEl = document.getElementById('checkout-total');
let selectedPaymentMethod = null;

function openCheckout() {
    if (cart.length === 0) {
        showToast('Your cart is empty', 'error');
        return;
    }
    closeCart(); // Close drawer
    renderCheckoutItems();
    checkoutModal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeCheckout() {
    checkoutModal.classList.remove('open');
    document.body.style.overflow = '';
    // Reset selection
    selectedPaymentMethod = null;
    document.querySelectorAll('.payment-card').forEach(c => c.classList.remove('selected'));
}

function renderCheckoutItems() {
    checkoutItemsContainer.innerHTML = cart.map(item => `
        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.9rem;">
            <span>${item.name} <span style="color: var(--text-muted);">x${item.quantity}</span></span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    checkoutTotalEl.textContent = `$${total.toFixed(2)}`;
}

function selectPaymentMethod(method, element) {
    selectedPaymentMethod = method;

    // UI Update
    document.querySelectorAll('.payment-card').forEach(c => c.classList.remove('selected'));
    element.classList.add('selected');
}

function processPayment() {
    if (!selectedPaymentMethod) {
        showToast('Please select a payment method', 'error');
        return;
    }

    const payBtn = document.getElementById('pay-btn');
    const originalText = payBtn.innerHTML;

    // Simulate Loading
    payBtn.innerHTML = '<i class="ph ph-spinner ph-spin"></i> Processing...';
    payBtn.disabled = true;

    setTimeout(() => {
        // Success
        payBtn.innerHTML = '<i class="ph ph-check"></i> Paid!';
        payBtn.style.backgroundColor = '#065F46'; // Hardcoded check just in case var fails, matches --success

        // Ensure toast is seen - I will fix Z-index in CSS next
        showToast('Payment Successful! Order placed.', 'success');

        // Clear Cart
        cart = [];
        updateCart();

        setTimeout(() => {
            closeCheckout();
            payBtn.innerHTML = originalText;
            payBtn.disabled = false;
            payBtn.style.backgroundColor = '';
        }, 1500);
    }, 2000);
}

// --- Navigation Helper ---
function handleNav(category) {
    // 1. Filter products
    renderProducts(category);

    // 2. Scroll to products section
    const productsSection = document.getElementById('products');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
    }

    // 3. Close mobile menu if open
    closeMobileMenu();
}

// Global Expose
window.openCheckout = openCheckout;
window.closeCheckout = closeCheckout;
window.selectPaymentMethod = selectPaymentMethod;
window.processPayment = processPayment;
window.scrollFlashSale = scrollFlashSale;
window.handleNav = handleNav;

function scrollFlashSale(direction) {
    const container = document.getElementById('flash-sale-container');
    const scrollAmount = 300; // Adjust as needed
    container.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
    });
}

// --- Render Helpers ---

function createProductCardHTML(product, index = 0, isWishlisted) {
    const actionHTML = getCardActionHTML(product);
    const delay = (index % 12) * 50;

    // Sale Badge Logic
    let badgesHTML = '';
    if (product.originalPrice) {
        const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        badgesHTML += `<div style="position: absolute; top: 10px; left: 10px; background: var(--danger); color: white; padding: 4px 8px; font-size: 0.75rem; border-radius: var(--radius-sm); z-index: 2;">-${discount}%</div>`;
    } else if (product.isNew) {
        badgesHTML += `<div style="position: absolute; top: 10px; left: 10px; background: var(--primary); color: white; padding: 4px 8px; font-size: 0.75rem; border-radius: var(--radius-sm); z-index: 2;">NEW</div>`;
    }

    // Price HTML
    let priceHTML = `<span class="product-price">$${product.price.toFixed(2)}</span>`;
    if (product.originalPrice) {
        priceHTML = `
            <div style="display: flex; flex-direction: column; align-items: flex-start;">
                <span class="product-price" style="color: var(--danger);">$${product.price.toFixed(2)}</span>
                <span style="text-decoration: line-through; color: var(--text-muted); font-size: 0.8rem;">$${product.originalPrice.toFixed(2)}</span>
            </div>
        `;
    }

    return `
    <article class="product-card reveal" style="transition-delay: ${delay}ms">
        ${badgesHTML}
        <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id}, event)">
            <i class="ph-${isWishlisted ? 'fill' : 'bold'} ph-heart"></i>
        </button>
        <div class="product-image-container" onclick="openQuickView(${product.id})">
            <img src="${product.image}" loading="lazy" alt="${product.name}" class="product-image">
        </div>
        <div class="product-info">
            <div class="product-meta">
                <span class="product-category">${product.category}</span>
                <span class="star-rating"><i class="ph-fill ph-star"></i> ${product.rating}</span>
            </div>
            <h3 class="product-title">${product.name}</h3>
            <div class="product-footer">
                ${priceHTML}
                <div class="product-actions" id="product-actions-${product.id}">
                    ${actionHTML}
                </div>
            </div>
        </div>
    </article>
    `;
}

function renderCollections() {
    const container = document.getElementById('collections-grid');
    if (!container) return;

    const collections = [
        { name: 'Fashion', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
        { name: 'Tech', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
        { name: 'Home', image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
        { name: 'Accessories', image: 'https://images.unsplash.com/photo-1509319117193-518da7277289?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' }
    ];

    container.innerHTML = collections.map(c => `
        <div class="collection-card" onclick="renderProducts('${c.name}'); document.getElementById('products').scrollIntoView();">
            <img src="${c.image}" alt="${c.name}">
            <div class="collection-overlay">
                <span class="collection-title">${c.name}</span>
            </div>
        </div>
    `).join('');
}

function renderAccessoriesPreview() {
    const container = document.getElementById('accessories-grid');
    if (!container) return;

    // Get 4 distinct accessories
    const items = products.filter(p => p.category === 'Accessories').slice(0, 4);

    container.innerHTML = items.map((p, i) => {
        return createProductCardHTML(p, i, wishlist.includes(p.id));
    }).join('');
}

function renderSalePreview() {
    const container = document.getElementById('sale-grid');
    if (!container) return;

    // Get 4 distinct sale items
    const items = products.filter(p => p.originalPrice).slice(0, 4);

    container.innerHTML = items.map((p, i) => {
        return createProductCardHTML(p, i, wishlist.includes(p.id));
    }).join('');
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Initial Render
    renderProducts();
    renderFlashSale();
    renderCollections();
    renderAccessoriesPreview();
    renderSalePreview();
    updateCart();
    startFlashSaleTimer();
});
