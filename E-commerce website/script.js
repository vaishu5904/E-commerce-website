// Sample product data - Multiple categories with brands
let products = [];
let allProducts = [];

// Fetch products from API
async function fetchProducts() {
    try {
        showLoading(true);
        const response = await fetch('https://fakestoreapi.com/products');
        const apiProducts = await response.json();
        
        // Transform API data to our format with Indian prices
        products = apiProducts.map(product => ({
            id: product.id,
            name: product.title,
            price: Math.round(product.price * 83), // Convert USD to INR (approx)
            category: capitalizeCategory(product.category),
            brand: getRandomBrand(product.category),
            image: product.image,
            description: product.description,
            rating: product.rating,
            // Additional details
            sizes: getRandomSizes(product.category),
            colors: getRandomColors(product.category),
            warranty: getWarranty(product.category),
            inStock: Math.random() > 0.2, // 80% in stock
            stockCount: Math.floor(Math.random() * 50) + 5,
            material: getMaterial(product.category),
            weight: `${(Math.random() * 2 + 0.1).toFixed(2)} kg`
        }));
        
        allProducts = [...products];
        displayProducts(products);
        showLoading(false);
    } catch (error) {
        console.error('Error fetching products:', error);
        showLoading(false);
        // Fallback to sample products if API fails
        loadSampleProducts();
    }
}

// Capitalize category names
function capitalizeCategory(category) {
    const categoryMap = {
        'electronics': 'Electronics',
        'jewelery': 'Fashion',
        "men's clothing": 'Fashion',
        "women's clothing": 'Fashion'
    };
    return categoryMap[category] || 'Accessories';
}

// Get random brand based on category
function getRandomBrand(category) {
    const brands = {
        'electronics': ['Sony', 'Samsung', 'Apple', 'LG', 'Dell', 'HP'],
        'jewelery': ['Tanishq', 'Malabar Gold', 'Kalyan Jewellers'],
        "men's clothing": ['Nike', 'Adidas', 'Puma', 'Levi\'s', 'H&M'],
        "women's clothing": ['Zara', 'H&M', 'Forever 21', 'Mango']
    };
    const brandList = brands[category] || ['Generic', 'Amazon Basics'];
    return brandList[Math.floor(Math.random() * brandList.length)];
}

// Get random sizes based on category
function getRandomSizes(category) {
    const sizeOptions = {
        'electronics': ['Standard'],
        'jewelery': ['Small', 'Medium', 'Large'],
        "men's clothing": ['S', 'M', 'L', 'XL', 'XXL'],
        "women's clothing": ['XS', 'S', 'M', 'L', 'XL']
    };
    return sizeOptions[category] || ['One Size'];
}

// Get random colors based on category
function getRandomColors(category) {
    const colorOptions = {
        'electronics': ['Black', 'White', 'Silver'],
        'jewelery': ['Gold', 'Silver', 'Rose Gold'],
        "men's clothing": ['Black', 'Blue', 'Grey', 'White', 'Navy'],
        "women's clothing": ['Red', 'Blue', 'Black', 'White', 'Pink', 'Green']
    };
    return colorOptions[category] || ['Black', 'White'];
}

// Get warranty based on category
function getWarranty(category) {
    const warranties = {
        'electronics': '1 Year Manufacturer Warranty',
        'jewelery': 'Lifetime Warranty',
        "men's clothing": '30 Days Return Policy',
        "women's clothing": '30 Days Return Policy'
    };
    return warranties[category] || '6 Months Warranty';
}

// Get material based on category
function getMaterial(category) {
    const materials = {
        'electronics': 'Plastic & Metal',
        'jewelery': 'Gold/Silver',
        "men's clothing": 'Cotton Blend',
        "women's clothing": 'Polyester Blend'
    };
    return materials[category] || 'Mixed Materials';
}

