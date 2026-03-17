// retech hub — main javascript
// handles all page logic, cart, filtering, components, and smart features

'use strict';

// ── product database ──
const ProductDB = [
  {
    id: 1,
    name: 'iPhone 13 Pro',
    category: 'iphones',
    price: 449,
    originalPrice: 799,
    image: 'assets/iphone_13_pro.png',
    grade: 'Grade A',
    gradeLabel: 'Excellent',
    storage: '128GB',
    color: 'Graphite',
    batteryHealth: 94,
    warranty: '12 Months',
    isNew: true,
    description: 'The iPhone 13 Pro features a stunning ProMotion display and the A15 Bionic chip. Our certified refurbishment process ensures it looks and performs like new.'
  },
  {
    id: 2,
    name: 'iPhone 12',
    category: 'iphones',
    price: 329,
    originalPrice: 599,
    image: 'assets/iphone_12.png',
    grade: 'Grade A',
    gradeLabel: 'Excellent',
    storage: '64GB',
    color: 'Blue',
    batteryHealth: 91,
    warranty: '12 Months',
    isNew: false,
    description: 'A powerful and compact smartphone with an all-screen OLED display, A14 Bionic chip, and a dual-camera system. Fully restored to peak performance.'
  },
  {
    id: 3,
    name: 'iPhone 14',
    category: 'iphones',
    price: 549,
    originalPrice: 899,
    image: 'assets/iphone_14.png',
    grade: 'Grade A',
    gradeLabel: 'Excellent',
    storage: '128GB',
    color: 'Midnight',
    batteryHealth: 97,
    warranty: '12 Months',
    isNew: true,
    description: 'Featuring crash detection, emergency SOS via satellite, and a gorgeous Super Retina XDR display. Refurbished to the highest standard.'
  },
  {
    id: 4,
    name: 'iPhone 11',
    category: 'iphones',
    price: 249,
    originalPrice: 499,
    image: 'assets/iphone_11.png',
    grade: 'Grade B',
    gradeLabel: 'Good',
    storage: '64GB',
    color: 'White',
    batteryHealth: 87,
    warranty: '12 Months',
    isNew: false,
    description: 'The iPhone 11 combines excellent value with a dual-camera system and all-day battery life. Minor cosmetic wear with full functionality guaranteed.'
  },
  {
    id: 5,
    name: 'Samsung Galaxy S23',
    category: 'samsung',
    price: 479,
    originalPrice: 799,
    image: 'assets/samsung_s23.png',
    grade: 'Grade A',
    gradeLabel: 'Excellent',
    storage: '128GB',
    color: 'Phantom Black',
    batteryHealth: 95,
    warranty: '12 Months',
    isNew: true,
    description: 'Samsung\'s flagship with Snapdragon 8 Gen 2, a 50MP camera system, and dynamic AMOLED 2X display. Certified refurbished condition.'
  },
  {
    id: 6,
    name: 'Samsung Galaxy S22',
    category: 'samsung',
    price: 349,
    originalPrice: 649,
    image: 'assets/samsung_s22.png',
    grade: 'Grade A',
    gradeLabel: 'Excellent',
    storage: '128GB',
    color: 'Green',
    batteryHealth: 92,
    warranty: '12 Months',
    isNew: false,
    description: 'Compact flagship with a brilliant display, pro-grade cameras, and powerful performance. Meticulously refurbished with premium results.'
  },
  {
    id: 7,
    name: 'Samsung Galaxy S21 FE',
    category: 'samsung',
    price: 269,
    originalPrice: 499,
    image: 'assets/samsung_s21_fe.png',
    grade: 'Grade B',
    gradeLabel: 'Good',
    storage: '128GB',
    color: 'Lavender',
    batteryHealth: 89,
    warranty: '12 Months',
    isNew: false,
    description: 'Fan edition delivers flagship features at a great price. Triple camera system, 120Hz display, and all-day battery. Light signs of use.'
  },
  {
    id: 8,
    name: 'Google Pixel 8',
    category: 'google pixel',
    price: 419,
    originalPrice: 699,
    image: 'assets/pixel_8.png',
    grade: 'Grade A',
    gradeLabel: 'Excellent',
    storage: '128GB',
    color: 'Obsidian',
    batteryHealth: 96,
    warranty: '12 Months',
    isNew: true,
    description: 'Google\'s AI-powered phone with the Tensor G3 chip, stunning camera with Magic Eraser, and 7 years of updates. Like-new refurbished condition.'
  },
  {
    id: 9,
    name: 'Google Pixel 7',
    category: 'google pixel',
    price: 299,
    originalPrice: 549,
    image: 'assets/pixel_7.png',
    grade: 'Grade A',
    gradeLabel: 'Excellent',
    storage: '128GB',
    color: 'Snow',
    batteryHealth: 93,
    warranty: '12 Months',
    isNew: false,
    description: 'Pure Android experience with the Tensor G2 chip and Google\'s best-in-class computational photography. Expertly refurbished.'
  },
  {
    id: 10,
    name: 'Google Pixel 6a',
    category: 'google pixel',
    price: 199,
    originalPrice: 349,
    image: 'assets/pixel_6a.png',
    grade: 'Grade B',
    gradeLabel: 'Good',
    storage: '128GB',
    color: 'Charcoal',
    batteryHealth: 88,
    warranty: '12 Months',
    isNew: false,
    description: 'An incredible value with Google Tensor chip performance, excellent cameras, and a beautiful OLED display at an unbeatable price.'
  },
  {
    id: 11,
    name: 'iPad Air (5th Gen)',
    category: 'ipads/tablets',
    price: 429,
    originalPrice: 749,
    image: 'assets/ipad_air.png',
    grade: 'Grade A',
    gradeLabel: 'Excellent',
    storage: '64GB',
    color: 'Space Grey',
    batteryHealth: 95,
    warranty: '12 Months',
    isNew: true,
    description: 'Powered by Apple M1 chip with a stunning 10.9-inch Liquid Retina display. Perfect for creativity and productivity. Refurbished to mint condition.'
  },
  {
    id: 12,
    name: 'iPad (9th Gen)',
    category: 'ipads/tablets',
    price: 229,
    originalPrice: 399,
    image: 'assets/ipad_9th.png',
    grade: 'Grade A',
    gradeLabel: 'Excellent',
    storage: '64GB',
    color: 'Silver',
    batteryHealth: 92,
    warranty: '12 Months',
    isNew: false,
    description: 'The most popular iPad with the A13 Bionic chip, 10.2-inch Retina display, and support for Apple Pencil. Reliable and affordable.'
  },
  {
    id: 13,
    name: 'Samsung Galaxy Tab S8',
    category: 'ipads/tablets',
    price: 379,
    originalPrice: 649,
    image: 'assets/samsung_tab_s8.png',
    grade: 'Grade A',
    gradeLabel: 'Excellent',
    storage: '128GB',
    color: 'Graphite',
    batteryHealth: 94,
    warranty: '12 Months',
    isNew: false,
    description: 'Samsung\'s premium tablet with an 11-inch LTPS TFT display, S Pen included, and Snapdragon 8 Gen 1 processor. Fully refurbished.'
  },
  {
    id: 14,
    name: 'Premium Phone Case',
    category: 'accessories',
    price: 19,
    originalPrice: 39,
    image: 'assets/phone_case.png',
    grade: 'New',
    gradeLabel: 'Brand New',
    storage: 'N/A',
    color: 'Clear',
    batteryHealth: null,
    warranty: '6 Months',
    isNew: true,
    description: 'Crystal-clear protective case with shock-absorbing corners. Compatible with most recent iPhone and Samsung models. Brand new, sealed packaging.'
  },
  {
    id: 15,
    name: 'Wireless Charging Pad',
    category: 'accessories',
    price: 24,
    originalPrice: 49,
    image: 'assets/wireless_charger.png',
    grade: 'New',
    gradeLabel: 'Brand New',
    storage: 'N/A',
    color: 'Black',
    batteryHealth: null,
    warranty: '6 Months',
    isNew: true,
    description: '15W fast wireless charging pad compatible with all Qi-enabled devices. Sleek and compact design with LED indicator. Brand new in box.'
  },
  {
    id: 16,
    name: 'USB-C Fast Charger',
    category: 'accessories',
    price: 14,
    originalPrice: 29,
    image: 'assets/usb_c_charger.png',
    grade: 'New',
    gradeLabel: 'Brand New',
    storage: 'N/A',
    color: 'White',
    batteryHealth: null,
    warranty: '6 Months',
    isNew: false,
    description: '20W USB-C PD fast charger. Compatible with iPhones, Samsung, and Pixel devices. Compact design for travel. Cable included.'
  },
  {
    id: 17,
    name: 'iPhone 13',
    category: 'iphones',
    price: 389,
    originalPrice: 699,
    image: 'assets/iphone_13.png',
    grade: 'Grade A',
    gradeLabel: 'Excellent',
    storage: '128GB',
    color: 'Pink',
    batteryHealth: 93,
    warranty: '12 Months',
    isNew: false,
    description: 'The iPhone 13 with a cinematic mode camera, A15 Bionic chip, and all-day battery life. Beautifully refurbished to like-new condition.'
  },
  {
    id: 18,
    name: 'Samsung Galaxy A54',
    category: 'samsung',
    price: 219,
    originalPrice: 399,
    image: 'assets/samsung_a54.png',
    grade: 'Grade C',
    gradeLabel: 'Fair',
    storage: '128GB',
    color: 'Awesome Graphite',
    batteryHealth: 84,
    warranty: '12 Months',
    isNew: false,
    description: 'Excellent mid-range phone with a Super AMOLED display, triple camera system, and long-lasting battery. Visible signs of use but fully functional.'
  }
];

