// --- PRODUCTS DATABASE ---
const products = [
  {
    id: 1,
    name: "Royal Kanchipuram Silk Saree",
    category: "Silk Sarees",
    price: 45000.00,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800",
    tag: "Bridal Special",
    description: "Handloomed in Kanchipuram, featuring pure mulberry silk and pure gold zari weave with magnificent temple borders. Elegant, traditional drape for the royal bride.",
    details: "100% Pure Mulberry Silk, Authentic Gold Zari, Silk Mark Certified, Traditional Temple Border"
  },
  {
    id: 2,
    name: "Banarasi Brocade Silk Saree",
    category: "Silk Sarees",
    price: 38000.00,
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800",
    tag: "Exclusive Weave",
    description: "A fine heritage Banarasi silk saree woven with intricate paisley patterns in gold and silver zari (Ganga-Jamuna weave) and satin borders.",
    details: "Georgette Silk Base, Pure Silver & Gold Plated Zari, Handmade Paisley Weave"
  },
  {
    id: 3,
    name: "Royal Crimson Velvet Lehenga",
    category: "Lehengas",
    price: 75000.00,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800",
    tag: "Bespoke Fitting",
    description: "Fully flared royal crimson velvet lehenga set adorned with heavy Zardosi, pearl, and dabka embroidery. Custom tailored to perfection.",
    details: "Premium Micro-Velvet, Hand-stitched Zardosi, Silk Lining, Includes Silk Dupatta"
  },
  {
    id: 4,
    name: "Golden Floral Brocade Lehenga",
    category: "Lehengas",
    price: 62000.00,
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800",
    tag: "Trending Design",
    description: "A gorgeous antique gold brocade lehenga featuring classic floral motifs, paired with a sheer silk organza dupatta and matching blouse piece.",
    details: "Banarasi Brocade Silk, Antique Gold Cord Embroidery, Organza Dupatta"
  },
  {
    id: 5,
    name: "Maharaja Zari Sherwani Set",
    category: "Men's Ethnic",
    price: 58000.00,
    image: "https://images.unsplash.com/photo-1597983073492-bc24058b8785?q=80&w=800",
    tag: "Royal Collection",
    description: "An imperial ivory raw-silk sherwani, heavily embroidered with gold zari thread work and custom metallic buttons. Ideal for groom's main ceremony.",
    details: "100% Raw Silk, Handmade Zari Embroidery, Custom Brass Buttons, Includes Silk Churidar"
  },
  {
    id: 6,
    name: "Royal Indigo Kurta & Bandhgala Set",
    category: "Men's Ethnic",
    price: 24000.00,
    image: "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?q=80&w=800",
    tag: "Classic Fit",
    description: "A designer Indigo blue linen-silk kurta paired with a matching structured velvet Bandhgala jacket with floral brass buttons.",
    details: "Linen-Silk Blend Kurta, Micro-Velvet Bandhgala Jacket, Handcrafted Thread work"
  },
  {
    id: 7,
    name: "Pure Gold Brocade Silk Fabric",
    category: "Luxury Fabrics",
    price: 3500.00,
    image: "https://images.unsplash.com/photo-1584281729055-a13f0a597a6e?q=80&w=800",
    tag: "Per Meter",
    description: "Luxurious unstitched Varanasi silk fabric woven with pure gold zari borders, perfect for custom jackets, blouses, or royal sherwanis.",
    details: "Width: 44 inches, Pure Banarasi Silk, Woven Zari Motifs"
  },
  {
    id: 8,
    name: "Crimson Red Raw Silk Roll",
    category: "Luxury Fabrics",
    price: 2800.00,
    image: "https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=800",
    tag: "Per Meter",
    description: "Exquisite handloomed raw silk fabric featuring a rich texture and natural sheen, dyed in royal crimson shade using natural organic colorants.",
    details: "Width: 46 inches, 100% Handloomed Raw Silk, Natural Dyes"
  }
];

// --- APP STATE ---
let cart = JSON.parse(localStorage.getItem('fortumars_cart')) || [];
let activeFilter = 'all';
let searchQuery = '';
const WHATSAPP_PHONE = '918438885714'; // Business WhatsApp order line

// --- DOM ELEMENTS ---
const productGrid = document.getElementById('product-grid');
const searchInput = document.getElementById('search-input');
const categoryItems = document.querySelectorAll('.category-item');
const resultsCount = document.getElementById('results-count');
const navItems = document.querySelectorAll('.nav-item');
const navLinksContainer = document.getElementById('nav-links');
const menuToggle = document.getElementById('menu-toggle');

// Cart Elements
const cartToggleBtn = document.getElementById('cart-toggle-btn');
const cartDrawer = document.getElementById('cart-drawer');
const cartCloseBtn = document.getElementById('cart-close-btn');
const drawerOverlay = document.getElementById('drawer-overlay');
const cartItemsList = document.getElementById('cart-items-list');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartBadgeCount = document.getElementById('cart-badge-count');
const whatsappCheckoutBtn = document.getElementById('whatsapp-checkout-btn');

