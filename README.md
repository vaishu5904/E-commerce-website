# ShopHub - E-commerce Website

A modern, fully-functional e-commerce website built with HTML, CSS, and JavaScript featuring real-time product fetching, advanced filtering, user authentication, and a beautiful UI.

## 🌟 Features

### 🛍️ Shopping Features
- **Dynamic Product Loading** - Fetches real products from FakeStore API
- **Advanced Search** - Search products by name, category, or brand
- **Smart Filters** - Filter by category, brand, and price range
- **Product Details** - Click any product to view complete details including:
  - Full description
  - Available sizes and colors
  - Material and weight information
  - Warranty details
  - Stock availability
  - Customer ratings
- **Shopping Cart** - Add/remove items with real-time cart updates
- **Cart Badge** - Shows number of items in cart

### 👤 User Authentication
- **Login System** - Secure login with email and password
- **Registration** - Create new account with validation
- **Password Confirmation** - Ensures password accuracy during registration
- **Persistent Login** - User stays logged in using localStorage
- **Logout Functionality** - Easy logout from navbar
- **Protected Checkout** - Must be logged in to place orders

### 🎨 Modern UI/UX
- **Gradient Design** - Beautiful purple gradient theme
- **Responsive Layout** - Works on desktop, tablet, and mobile
- **Smooth Animations** - Hover effects and transitions
- **Font Awesome Icons** - Professional icons throughout
- **Loading Spinner** - Shows while fetching products
- **Modal Windows** - For cart, product details, and authentication
- **Professional Footer** - With contact info and quick links

## 📁 Project Structure

```
E-commerce website/
│
├── index.html          # Main HTML file
├── style.css           # All styling and responsive design
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Edge, Safari)
- Internet connection (for API and Font Awesome icons)

### Installation

1. **Download the project files**
   - Download all files to a folder on your computer

2. **Open the website**
   - Double-click `index.html` to open in your default browser
   - OR right-click `index.html` → Open with → Choose your browser

3. **Start shopping!**
   - Browse products
   - Register an account
   - Add items to cart
   - Place orders

## 💻 Usage

### For Users

1. **Browse Products**
   - Scroll down to see all products
   - Products load automatically from the API

2. **Search & Filter**
   - Use the search bar to find specific products
   - Filter by category (Electronics, Fashion, Accessories, Home)
   - Filter by brand (Sony, Apple, Nike, etc.)
   - Filter by price range

3. **View Product Details**
   - Click on any product image or "View Details" button
   - See complete product information
   - Add to cart directly from details page

4. **Register/Login**
   - Click "Login" in the navigation bar
   - Switch to "Register" tab to create an account
   - Fill in your details and submit
   - Your account is saved in browser storage

5. **Shopping Cart**
   - Click "Cart" in navigation to view items
   - Remove items if needed
   - See total price
   - Click "Place Order" to checkout (requires login)

### For Developers

#### API Integration
The website uses **FakeStore API** (https://fakestoreapi.com) to fetch products:

```javascript
fetch('https://fakestoreapi.com/products')
```

- Free to use, no API key required
- Returns 20+ products with real data
- Prices converted from USD to INR (₹)

#### Local Storage
User data is stored in browser's localStorage:

```javascript
// Users array
localStorage.setItem('users', JSON.stringify(users));

// Current logged-in user
localStorage.setItem('currentUser', JSON.stringify(currentUser));
```

#### Customization

**Change Colors:**
Edit the gradient in `style.css`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

**Add More Products:**
Modify the `loadSampleProducts()` function in `script.js`

**Change Currency:**
Update the price conversion in `fetchProducts()`:
```javascript
price: Math.round(product.price * 83) // 83 is USD to INR rate
```

## 🔧 Technologies Used

- **HTML5** - Structure and content
- **CSS3** - Styling, animations, and responsive design
- **JavaScript (ES6+)** - Functionality and interactivity
- **FakeStore API** - Product data
- **Font Awesome 6.4.0** - Icons
- **LocalStorage API** - User authentication persistence

## 📱 Responsive Design

The website is fully responsive and works on:
- 📱 Mobile phones (320px and up)
- 📱 Tablets (768px and up)
- 💻 Laptops (1024px and up)
- 🖥️ Desktops (1440px and up)

## 🎯 Key Functions

### Product Management
- `fetchProducts()` - Fetches products from API
- `displayProducts()` - Renders products on page
- `applyFilters()` - Applies search and filter criteria
- `showProductDetails()` - Shows detailed product view

### Cart Management
- `addToCart()` - Adds product to cart
- `removeFromCart()` - Removes product from cart
- `updateCartCount()` - Updates cart badge
- `showCart()` - Displays cart modal

### Authentication
- `handleLogin()` - Processes login
- `handleRegister()` - Processes registration
- `checkAuth()` - Checks if user is logged in
- `logout()` - Logs out current user

## 🔒 Security Note

⚠️ **Important:** This is a demo project for learning purposes. The authentication system uses localStorage which is NOT secure for production websites. For real e-commerce sites, use:
- Backend server with proper authentication
- Encrypted password storage
- HTTPS protocol
- Secure payment gateways

## 🐛 Known Limitations

- User passwords are stored in plain text (localStorage)
- No real payment processing
- API products are limited to what FakeStore API provides
- No order history tracking
- No email verification

## 🚀 Future Enhancements

Potential features to add:
- [ ] Backend integration with Node.js/Express
- [ ] Database for products and users (MongoDB/PostgreSQL)
- [ ] Real payment gateway integration (Stripe/Razorpay)
- [ ] Order history and tracking
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Email notifications
- [ ] Admin panel for product management
- [ ] Multiple product images
- [ ] Product comparison feature

## 📄 License

This project is free to use for learning and educational purposes.

## 👨‍💻 Author

Created as a learning project for building modern e-commerce websites.

## 🙏 Acknowledgments

- **FakeStore API** - For providing free product data
- **Font Awesome** - For beautiful icons
- **Unsplash** - For product images (in fallback mode)

## 📞 Support

If you encounter any issues:
1. Make sure you have an active internet connection
2. Try clearing browser cache
3. Check browser console for errors (F12)
4. Ensure JavaScript is enabled in your browser

---

**Happy Shopping! 🛒**