// ── helper functions ──
function getProductById(id) {
  return ProductDB.find(p => p.id === parseInt(id));
}

function getNewArrivals() {
  return ProductDB.filter(p => p.isNew);
}

function searchProducts(query) {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return ProductDB.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.color.toLowerCase().includes(q) ||
    p.grade.toLowerCase().includes(q)
  );
}

// ── cart object ──
const Cart = {
  items: JSON.parse(localStorage.getItem('retech_cart')) || [],

  add(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const existing = this.items.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.push({ ...product, quantity: 1 });
    }
    this.save();
    this.updateCount();
    this.showNotification(product.name + ' added to cart');
  },

  remove(productId) {
    this.items = this.items.filter(item => item.id !== parseInt(productId));
    this.save();
    this.updateCount();
    this.renderCart();
  },

  save() {
    localStorage.setItem('retech_cart', JSON.stringify(this.items));
  },

  getSubtotal() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },

  getShipping() {
    return this.getSubtotal() >= 50 ? 0 : 4.99;
  },

  getTotal() {
    return this.getSubtotal() + this.getShipping();
  },

  getItemCount() {
    return this.items.reduce((count, item) => count + item.quantity, 0);
  },

  updateCount() {
    const badges = document.querySelectorAll('.cart-count');
    const count = this.getItemCount();
    badges.forEach(badge => {
      badge.textContent = count;
      badge.classList.toggle('show', count > 0);
    });
  },

  showNotification(message, title = 'Added to Cart', icon = 'ph-check-circle') {
    // remove existing toast if any
    const existing = document.querySelector('.notification-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'notification-toast';
    toast.innerHTML = `
      <span class="toast-icon"><i class="ph ${icon}"></i></span>
      <div class="toast-content">
        <h4>${title}</h4>
        <p>${message}</p>
      </div>
    `;
    document.body.appendChild(toast);

    // trigger slide-in
    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    // auto hide after 3 seconds
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  },

  renderCart() {
    const cartItemsEl = document.getElementById('cart-items');
    const cartSummaryEl = document.getElementById('cart-summary');
    const cartEmptyEl = document.getElementById('cart-empty');
    const cartContentEl = document.getElementById('cart-content');

    if (!cartItemsEl) return;

    if (this.items.length === 0) {
      if (cartContentEl) cartContentEl.style.display = 'none';
      if (cartEmptyEl) cartEmptyEl.style.display = 'block';
      return;
    }

    if (cartContentEl) cartContentEl.style.display = 'grid';
    if (cartEmptyEl) cartEmptyEl.style.display = 'none';

    cartItemsEl.innerHTML = this.items.map(item => `
      <div class="cart-item">
        <div class="cart-item-image">
          <img src="${item.image}" alt="${item.name}" onerror="this.src='assets/placeholder.png'">
        </div>
        <div class="cart-item-details">
          <h3>${item.name}</h3>
          <p class="item-meta">${item.grade} · ${item.storage} · ${item.color}</p>
          <p class="item-price">£${item.price.toFixed(2)}</p>
        </div>
        <button class="cart-item-remove" onclick="Cart.remove(${item.id})" aria-label="Remove item">
          <i class="ph ph-x"></i> Remove
        </button>
      </div>
    `).join('');

    if (cartSummaryEl) {
      const subtotal = this.getSubtotal();
      const shipping = this.getShipping();
      const total = subtotal + shipping;

      cartSummaryEl.innerHTML = `
        <h3>Order Summary</h3>
        <div class="summary-row">
          <span>Subtotal</span>
          <span>£${subtotal.toFixed(2)}</span>
        </div>
        <div class="summary-row">
          <span>Shipping</span>
          <span>${shipping === 0 ? 'Free' : '£' + shipping.toFixed(2)}</span>
        </div>
        <div class="summary-row total">
          <span>Total</span>
          <span>£${total.toFixed(2)}</span>
        </div>
        <a href="checkout.html" class="btn btn-primary btn-block" style="margin-top: 1.5rem;">Proceed to Checkout</a>
        <a href="shop.html" class="btn btn-outline btn-block" style="margin-top: 0.5rem;">Continue Shopping</a>
      `;
    }
  },

  clear() {
    this.items = [];
    this.save();
    this.updateCount();
  }
};

