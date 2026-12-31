/* Pure client-side demo store for Seller UI preview (no Django required) */
(function () {
  const STORAGE_KEY = 'shopnest_seller_products_v1';

  const DEFAULT_PRODUCTS = [
    {
      id: 101,
      name: 'Wireless Noise-Canceling Headphones',
      sku: 'EL-1042',
      category: 'Electronics',
      price: 249.00,
      stock: 42,
      status: 'In Stock',
      updated: 'Dec 30, 2026',
      description: 'Premium over-ear Bluetooth headphones featuring active noise cancellation, 40-hour battery life, plush memory-foam ear cushions, and crystal-clear spatial audio for work and travel.',
      image: ''
    },
    {
      id: 102,
      name: 'Minimalist Ceramic Table Lamp',
      sku: 'HM-2088',
      category: 'Home',
      price: 89.50,
      stock: 7,
      status: 'Low Stock',
      updated: 'Dec 29, 2026',
      description: 'Hand-finished matte ceramic bedside lamp with a warm woven linen shade and dimmable LED bulb compatibility. Elevates living rooms, studies, and bedrooms effortlessly.',
      image: ''
    },
    {
      id: 103,
      name: 'Urban Leather Everyday Backpack',
      sku: 'AC-3310',
      category: 'Accessories',
      price: 134.00,
      stock: 19,
      status: 'In Stock',
      updated: 'Dec 28, 2026',
      description: 'Full-grain water-resistant leather backpack designed for daily commuters. Includes a padded 16-inch laptop sleeve, hidden passport pocket, and breathable mesh back panel.',
      image: ''
    },
    {
      id: 104,
      name: 'Performance Running Sneakers',
      sku: 'SP-4419',
      category: 'Sports',
      price: 119.99,
      stock: 0,
      status: 'Out of Stock',
      updated: 'Dec 27, 2026',
      description: 'Lightweight knitted upper paired with responsive dual-density foam cushioning and high-traction rubber outsole built for everyday road runs and gym training.',
      image: ''
    },
    {
      id: 105,
      name: 'Classic Cotton Overshirt Jacket',
      sku: 'FA-5104',
      category: 'Fashion',
      price: 74.00,
      stock: 31,
      status: 'In Stock',
      updated: 'Dec 26, 2026',
      description: 'Structured heavyweight organic cotton twill overshirt tailored for easy layering across seasons. Features matte corozo buttons and reinforced utility chest pockets.',
      image: ''
    },
    {
      id: 106,
      name: 'Mechanical Wireless Keyboard',
      sku: 'EL-1190',
      category: 'Electronics',
      price: 159.00,
      stock: 5,
      status: 'Low Stock',
      updated: 'Dec 24, 2026',
      description: 'Compact 75% aluminum mechanical keyboard with hot-swappable tactile switches, multi-device Bluetooth 5.2 connectivity, and subtle warm white backlighting.',
      image: ''
    }
  ];

  const CATEGORY_ICONS = {
    Electronics: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>',
    Fashion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"></path></svg>',
    Home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>',
    Accessories: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>',
    Sports: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>'
  };

  function getProducts() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PRODUCTS));
        return DEFAULT_PRODUCTS.slice();
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : DEFAULT_PRODUCTS.slice();
    } catch (e) {
      return DEFAULT_PRODUCTS.slice();
    }
  }

  function saveProducts(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      // Ignore storage quota errors in preview
    }
  }

  function computeStatus(stock, explicitStatus) {
    const qty = Number(stock) || 0;
    if (explicitStatus === 'Out of Stock' || qty <= 0) return 'Out of Stock';
    if (explicitStatus === 'Low Stock' || qty <= 10) return 'Low Stock';
    return 'In Stock';
  }

  function statusClass(status) {
    if (status === 'In Stock') return 'in-stock';
    if (status === 'Low Stock') return 'low-stock';
    return 'out-of-stock';
  }

  function categoryClass(category) {
    const map = {
      Electronics: 'electronics',
      Fashion: 'fashion',
      Home: 'home',
      Accessories: 'accessories',
      Sports: 'sports'
    };
    return map[category] || 'electronics';
  }

  function categoryIcon(category) {
    return CATEGORY_ICONS[category] || CATEGORY_ICONS.Accessories;
  }

  function formatPrice(amount) {
    const num = Number(amount) || 0;
    return '$' + num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function formatToday() {
    return new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric'
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message, isDanger) {
    let toast = document.getElementById('appToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'appToast';
      toast.className = 'toast';
      toast.innerHTML = '<span class="toast-dot"></span><span id="appToastText"></span>';
      document.body.appendChild(toast);
    }
    toast.classList.toggle('danger', Boolean(isDanger));
    document.getElementById('appToastText').textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  function setupSidebarToggle() {
    const toggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (!toggle || !sidebar || !backdrop) return;

    const closeMenu = () => {
      sidebar.classList.remove('open');
      backdrop.classList.remove('open');
    };

    toggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      backdrop.classList.toggle('open');
    });

    backdrop.addEventListener('click', closeMenu);
  }

  function updateSidebarBadge() {
    const badge = document.getElementById('sidebarProductCount');
    if (badge) {
      badge.textContent = getProducts().length;
    }
  }

  function setupImagePreview(inputId, previewId, categorySelectId) {
    const input = document.getElementById(inputId);
    const preview = document.getElementById(previewId);
    const catSelect = categorySelectId ? document.getElementById(categorySelectId) : null;
    if (!input || !preview) return '';

    let currentDataUrl = '';

    const renderFallback = () => {
      const cat = catSelect ? catSelect.value || 'Electronics' : 'Electronics';
      preview.className = 'image-preview product-thumb ' + categoryClass(cat);
      preview.innerHTML = categoryIcon(cat);
    };

    if (catSelect) {
      catSelect.addEventListener('change', () => {
        if (!currentDataUrl) renderFallback();
      });
    }

    input.addEventListener('change', () => {
      const file = input.files && input.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        currentDataUrl = ev.target.result;
        preview.className = 'image-preview';
        preview.innerHTML = '<img src="' + currentDataUrl + '" alt="Product preview">';
      };
      reader.readAsDataURL(file);
    });

    return {
      getImage: () => currentDataUrl,
      setImage: (url, category) => {
        currentDataUrl = url || '';
        if (currentDataUrl) {
          preview.className = 'image-preview';
          preview.innerHTML = '<img src="' + currentDataUrl + '" alt="Product preview">';
        } else {
          preview.className = 'image-preview product-thumb ' + categoryClass(category || 'Electronics');
          preview.innerHTML = categoryIcon(category || 'Electronics');
        }
      }
    };
  }

  window.SellerApp = {
    getProducts,
    saveProducts,
    computeStatus,
    statusClass,
    categoryClass,
    categoryIcon,
    formatPrice,
    formatToday,
    escapeHtml,
    showToast,
    setupSidebarToggle,
    updateSidebarBadge,
    setupImagePreview
  };

  document.addEventListener('DOMContentLoaded', () => {
    setupSidebarToggle();
    updateSidebarBadge();

    const params = new URLSearchParams(window.location.search);
    const toastMsg = params.get('msg');
    if (toastMsg) {
      showToast(toastMsg, params.get('type') === 'danger');
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  });
})();