// Modal Elements
const productModal = document.getElementById('product-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalGridContent = document.getElementById('modal-grid-content');

// --- SPA ROUTER SYSTEM ---
function navigateToSection(targetId) {
  // Hide all sections
  document.querySelectorAll('.page-section').forEach(section => {
    section.classList.remove('active');
  });

  // Activate targets
  const targetSection = document.getElementById(targetId);
  if (targetSection) {
    targetSection.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Update active state in navigation
  navItems.forEach(item => {
    if (item.getAttribute('data-target') === targetId) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Close mobile navigation drawer if open
  navLinksContainer.classList.remove('active');
  menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
}

// Router Event Listeners
window.addEventListener('hashchange', () => {
  const hash = window.location.hash.substring(1) || 'home';
  navigateToSection(hash);
});

// Initial Router setup
document.addEventListener('DOMContentLoaded', () => {
  const hash = window.location.hash.substring(1) || 'home';
  navigateToSection(hash);
  renderProducts();
  updateCartUI();
  updateCategoryCounts();
});

// Setup click triggers on all links that have router navigation
document.addEventListener('click', (e) => {
  const trigger = e.target.closest('.nav-trigger, .category-trigger');
  if (trigger) {
    e.preventDefault();
    const target = trigger.getAttribute('data-target') || 'shop';
    
    // If it's a category selection from Home
    const category = trigger.getAttribute('data-category');
    if (category) {
      activeFilter = category;
      // update category filters
      categoryItems.forEach(item => {
        if (item.getAttribute('data-filter') === category) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });
    }
    
    window.location.hash = target;
    navigateToSection(target);
    renderProducts();
  }
});

// Mobile menu toggle
menuToggle.addEventListener('click', () => {
  navLinksContainer.classList.toggle('active');
  if (navLinksContainer.classList.contains('active')) {
    menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
  } else {
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  }
});

// --- RENDER PRODUCTS GRID ---
function renderProducts() {
  if (!productGrid) return;
  productGrid.innerHTML = '';
  
  // Filter products
  const filtered = products.filter(product => {
    const matchesCategory = activeFilter === 'all' || product.category === activeFilter;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Update counts text
  if (filtered.length === 0) {
    productGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--color-text-muted);">
      No exquisite items matched your criteria.
    </div>`;
    resultsCount.textContent = "0 products found";
  } else {
    resultsCount.textContent = `Showing ${filtered.length} products`;
  }

  // Generate HTML
  filtered.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-img-wrapper">
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ''}
        <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy">
        <div class="product-actions-overlay">
          <button class="btn-icon view-details-btn" data-id="${product.id}" title="View Details">
            <i class="fa-solid fa-eye"></i>
          </button>
          <button class="btn-icon add-to-cart-btn" data-id="${product.id}" title="Add to Bag">
            <i class="fa-solid fa-bag-shopping"></i>
          </button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3 class="product-title view-details-btn" data-id="${product.id}">${product.name}</h3>
        <p class="product-price">₹${product.price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
      </div>
    `;
    productGrid.appendChild(card);
  });

  // Attach quick action listeners
  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.getAttribute('data-id'));
      addToCart(id);
    });
  });

  document.querySelectorAll('.view-details-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.getAttribute('data-id'));
      openProductModal(id);
    });
  });
}

// --- SEARCH & FILTER HANDLERS ---
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });
}

categoryItems.forEach(item => {
  item.addEventListener('click', () => {
    categoryItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    activeFilter = item.getAttribute('data-filter');
    renderProducts();
  });
});

function updateCategoryCounts() {
  const countAllEl = document.getElementById('count-all');
  if (countAllEl) countAllEl.textContent = products.length;

  const countSareesEl = document.getElementById('count-sarees');
  if (countSareesEl) countSareesEl.textContent = products.filter(p => p.category === 'Silk Sarees').length;

  const countLehengasEl = document.getElementById('count-lehengas');
  if (countLehengasEl) countLehengasEl.textContent = products.filter(p => p.category === 'Lehengas').length;

  const countEthnicEl = document.getElementById('count-ethnic');
  if (countEthnicEl) countEthnicEl.textContent = products.filter(p => p.category === "Men's Ethnic").length;

  const countFabricsEl = document.getElementById('count-fabrics');
  if (countFabricsEl) countFabricsEl.textContent = products.filter(p => p.category === 'Luxury Fabrics').length;
}

// --- CART STATE MANAGEMENT ---
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  saveCart();
  updateCartUI();
  openCartDrawer();
}

function updateCartQuantity(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      cart = cart.filter(i => i.id !== productId);
    }
    saveCart();
    updateCartUI();
  }
}

// --- REMOVE FROM CART ---
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('fortumars_cart', JSON.stringify(cart));
}