// ── filters object ──
const Filters = {
  currentCategory: 'all',
  currentSort: 'default',

  renderProducts(products, container) {
    if (!container) return;

    if (products.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-icon">📱</div>
          <h3>No products found</h3>
          <p>Try adjusting your filters or search query.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = products.map((product, index) => {
      // generate star rating based on grade
      const gradeRatings = { 'Grade A': 5, 'Grade A-': 4.5, 'Grade B+': 4, 'Grade B': 3.5, 'Grade C': 3 };
      const rating = gradeRatings[product.grade] || 4;
      const fullStars = Math.floor(rating);
      const hasHalf = rating % 1 !== 0;
      let stars = '';
      for (let i = 0; i < fullStars; i++) stars += '<i class="ph-fill ph-star"></i>';
      if (hasHalf) stars += '<i class="ph-fill ph-star-half"></i>';
      for (let i = fullStars + (hasHalf ? 1 : 0); i < 5; i++) stars += '<i class="ph ph-star"></i>';

      const savingsPercent = Math.round((1 - product.price / product.originalPrice) * 100);

      return `
      <div class="product-card reveal reveal-delay-${(index % 4) + 1}">
        <a href="product.html?id=${product.id}" class="product-card-link">
          <div class="product-card-image">
            ${product.isNew ? '<span class="product-badge badge-new">New</span>' : ''}
            <span class="product-badge badge-grade" style="left: auto; right: 12px;">${product.grade}</span>
            <img src="${product.image}" alt="${product.name}" onerror="this.src='assets/placeholder.png'">
          </div>
          <div class="product-card-info">
            <span class="product-category">${product.category}</span>
            <h3>${product.name}</h3>
            <div class="product-stars">${stars} <span class="rating-text">${rating.toFixed(1)}</span></div>
            <div class="product-meta">
              <span class="product-meta-tag">${product.storage}</span>
              <span class="product-meta-tag">${product.color}</span>
              ${product.batteryHealth ? `<span class="product-meta-tag">🔋 ${product.batteryHealth}%</span>` : ''}
            </div>
            <div class="product-price">
              <span class="current-price">£${product.price.toFixed(2)}</span>
              <span class="original-price">£${product.originalPrice.toFixed(2)}</span>
              <span class="savings-tag">-${savingsPercent}%</span>
            </div>
          </div>
        </a>
        <button class="card-add-to-cart" onclick="event.preventDefault(); event.stopPropagation(); Cart.add(${product.id});">
          <i class="ph ph-shopping-cart-simple"></i> Add to Cart
        </button>
      </div>
    `}).join('');

    // re-init scroll reveal for new cards
    initScrollReveal();
  },

  filterProducts(category) {
    this.currentCategory = category;

    // update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === category);
    });

    let filtered = category === 'all'
      ? [...ProductDB]
      : ProductDB.filter(p => p.category === category);

    filtered = this.sortProducts(filtered);

    const grid = document.getElementById('products-grid');
    const count = document.getElementById('results-count');
    if (count) count.textContent = `${filtered.length} product${filtered.length !== 1 ? 's' : ''} found`;

    this.renderProducts(filtered, grid);
  },

  sortProducts(products) {
    const sorted = [...products];
    switch (this.currentSort) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        sorted.sort((a, b) => b.isNew - a.isNew);
        break;
      default:
        break;
    }
    return sorted;
  },

  init() {
    // filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.filterProducts(btn.dataset.category);
      });
    });

    // sort select
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        this.currentSort = e.target.value;
        this.filterProducts(this.currentCategory);
      });
    }

    // check for url category param
    const urlParams = new URLSearchParams(window.location.search);
    const cat = urlParams.get('category');
    this.filterProducts(cat || 'all');
  }
};