// Fallback sample products
function loadSampleProducts() {
    products = [
        { id: 1, name: "Wireless Headphones", price: 2499, category: "Electronics", brand: "Sony", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop" },
        { id: 2, name: "Smart Watch", price: 8999, category: "Electronics", brand: "Apple", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop" },
        { id: 3, name: "Bluetooth Speaker", price: 1999, category: "Electronics", brand: "JBL", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop" },
        { id: 4, name: "Webcam HD", price: 3499, category: "Electronics", brand: "Logitech", image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=300&fit=crop" },
        { id: 5, name: "Mechanical Keyboard", price: 3999, category: "Accessories", brand: "Logitech", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop" },
        { id: 6, name: "Wireless Mouse", price: 1299, category: "Accessories", brand: "Logitech", image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=300&fit=crop" },
        { id: 7, name: "Laptop Stand", price: 1499, category: "Accessories", brand: "Amazon Basics", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop" },
        { id: 8, name: "USB-C Cable", price: 599, category: "Accessories", brand: "Anker", image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&h=300&fit=crop" },
        { id: 9, name: "Gaming Mouse Pad", price: 799, category: "Accessories", brand: "Razer", image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&h=300&fit=crop" },
        { id: 10, name: "Portable SSD 1TB", price: 6999, category: "Accessories", brand: "Samsung", image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=400&h=300&fit=crop" },
        { id: 11, name: "Laptop Backpack", price: 2999, category: "Fashion", brand: "Nike", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop" },
        { id: 12, name: "Phone Case", price: 499, category: "Fashion", brand: "Spigen", image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=300&fit=crop" },
        { id: 13, name: "Sunglasses", price: 1499, category: "Fashion", brand: "Ray-Ban", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop" },
        { id: 14, name: "Leather Wallet", price: 899, category: "Fashion", brand: "Fossil", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=300&fit=crop" },
        { id: 15, name: "Coffee Mug Set", price: 699, category: "Home", brand: "IKEA", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=300&fit=crop" },
        { id: 16, name: "Table Lamp", price: 1799, category: "Home", brand: "Philips", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop" },
        { id: 17, name: "Wall Clock", price: 1299, category: "Home", brand: "IKEA", image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=400&h=300&fit=crop" },
        { id: 18, name: "Desk Organizer", price: 599, category: "Home", brand: "Amazon Basics", image: "https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=400&h=300&fit=crop" }
    ];
    allProducts = [...products];
    displayProducts(products);
}

// Show product details modal
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('productModal');
    const detailsContainer = document.getElementById('productDetails');
    
    const ratingStars = '⭐'.repeat(Math.round(product.rating?.rate || 4));
    const stockStatus = product.inStock ? 
        `<span style="color: #27ae60;">✓ In Stock (${product.stockCount} available)</span>` : 
        `<span style="color: #e74c3c;">✗ Out of Stock</span>`;
    
    detailsContainer.innerHTML = `
        <div class="product-detail-content">
            <div class="product-detail-left">
                <img src="${product.image}" alt="${product.name}" class="product-detail-image">
            </div>
            <div class="product-detail-right">
                <span class="category-badge">${product.category}</span>
                <h2>${product.name}</h2>
                <p class="brand-name" style="font-size: 1.1rem; margin: 0.5rem 0;">Brand: ${product.brand}</p>
                
                <div class="rating">
                    ${ratingStars} (${product.rating?.count || 0} reviews)
                </div>
                
                <p class="product-price" style="font-size: 2rem; margin: 1rem 0;">₹${product.price.toLocaleString('en-IN')}</p>
                
                <div class="product-specs">
                    <h3>Product Details:</h3>
                    <ul>
                        <li><strong>Description:</strong> ${product.description}</li>
                        <li><strong>Available Sizes:</strong> ${product.sizes.join(', ')}</li>
                        <li><strong>Available Colors:</strong> ${product.colors.join(', ')}</li>
                        <li><strong>Material:</strong> ${product.material}</li>
                        <li><strong>Weight:</strong> ${product.weight}</li>
                        <li><strong>Warranty:</strong> ${product.warranty}</li>
                        <li><strong>Stock Status:</strong> ${stockStatus}</li>
                    </ul>
                </div>
                
                <div class="product-actions">
                    <button class="add-to-cart" onclick="addToCart(${product.id}); closeProductModal();" ${!product.inStock ? 'disabled' : ''}>
                        ${product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Close product detail modal
function closeProductModal() {
    document.getElementById('productModal').style.display = 'none';
}

let cart = [];
let filteredProducts = [...products];
let filters = {
    category: 'all',
    brand: 'all',
    priceRange: 'all',
    searchTerm: ''
};
let currentUser = null;

// Check if user is logged in
function checkAuth() {
    const user = localStorage.getItem('currentUser');
    if (user) {
        currentUser = JSON.parse(user);
        document.getElementById('userDisplay').textContent = currentUser.name.split(' ')[0];
    }
}

// Show auth modal
function showAuthModal() {
    if (currentUser) {
        // User is logged in, show logout option
        if (confirm(`Logged in as ${currentUser.name}. Do you want to logout?`)) {
            logout();
        }
    } else {
        document.getElementById('authModal').style.display = 'block';
    }
}

// Close auth modal
function closeAuthModal() {
    document.getElementById('authModal').style.display = 'none';
}

// Show login form
function showLoginForm() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
    document.querySelectorAll('.auth-tab')[0].classList.add('active');
    document.querySelectorAll('.auth-tab')[1].classList.remove('active');
}

// Show register form
function showRegisterForm() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
    document.querySelectorAll('.auth-tab')[0].classList.remove('active');
    document.querySelectorAll('.auth-tab')[1].classList.add('active');
}

// Handle login
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = { name: user.name, email: user.email };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        document.getElementById('userDisplay').textContent = user.name.split(' ')[0];
        closeAuthModal();
        showNotification('Login successful! Welcome back ' + user.name);
    } else {
        alert('Invalid email or password!');
    }
}

// Handle register
function handleRegister(event) {
    event.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    // Get existing users
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if email already exists
    if (users.find(u => u.email === email)) {
        alert('Email already registered!');
        return;
    }
    
    // Add new user
    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    
    // Auto login
    currentUser = { name, email };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    document.getElementById('userDisplay').textContent = name.split(' ')[0];
    closeAuthModal();
    showNotification('Registration successful! Welcome ' + name);
}

// Logout
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    document.getElementById('userDisplay').textContent = 'Login';
    showNotification('Logged out successfully!');
}

// Display products
function displayProducts(productsToShow = products) {
    const grid = document.getElementById('productsGrid');
    const resultCount = document.getElementById('resultCount');
    
    if (productsToShow.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No products found</p>';
        resultCount.textContent = '0 products found';
        return;
    }
    
    resultCount.textContent = `${productsToShow.length} products found`;
    
    grid.innerHTML = productsToShow.map(product => `
        <div class="product-card" id="product-${product.id}">
            <span class="category-badge">${product.category}</span>
            <img src="${product.image}" alt="${product.name}" class="product-image" onclick="showProductDetails(${product.id})">
            <div class="product-info">
                <h3 onclick="showProductDetails(${product.id})" style="cursor: pointer;">${product.name}</h3>
                <p class="brand-name">${product.brand}</p>
                <p class="product-price">₹${product.price.toLocaleString('en-IN')}</p>
                <button class="view-details-btn" onclick="showProductDetails(${product.id})">View Details</button>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                <div class="added-message" id="added-${product.id}">✓ Added to Cart</div>
            </div>
        </div>
    `).join('');
}

// Apply all filters
function applyFilters() {
    filters.searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    filteredProducts = products.filter(product => {
        // Search filter
        const matchesSearch = filters.searchTerm === '' || 
            product.name.toLowerCase().includes(filters.searchTerm) || 
            product.category.toLowerCase().includes(filters.searchTerm) ||
            product.brand.toLowerCase().includes(filters.searchTerm);
        
        // Category filter
        const matchesCategory = filters.category === 'all' || product.category === filters.category;
        
        // Brand filter
        const matchesBrand = filters.brand === 'all' || product.brand === filters.brand;
        
        // Price range filter
        let matchesPrice = true;
        if (filters.priceRange === 'under500') {
            matchesPrice = product.price < 500;
        } else if (filters.priceRange === '500-1500') {
            matchesPrice = product.price >= 500 && product.price <= 1500;
        } else if (filters.priceRange === '1500-3000') {
            matchesPrice = product.price > 1500 && product.price <= 3000;
        } else if (filters.priceRange === 'above3000') {
            matchesPrice = product.price > 3000;
        }
        
        return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
    });
    
    displayProducts(filteredProducts);
}

// Filter by category
function filterByCategory(category) {
    filters.category = category;
    applyFilters();
}

// Filter by brand
function filterByBrand(brand) {
    filters.brand = brand;
    applyFilters();
}

// Filter by price
function filterByPrice(range) {
    filters.priceRange = range;
    applyFilters();
}

// Clear all filters
function clearFilters() {
    filters = {
        category: 'all',
        brand: 'all',
        priceRange: 'all',
        searchTerm: ''
    };
    document.getElementById('searchInput').value = '';
    document.getElementById('categoryFilter').value = 'all';
    document.getElementById('brandFilter').value = 'all';
    document.getElementById('priceFilter').value = 'all';
    applyFilters();
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartCount();
    showAddedMessage(productId);
    showNotification('Added to cart!');
}

// Show added message under product
function showAddedMessage(productId) {
    const message = document.getElementById(`added-${productId}`);
    message.style.display = 'block';
    setTimeout(() => {
        message.style.display = 'none';
    }, 2000);
}

// Update cart count
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-count').textContent = count;
}

// Show cart modal
function showCart() {
    const modal = document.getElementById('cartModal');
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <h4>${item.name}</h4>
                    <p>₹${item.price.toLocaleString('en-IN')} x ${item.quantity}</p>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `).join('');
    }
    
    updateCartTotal();
    modal.style.display = 'block';
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    showCart();
}

// Update cart total
function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cartTotal').textContent = total.toLocaleString('en-IN');
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        z-index: 1001;
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2000);
}

// Show/hide loading spinner
function showLoading(show) {
    const loader = document.getElementById('loader');
    if (show) {
        loader.style.display = 'flex';
    } else {
        loader.style.display = 'none';
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Check authentication status
    checkAuth();
    
    // Fetch products from API on page load
    fetchProducts();
    
    // Search on Enter key
    document.getElementById('searchInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            applyFilters();
        }
    });
    
    // Real-time search
    document.getElementById('searchInput').addEventListener('input', () => {
        applyFilters();
    });
    
    // Filter listeners
    document.getElementById('categoryFilter').addEventListener('change', (e) => {
        filterByCategory(e.target.value);
    });
    
    document.getElementById('brandFilter').addEventListener('change', (e) => {
        filterByBrand(e.target.value);
    });
    
    document.getElementById('priceFilter').addEventListener('change', (e) => {
        filterByPrice(e.target.value);
    });
    
    document.querySelector('.cart-link').addEventListener('click', (e) => {
        e.preventDefault();
        showCart();
    });
    
    document.querySelector('.close').addEventListener('click', () => {
        document.getElementById('cartModal').style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        const cartModal = document.getElementById('cartModal');
        const productModal = document.getElementById('productModal');
        const authModal = document.getElementById('authModal');
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
        if (e.target === productModal) {
            productModal.style.display = 'none';
        }
        if (e.target === authModal) {
            authModal.style.display = 'none';
        }
    });
    
    document.querySelector('.checkout-btn').addEventListener('click', () => {
        if (!currentUser) {
            alert('Please login to place an order!');
            showAuthModal();
            return;
        }
        
        if (cart.length > 0) {
            alert(`Order placed successfully! Thank you for shopping with us, ${currentUser.name}!`);
            cart = [];
            updateCartCount();
            document.getElementById('cartModal').style.display = 'none';
        } else {
            alert('Your cart is empty!');
        }
    });
});