function updateCartUI() {
  // Update badge count
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartBadgeCount.textContent = totalItems;
  cartBadgeCount.style.display = totalItems > 0 ? 'flex' : 'none';

  // Render items inside drawer
  cartItemsList.innerHTML = '';
  if (cart.length === 0) {
    cartItemsList.innerHTML = '<p class="cart-empty-message">Your Royal Bag is empty.</p>';
    cartSubtotal.textContent = "₹0.00";
    return;
  }

  let totalSum = 0;

  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    totalSum += itemTotal;

    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-details">
        <h4 class="cart-item-title">${item.name}</h4>
        <p class="cart-item-price">₹${item.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
        <div class="cart-item-controls">
          <div class="qty-selector">
            <button class="qty-btn dec-qty-btn" data-id="${item.id}">-</button>
            <span class="qty-val">${item.quantity}</span>
            <button class="qty-btn inc-qty-btn" data-id="${item.id}">+</button>
          </div>
          <span class="cart-remove-btn remove-item-btn" data-id="${item.id}">Remove</span>
        </div>
      </div>
    `;
    cartItemsList.appendChild(row);
  });

  cartSubtotal.textContent = `₹${totalSum.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;

  // Attach events
  cartItemsList.querySelectorAll('.dec-qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.getAttribute('data-id'));
      updateCartQuantity(id, -1);
    });
  });

  cartItemsList.querySelectorAll('.inc-qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.getAttribute('data-id'));
      updateCartQuantity(id, 1);
    });
  });

  cartItemsList.querySelectorAll('.remove-item-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.getAttribute('data-id'));
      removeFromCart(id);
    });
  });
}

// --- DRAWER TOGGLE ---
function openCartDrawer() {
  cartDrawer.classList.add('active');
  drawerOverlay.classList.add('active');
}

function closeCartDrawer() {
  cartDrawer.classList.remove('active');
  drawerOverlay.classList.remove('active');
}

cartToggleBtn.addEventListener('click', openCartDrawer);
cartCloseBtn.addEventListener('click', closeCartDrawer);
drawerOverlay.addEventListener('click', () => {
  closeCartDrawer();
  closeProductModal();
});

// --- PRODUCT DETAILS MODAL ---
function openProductModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  modalGridContent.innerHTML = `
    <div class="modal-img-container">
      <img src="${product.image}" alt="${product.name}" class="modal-img">
    </div>
    <div class="modal-details">
      <span class="modal-category">${product.category}</span>
      <h2 class="modal-title">${product.name}</h2>
      <p class="modal-price">₹${product.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
      <p class="modal-desc">${product.description}</p>
      
      <div style="margin-bottom: 25px; border-left: 2px solid var(--color-gold); padding-left: 15px; font-size: 0.9rem; color: var(--color-text-muted);">
        <strong>Atelier Specifications:</strong><br>
        ${product.details}
      </div>

      <button class="btn-primary modal-add-to-cart-btn" data-id="${product.id}" style="width: 100%;">
        <i class="fa-solid fa-bag-shopping" style="margin-right: 10px;"></i> Add To Royal Bag
      </button>
    </div>
  `;

  productModal.classList.add('active');
  drawerOverlay.classList.add('active');

  // Modal Add to Cart Button Listener
  modalGridContent.querySelector('.modal-add-to-cart-btn').addEventListener('click', () => {
    addToCart(product.id);
    closeProductModal();
  });
}

function closeProductModal() {
  productModal.classList.remove('active');
  // Only remove overlay if cart drawer is not open
  if (!cartDrawer.classList.contains('active')) {
    drawerOverlay.classList.remove('active');
  }
}

modalCloseBtn.addEventListener('click', closeProductModal);

// --- WHATSAPP ORDER INTEGRATION ---
whatsappCheckoutBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    alert("Your shopping bag is empty! Please select some royal threads before checking out.");
    return;
  }

  let message = `✨ *VISHVA FORTUMARS - ROYAL ORDER* ✨\n`;
  message += `----------------------------------------\n`;
  message += `Hello! I would like to place an order for the following luxury items:\n\n`;

  let totalSum = 0;
  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    totalSum += itemTotal;
    message += `${index + 1}. *${item.name}*\n`;
    message += `   Quantity: ${item.quantity}\n`;
    message += `   Price: ₹${item.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}\n`;
    message += `   Subtotal: ₹${itemTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}\n\n`;
  });

  message += `----------------------------------------\n`;
  message += `💰 *TOTAL INVOICE VALUE:* ₹${totalSum.toLocaleString('en-IN', { minimumFractionDigits: 2 })}\n`;
  message += `----------------------------------------\n`;
  message += `Please confirm loom schedule, customization options, and billing details. Thank you!`;

  // Encode the message
  const encodedText = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodedText}`;

  // Redirect to WhatsApp
  window.open(whatsappUrl, '_blank');
});