// ── components object ──
const Components = {
  headerHTML() {
    return `
      <div class="announcement-bar">
        🌿 Sustainable tech — every purchase saves a device from landfill. <span>Free shipping over £50!</span>
      </div>
      <nav class="navbar">
        <div class="container">
          <a href="index.html" class="nav-logo">Re<span class="logo-accent">Tech</span> Hub</a>
          <div class="nav-links">
            <a href="index.html">Home</a>
            <a href="shop.html">Shop</a>
            <a href="about.html">About</a>
            <a href="contact.html">Contact</a>
          </div>
          <div class="nav-icons">
            <a href="search.html" class="nav-icon" aria-label="Search">
              <i class="ph ph-magnifying-glass"></i>
            </a>
            <a href="account.html" class="nav-icon" aria-label="Account">
              <i class="ph ph-user"></i>
            </a>
            <a href="cart.html" class="nav-icon" aria-label="Cart">
              <i class="ph ph-bag"></i>
              <span class="cart-count">0</span>
            </a>
            <button class="hamburger" aria-label="Menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </nav>
      <div class="mobile-menu">
        <a href="index.html">Home</a>
        <a href="shop.html">Shop</a>
        <a href="about.html">About</a>
        <a href="contact.html">Contact</a>
        <a href="search.html">Search</a>
        <a href="account.html">Account</a>
        <a href="cart.html">Cart</a>
      </div>
    `;
  },

  footerHTML() {
    return `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="nav-logo">Re<span class="logo-accent">Tech</span> Hub</div>
            <p>Premium refurbished tech with a 12-month warranty. Sustainable choices for a better planet.</p>
            <div class="footer-social">
              <a href="#" aria-label="Twitter"><i class="ph ph-x-logo"></i></a>
              <a href="#" aria-label="Instagram"><i class="ph ph-instagram-logo"></i></a>
              <a href="#" aria-label="Facebook"><i class="ph ph-facebook-logo"></i></a>
              <a href="#" aria-label="LinkedIn"><i class="ph ph-linkedin-logo"></i></a>
            </div>
          </div>
          <div class="footer-col">
            <h4>Shop</h4>
            <a href="shop.html?category=iphones">iPhones</a>
            <a href="shop.html?category=samsung">Samsung</a>
            <a href="shop.html?category=google pixel">Google Pixel</a>
            <a href="shop.html?category=ipads/tablets">iPads & Tablets</a>
            <a href="shop.html?category=accessories">Accessories</a>
          </div>
          <div class="footer-col">
            <h4>Company</h4>
            <a href="about.html">About Us</a>
            <a href="contact.html">Contact</a>
            <a href="#">Careers</a>
            <a href="#">Blog</a>
          </div>
          <div class="footer-col">
            <h4>Support</h4>
            <a href="#">FAQ</a>
            <a href="#">Shipping</a>
            <a href="#">Returns</a>
            <a href="#">Warranty</a>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© ${new Date().getFullYear()} ReTech Hub. All rights reserved. Built with 💚 for the planet.</p>
        </div>
      </div>
    `;
  },

  render() {
    const header = document.getElementById('app-header');
    const footer = document.getElementById('app-footer');
    if (header) header.innerHTML = this.headerHTML();
    if (footer) footer.innerHTML = this.footerHTML();
  }
};

// ── smart features ──

// scroll reveal using intersection observer
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal:not(.revealed)');
  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach(el => observer.observe(el));
}

// back to top button
function initBackToTop() {
  const btn = document.createElement('button');
  btn.className = 'back-to-top';
  btn.innerHTML = '<i class="ph ph-arrow-up"></i>';
  btn.setAttribute('aria-label', 'Back to top');
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 300);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// social proof notifications
function initSocialProof() {
  const cities = ['London', 'Manchester', 'Birmingham', 'Leeds', 'Glasgow', 'Bristol', 'Liverpool', 'Edinburgh', 'Cardiff', 'Belfast', 'Dublin', 'Brighton'];

  setInterval(() => {
    // 25% chance of showing
    if (Math.random() > 0.25) return;

    const randomProduct = ProductDB[Math.floor(Math.random() * ProductDB.length)];
    const randomCity = cities[Math.floor(Math.random() * cities.length)];

    // remove existing proof toast
    const existing = document.querySelector('.social-proof-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'social-proof-toast';
    toast.innerHTML = `
      <img src="${randomProduct.image}" alt="${randomProduct.name}" onerror="this.style.display='none'">
      <div>
        <p>Someone in <strong>${randomCity}</strong> just purchased <strong>${randomProduct.name}</strong></p>
        <span class="proof-time">${Math.floor(Math.random() * 10) + 1} minutes ago</span>
      </div>
    `;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 5000);
  }, 50000);
}

// recently viewed tracking
function trackRecentlyViewed(productId) {
  let recent = JSON.parse(localStorage.getItem('retech_recent')) || [];
  recent = recent.filter(id => id !== productId);
  recent.unshift(productId);
  recent = recent.slice(0, 8); // keep only 8 most recent
  localStorage.setItem('retech_recent', JSON.stringify(recent));
}

function getRecentlyViewed() {
  const ids = JSON.parse(localStorage.getItem('retech_recent')) || [];
  return ids.map(id => getProductById(id)).filter(Boolean);
}

// search suggestions
function initSearchSuggestions(inputEl, suggestionsEl) {
  if (!inputEl || !suggestionsEl) return;

  let debounceTimer;
  inputEl.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const query = inputEl.value.trim();
      if (query.length < 2) {
        suggestionsEl.classList.remove('show');
        return;
      }

      const results = searchProducts(query).slice(0, 5);
      if (results.length === 0) {
        suggestionsEl.classList.remove('show');
        return;
      }

      suggestionsEl.innerHTML = results.map(p => `
        <a href="product.html?id=${p.id}" class="suggestion-item">
          <img src="${p.image}" alt="${p.name}" onerror="this.style.display='none'">
          <div class="suggestion-info">
            <h4>${p.name}</h4>
            <p>£${p.price.toFixed(2)} · ${p.grade}</p>
          </div>
        </a>
      `).join('');
      suggestionsEl.classList.add('show');
    }, 300);
  });

  // close suggestions on click outside
  document.addEventListener('click', (e) => {
    if (!inputEl.contains(e.target) && !suggestionsEl.contains(e.target)) {
      suggestionsEl.classList.remove('show');
    }
  });
}

// ── navbar initialization ──
function initNavbar() {
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const navbar = document.querySelector('.navbar');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      // lock body scroll when mobile menu is open
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // close menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // add scrolled class on scroll
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 10);
    });
  }

  // highlight active nav link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) link.classList.add('active');
  });
}

// ── page-specific initializers ──

function initHomepage() {
  // render featured products (new arrivals)
  const grid = document.getElementById('featured-products');
  if (grid) {
    const featured = getNewArrivals().slice(0, 4);
    Filters.renderProducts(featured, grid);
  }

  // newsletter form — saves locally only
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      const email = emailInput.value.trim();
      if (!email) return;

      const subs = JSON.parse(localStorage.getItem('retech_newsletter')) || [];
      subs.push({ email, date: new Date().toISOString() });
      localStorage.setItem('retech_newsletter', JSON.stringify(subs));
      emailInput.value = '';
      Cart.showNotification('You\'ll receive our latest deals and tips.', 'Subscribed! 🎉', 'ph-envelope-simple');
    });
  }
}

function initShop() {
  Filters.init();
}

function initProduct() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');
  const container = document.getElementById('product-detail');

  if (!productId || !container) return;

  const product = getProductById(productId);
  if (!product) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <div class="empty-icon">🔍</div>
        <h3>Product not found</h3>
        <p>The product you're looking for doesn't exist or has been removed.</p>
        <a href="shop.html" class="btn btn-primary" style="margin-top: 1rem;">Browse Shop</a>
      </div>
    `;
    return;
  }

  // track recently viewed
  trackRecentlyViewed(product.id);

  // update page title
  document.title = product.name + ' — ReTech Hub';

  const savings = product.originalPrice - product.price;
  const savingsPercent = Math.round((savings / product.originalPrice) * 100);

  container.innerHTML = `
    <div class="product-detail-image">
      <img src="${product.image}" alt="${product.name}" onerror="this.src='assets/placeholder.png'">
    </div>
    <div class="product-detail-info">
      <span class="product-category">${product.category}</span>
      <h1>${product.name}</h1>
      <div class="detail-price-block">
        <span class="current-price">£${product.price.toFixed(2)}</span>
        <span class="original-price">£${product.originalPrice.toFixed(2)}</span>
        <span class="savings-badge">Save ${savingsPercent}% (£${savings.toFixed(2)})</span>
      </div>
      <p>${product.description}</p>
      <div class="product-specs">
        <div class="spec-item">
          <div class="spec-label">Condition</div>
          <div class="spec-value">${product.grade} — ${product.gradeLabel}</div>
        </div>
        <div class="spec-item">
          <div class="spec-label">Storage</div>
          <div class="spec-value">${product.storage}</div>
        </div>
        <div class="spec-item">
          <div class="spec-label">Color</div>
          <div class="spec-value">${product.color}</div>
        </div>
        ${product.batteryHealth ? `
        <div class="spec-item">
          <div class="spec-label">Battery Health</div>
          <div class="spec-value">${product.batteryHealth}%</div>
        </div>` : ''}
        <div class="spec-item">
          <div class="spec-label">Warranty</div>
          <div class="spec-value">${product.warranty}</div>
        </div>
      </div>
      <button class="btn btn-primary btn-lg" onclick="Cart.add(${product.id})" id="add-to-cart-btn">
        Add to Cart — £${product.price.toFixed(2)}
      </button>
    </div>
  `;

  // render recently viewed
  const recentSection = document.getElementById('recently-viewed');
  if (recentSection) {
    const recent = getRecentlyViewed().filter(p => p.id !== product.id).slice(0, 4);
    if (recent.length > 0) {
      recentSection.style.display = 'block';
      const recentGrid = document.getElementById('recent-products-grid');
      if (recentGrid) Filters.renderProducts(recent, recentGrid);
    }
  }
}

function initCart() {
  Cart.renderCart();
}

function initCheckout() {
  const checkoutContent = document.getElementById('checkout-content');
  const checkoutEmpty = document.getElementById('checkout-empty');

  if (Cart.items.length === 0) {
    if (checkoutContent) checkoutContent.style.display = 'none';
    if (checkoutEmpty) checkoutEmpty.style.display = 'block';
    return;
  }

  // render order summary
  renderCheckoutSummary();

  // promo code logic
  let appliedPromo = null;
  const promoInput = document.getElementById('promo-input');
  const promoBtn = document.getElementById('promo-btn');
  const promoMsg = document.getElementById('promo-message');

  if (promoBtn) {
    promoBtn.addEventListener('click', () => {
      const code = promoInput.value.trim().toUpperCase();
      if (code === 'RETECH20') {
        appliedPromo = { type: 'percent', value: 20, code };
        promoMsg.textContent = '✓ 20% discount applied!';
        promoMsg.className = 'promo-message success';
      } else if (code === 'FREESHIP') {
        appliedPromo = { type: 'freeship', code };
        promoMsg.textContent = '✓ Free shipping applied!';
        promoMsg.className = 'promo-message success';
      } else {
        appliedPromo = null;
        promoMsg.textContent = '✕ Invalid promo code';
        promoMsg.className = 'promo-message error';
      }
      renderCheckoutSummary(appliedPromo);
    });
  }

  // delivery method selection
  document.querySelectorAll('.delivery-option').forEach(option => {
    option.addEventListener('click', () => {
      document.querySelectorAll('.delivery-option').forEach(o => o.classList.remove('selected'));
      option.classList.add('selected');
      const radio = option.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;
    });
  });

  // card number formatting and type detection
  const cardInput = document.getElementById('card-number');
  const cardTypeIcon = document.getElementById('card-type-icon');
  if (cardInput) {
    cardInput.addEventListener('input', (e) => {
      let val = e.target.value.replace(/\D/g, '').substring(0, 16);
      // format with spaces every 4 digits
      val = val.replace(/(\d{4})(?=\d)/g, '$1 ');
      e.target.value = val;

      // detect card type
      const num = val.replace(/\s/g, '');
      if (cardTypeIcon) {
        if (num.startsWith('4')) {
          cardTypeIcon.textContent = '💳 Visa';
          cardTypeIcon.classList.add('show');
        } else if (num.startsWith('5') || num.startsWith('2')) {
          cardTypeIcon.textContent = '💳 MC';
          cardTypeIcon.classList.add('show');
        } else {
          cardTypeIcon.classList.remove('show');
        }
      }
    });
  }

  // expiry formatting
  const expiryInput = document.getElementById('card-expiry');
  if (expiryInput) {
    expiryInput.addEventListener('input', (e) => {
      let val = e.target.value.replace(/\D/g, '').substring(0, 4);
      if (val.length >= 2) val = val.substring(0, 2) + '/' + val.substring(2);
      e.target.value = val;
    });
  }

  // payment form submission
  const paymentForm = document.getElementById('checkout-form');
  if (paymentForm) {
    paymentForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // basic validation
      const name = document.getElementById('ship-name')?.value.trim();
      const email = document.getElementById('ship-email')?.value.trim();
      const address = document.getElementById('ship-address')?.value.trim();
      const city = document.getElementById('ship-city')?.value.trim();
      const postcode = document.getElementById('ship-postcode')?.value.trim();

      if (!name || !email || !address || !city || !postcode) {
        alert('Please fill in all shipping details.');
        return;
      }

      // build order object
      const order = {
        id: 'ORD-' + Date.now(),
        date: new Date().toISOString(),
        items: Cart.items,
        subtotal: Cart.getSubtotal(),
        shipping: appliedPromo?.type === 'freeship' ? 0 : Cart.getShipping(),
        discount: appliedPromo?.type === 'percent' ? Cart.getSubtotal() * (appliedPromo.value / 100) : 0,
        total: 0,
        status: 'Confirmed',
        shippingAddress: { name, email, address, city, postcode }
      };
      order.total = order.subtotal - order.discount + order.shipping;

      // send order confirmation email via emailjs
      if (typeof emailjs !== 'undefined') {
        const itemsList = order.items.map(i => `${i.name} (${i.storage}, ${i.color}) — £${i.price.toFixed(2)}`).join('\n');
        emailjs.send('service_cdne8jd', 'template_ak001bi', {
          to_email: email,
          customer_name: name,
          order_id: order.id,
          order_items: itemsList,
          order_subtotal: '£' + order.subtotal.toFixed(2),
          order_shipping: order.shipping === 0 ? 'Free' : '£' + order.shipping.toFixed(2),
          order_discount: order.discount > 0 ? '-£' + order.discount.toFixed(2) : 'None',
          order_total: '£' + order.total.toFixed(2),
          shipping_address: `${address}, ${city}, ${postcode}`
        }).catch(() => {
          // silently fail — order still goes through
        });
      }

      // save order to localstorage
      const orders = JSON.parse(localStorage.getItem('retech_orders')) || [];
      orders.push(order);
      localStorage.setItem('retech_orders', JSON.stringify(orders));

      // try to save to firestore if available
      if (window.DatabaseService) {
        window.DatabaseService.saveOrder(order).catch(() => {
          // silently fail — order is already in localstorage
        });
      }

      // clear cart and redirect
      Cart.clear();
      window.location.href = 'index.html?order=' + order.id;
    });
  }
}

function renderCheckoutSummary(promo) {
  const summaryEl = document.getElementById('checkout-summary');
  if (!summaryEl) return;

  let subtotal = Cart.getSubtotal();
  let shipping = Cart.getShipping();
  let discount = 0;

  if (promo) {
    if (promo.type === 'percent') {
      discount = subtotal * (promo.value / 100);
    } else if (promo.type === 'freeship') {
      shipping = 0;
    }
  }

  const total = subtotal - discount + shipping;

  summaryEl.innerHTML = `
    <h3>Order Summary</h3>
    ${Cart.items.map(item => `
      <div class="summary-row">
        <span>${item.name} × ${item.quantity}</span>
        <span>£${(item.price * item.quantity).toFixed(2)}</span>
      </div>
    `).join('')}
    <div class="summary-row" style="border-top: 1px solid var(--border-color); padding-top: 1rem; margin-top: 0.5rem;">
      <span>Subtotal</span>
      <span>£${subtotal.toFixed(2)}</span>
    </div>
    ${discount > 0 ? `
    <div class="summary-row" style="color: var(--success-color);">
      <span>Discount (${promo.code})</span>
      <span>-£${discount.toFixed(2)}</span>
    </div>` : ''}
    <div class="summary-row">
      <span>Shipping</span>
      <span>${shipping === 0 ? 'Free' : '£' + shipping.toFixed(2)}</span>
    </div>
    <div class="summary-row total">
      <span>Total</span>
      <span>£${total.toFixed(2)}</span>
    </div>
  `;
}

function initSearch() {
  const searchInput = document.getElementById('search-input');
  const searchSuggestions = document.getElementById('search-suggestions');
  const searchGrid = document.getElementById('search-results-grid');
  const searchCount = document.getElementById('search-results-count');

  if (!searchInput) return;

  initSearchSuggestions(searchInput, searchSuggestions);

  let debounceTimer;
  searchInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const query = searchInput.value.trim();
      if (query.length < 2) {
        if (searchGrid) searchGrid.innerHTML = '';
        if (searchCount) searchCount.textContent = '';
        return;
      }

      const results = searchProducts(query);
      if (searchCount) {
        searchCount.textContent = `${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"`;
      }
      Filters.renderProducts(results, searchGrid);
    }, 300);
  });

  // check for query param
  const urlParams = new URLSearchParams(window.location.search);
  const q = urlParams.get('q');
  if (q) {
    searchInput.value = q;
    searchInput.dispatchEvent(new Event('input'));
  }
}

function initContact() {
  const contactForm = document.getElementById('contact-form');
  const formMessage = document.getElementById('form-message');

  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contact-name')?.value.trim();
    const email = document.getElementById('contact-email')?.value.trim();
    const subject = document.getElementById('contact-subject')?.value.trim();
    const message = document.getElementById('contact-message')?.value.trim();

    if (!name || !email || !subject || !message) {
      if (formMessage) {
        formMessage.textContent = 'Please fill in all fields.';
        formMessage.className = 'form-message error';
      }
      return;
    }

    // sanitize inputs
    const sanitize = (str) => str.replace(/[<>]/g, '');

    const templateParams = {
      from_name: sanitize(name),
      from_email: sanitize(email),
      subject: sanitize(subject),
      message: sanitize(message)
    };

    if (typeof emailjs !== 'undefined') {
      emailjs.send('service_cdne8jd', 'template_wy0sv7g', templateParams)
        .then(() => {
          if (formMessage) {
            formMessage.textContent = 'Message sent successfully! We\'ll get back to you soon.';
            formMessage.className = 'form-message success';
          }
          contactForm.reset();
        })
        .catch(() => {
          if (formMessage) {
            formMessage.textContent = 'Something went wrong. Please try again later.';
            formMessage.className = 'form-message error';
          }
        });
    } else {
      // fallback if emailjs not loaded
      if (formMessage) {
        formMessage.textContent = 'Message saved. We\'ll get back to you soon.';
        formMessage.className = 'form-message success';
      }
      contactForm.reset();
    }
  });
}

function initAccount() {
  const authSection = document.getElementById('auth-section');
  const dashboardSection = document.getElementById('dashboard-section');

  // auth tabs
  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.form);
      if (target) target.classList.add('active');
    });
  });

  // login form
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email')?.value;
      const password = document.getElementById('login-password')?.value;

      if (window.AuthService) {
        window.AuthService.login(email, password)
          .then(() => {
            // auth state listener will handle ui update
          })
          .catch(err => {
            showAuthMessage('login-message', err.message, 'error');
          });
      } else {
        showAuthMessage('login-message', 'Authentication service unavailable.', 'error');
      }
    });
  }

  // register form
  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('register-name')?.value;
      const email = document.getElementById('register-email')?.value;
      const password = document.getElementById('register-password')?.value;

      if (window.AuthService) {
        window.AuthService.register(email, password)
          .then(() => window.AuthService.updateUserProfile(name))
          .then(() => {
            // auth state listener will handle ui update
          })
          .catch(err => {
            showAuthMessage('register-message', err.message, 'error');
          });
      }
    });
  }

  // password reset form
  const resetForm = document.getElementById('reset-form');
  if (resetForm) {
    resetForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('reset-email')?.value;

      if (window.AuthService) {
        window.AuthService.resetPassword(email)
          .then(() => {
            showAuthMessage('reset-message', 'Password reset email sent! Check your inbox.', 'success');
          })
          .catch(err => {
            showAuthMessage('reset-message', err.message, 'error');
          });
      }
    });
  }

  // sign out
  const signOutBtn = document.getElementById('sign-out-btn');
  if (signOutBtn) {
    signOutBtn.addEventListener('click', () => {
      if (window.AuthService) {
        window.AuthService.logout().then(() => {
          showSection('auth');
        });
      }
    });
  }

  // settings form
  const settingsForm = document.getElementById('settings-form');
  if (settingsForm) {
    settingsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const newName = document.getElementById('settings-name')?.value;
      if (window.AuthService && newName) {
        window.AuthService.updateUserProfile(newName).then(() => {
          showAuthMessage('settings-message', 'Profile updated!', 'success');
          updateDashboard(window.AuthService.getCurrentUser());
        }).catch(err => {
          showAuthMessage('settings-message', err.message, 'error');
        });
      }
    });
  }

  // listen for auth state changes from firebase-service
  window.addEventListener('authStateChanged', (e) => {
    const user = e.detail;
    if (user) {
      showSection('dashboard');
      updateDashboard(user);
      loadOrders(user.uid);
    } else {
      showSection('auth');
    }
  });

  function showSection(section) {
    if (authSection) authSection.style.display = section === 'auth' ? 'block' : 'none';
    if (dashboardSection) dashboardSection.classList.toggle('active', section === 'dashboard');
  }

  function updateDashboard(user) {
    const avatarEl = document.getElementById('user-avatar');
    const nameEl = document.getElementById('user-name');
    const emailEl = document.getElementById('user-email');
    const memberEl = document.getElementById('member-since');
    const settingsNameEl = document.getElementById('settings-name');

    const displayName = user.displayName || user.email?.split('@')[0] || 'User';
    const initials = displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

    if (avatarEl) avatarEl.textContent = initials;
    if (nameEl) nameEl.textContent = displayName;
    if (emailEl) emailEl.textContent = user.email;
    if (memberEl) {
      const joinDate = user.metadata?.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) : 'Unknown';
      memberEl.textContent = 'Member since ' + joinDate;
    }
    if (settingsNameEl) settingsNameEl.value = displayName;
  }

  function loadOrders(userId) {
    const ordersEl = document.getElementById('orders-list');
    if (!ordersEl) return;

    // try firestore first, then fallback to localstorage
    if (window.DatabaseService) {
      window.DatabaseService.getUserOrders(userId)
        .then(orders => {
          if (orders.length === 0) throw new Error('no orders');
          renderOrders(orders, ordersEl);
        })
        .catch(() => {
          // fallback to localstorage
          const localOrders = JSON.parse(localStorage.getItem('retech_orders')) || [];
          renderOrders(localOrders, ordersEl);
        });
    } else {
      const localOrders = JSON.parse(localStorage.getItem('retech_orders')) || [];
      renderOrders(localOrders, ordersEl);
    }
  }

  function renderOrders(orders, container) {
    if (orders.length === 0) {
      container.innerHTML = '<p style="color: var(--text-muted); font-size: 0.85rem;">No orders yet. Start shopping!</p>';
      return;
    }

    container.innerHTML = orders.map(order => `
      <div class="order-item">
        <div>
          <strong>${order.id}</strong>
          <span style="color: var(--text-muted); font-size: 0.8rem; margin-left: 0.5rem;">
            ${new Date(order.date).toLocaleDateString('en-GB')}
          </span>
        </div>
        <div>
          <span style="color: var(--accent-color); font-weight: 600;">£${order.total.toFixed(2)}</span>
          <span style="margin-left: 0.5rem; font-size: 0.75rem; color: var(--success-color);">${order.status}</span>
        </div>
      </div>
    `).join('');
  }
}

function showAuthMessage(elementId, message, type) {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.textContent = message;
  el.className = 'form-message ' + type;
}

// ── order success check ──
function checkOrderSuccess() {
  const urlParams = new URLSearchParams(window.location.search);
  const orderId = urlParams.get('order');
  if (orderId) {
    Cart.showNotification('Order ' + orderId + ' confirmed! Thank you for your purchase.', 'Order Placed', 'ph-package');
    // clean url
    window.history.replaceState({}, '', window.location.pathname);
  }
}

// ── global init ──
document.addEventListener('DOMContentLoaded', () => {
  // render shared components
  Components.render();

  // init common features
  initNavbar();
  Cart.updateCount();
  initBackToTop();
  initScrollReveal();
  initSocialProof();
  checkOrderSuccess();

  // page-specific init based on body data attribute or page name
  const page = document.body.dataset.page;
  switch (page) {
    case 'home': initHomepage(); break;
    case 'shop': initShop(); break;
    case 'product': initProduct(); break;
    case 'cart': initCart(); break;
    case 'checkout': initCheckout(); break;
    case 'search': initSearch(); break;
    case 'contact': initContact(); break;
    case 'account': initAccount(); break;
  }
});
