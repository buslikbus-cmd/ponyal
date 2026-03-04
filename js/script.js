// =======================
// ЛОГОТИП — переход на главную
// =======================
const logo = document.querySelector('.logo');
if (logo) {
  logo.addEventListener('click', () => {
    window.location.href = 'index.html';
  });
}

// =======================
// ВЕРХНЕЕ МЕНЮ С ВЫПАДАЮЩИМИ СПИСКАМИ
// =======================
const menuItems = document.querySelectorAll('.menu-item');
const dropdown = document.querySelector('.dropdown');
const contentBox = document.querySelector('.dropdown-content');
let isOpen = false;
let timeout;

const contents = {
  apple: `<h3>Apple</h3><p><strong>iPhone:</strong> 17 Pro Max • 17 • 16</p><p><strong>Mac:</strong> Air M3 • Pro M3 • iMac 24"</p><p><strong>Аксессуары:</strong> AirPods Pro 2 • Watch Ultra 2 • Чехлы</p>`,
  smartphones: `<h3>Смартфоны</h3><p>Samsung Galaxy • Xiaomi • Nothing • OnePlus</p>`,
  yandex: `<h3>Яндекс</h3><p>Станции • Умный дом • Подписка Plus</p>`,
  dyson: `<h3>Dyson</h3><p>Фены • Пылесосы • Утюжки для волос</p>`,
  sony: `<h3>Sony</h3><p>PlayStation • Наушники • Телевизоры</p>`,
  xbox: `<h3>Xbox</h3><p>Series X • Series S • Game Pass</p>`,
  ps: `<h3>PlayStation</h3><p>PS5 • DualSense • Игры</p>`
};

if (menuItems.length && dropdown && contentBox) {
  menuItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      clearTimeout(timeout);
      const type = item.dataset.content;
      const html = contents[type] || '';

      if (!isOpen) {
        dropdown.classList.add('open');
        isOpen = true;
        setTimeout(() => {
          contentBox.innerHTML = html;
          contentBox.classList.add('visible');
        }, 200);
      } else {
        contentBox.classList.remove('visible');
        setTimeout(() => {
          contentBox.innerHTML = html;
          contentBox.classList.add('visible');
        }, 250);
      }
    });
  });

  const navBar = document.querySelector('.nav-bar');
  if (navBar) {
    navBar.addEventListener('mouseleave', () => {
      timeout = setTimeout(() => {
        dropdown.classList.remove('open');
        contentBox.classList.remove('visible');
        isOpen = false;
      }, 300);
    });
  }

  // Блюр при наведении на меню
  menuItems.forEach(item => {
    const dropdownItem = item.querySelector('.dropdown');
    item.addEventListener('mouseenter', () => {
      if (dropdownItem) document.body.classList.add('blur-active');
    });
    item.addEventListener('mouseleave', () => {
      document.body.classList.remove('blur-active');
    });
  });
}

// =======================
// СЛАЙДЕР С ПОДДЕРЖКОЙ СВАЙПОВ
// =======================
const wrapper = document.querySelector('.slides-wrapper');
if (wrapper) {
  const slides = document.querySelectorAll('.slide');
  const dotsContainer = document.querySelector('.slider-dots');
  if (slides.length && dotsContainer) {
    let index = 0;
    const slideCount = slides.length;

    slides.forEach((_, i) => {
      const dot = document.createElement('span');
      if (i === 0) dot.classList.add('active');
      dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('span');

    const firstClone = slides[0].cloneNode(true);
    wrapper.appendChild(firstClone);

    function updateDots() {
      dots.forEach((dot, i) => dot.classList.toggle('active', i === index % slideCount));
    }

    function moveToSlide() {
      wrapper.style.transition = 'transform 1s ease-in-out';
      wrapper.style.transform = `translateX(-${index * 100}vw)`;
      updateDots();
    }

    function nextSlide() {
      index++;
      moveToSlide();
      if (index === slideCount) {
        setTimeout(() => {
          wrapper.style.transition = 'none';
          index = 0;
          wrapper.style.transform = `translateX(0)`;
        }, 1000);
      }
    }

    function prevSlide() {
      if (index === 0) {
        wrapper.style.transition = 'none';
        index = slideCount;
        wrapper.style.transform = `translateX(-${index * 100}vw)`;
        setTimeout(() => {
          index--;
          moveToSlide();
        }, 20);
      } else {
        index--;
        moveToSlide();
      }
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        index = i;
        moveToSlide();
      });
    });

    let autoIntervalId = null;
    const AUTO_DELAY = 5000;

    function startAuto() {
      if (autoIntervalId) return;
      autoIntervalId = setInterval(nextSlide, AUTO_DELAY);
    }
    function stopAuto() {
      if (!autoIntervalId) return;
      clearInterval(autoIntervalId);
      autoIntervalId = null;
    }

    startAuto();
    dots.forEach(dot => {
      dot.addEventListener('mouseenter', stopAuto);
      dot.addEventListener('mouseleave', startAuto);
    });

    // Свайпы на мобильных
    let touchStartX = 0;
    let touchEndX = 0;
    let touchStartY = 0;
    let touchEndY = 0;

    const heroSlider = document.querySelector('.hero-slider');
    if (heroSlider) {
      heroSlider.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
        stopAuto();
      }, { passive: true });

      heroSlider.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
        startAuto();
      }, { passive: true });

      function handleSwipe() {
        const diffX = touchStartX - touchEndX;
        const diffY = touchStartY - touchEndY;
        if (Math.abs(diffX) > Math.abs(diffY)) {
          if (Math.abs(diffX) > 50) {
            if (diffX > 0) {
              nextSlide();
            } else {
              prevSlide();
            }
          }
        }
      }
    }
  }
}

// =======================
// БУРГЕР-МЕНЮ + OVERLAY
// =======================
let historyStack = ['root'];

(function () {
  const overlay  = document.getElementById('burgerOverlay');
  const bMenu    = document.getElementById('burgerMenu');
  const bBtn     = document.getElementById('burgerBtn');
  const bClose   = document.getElementById('burgerClose');
  const bBack    = document.getElementById('burgerBack');
  const bTitle   = document.getElementById('burgerTitle');

  if (!bMenu) return;

  // Сброс бургера в исходное состояние
  function resetBurger() {
    document.querySelectorAll('.burger-level')
      .forEach(l => l.classList.remove('active', 'previous'));
    const root = document.querySelector('[data-level="root"]');
    if (root) root.classList.add('active');
    if (bBack)  { bBack.style.display = 'none'; }
    if (bTitle) { bTitle.textContent = 'Каталог'; }
    historyStack = ['root'];
  }

  // Открыть
  function openBurger() {
    bMenu.classList.add('active');
    if (overlay) overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // Закрыть
  function closeBurger() {
    bMenu.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
    resetBurger();
  }

  // Экспортируем для нижней навигации
  window._openBurger  = openBurger;
  window._closeBurger = closeBurger;

  // Кнопка открытия
  if (bBtn) {
    bBtn.addEventListener('click', openBurger);
  }

  // Кнопка закрытия (✕)
  if (bClose) {
    bClose.addEventListener('click', closeBurger);
  }

  // Клик по оверлею
  if (overlay) {
    overlay.addEventListener('click', closeBurger);
  }

  // Кнопка «назад»
  if (bBack) {
    bBack.addEventListener('click', () => {
      if (historyStack.length > 1) {
        const current = historyStack.pop();
        const prev = historyStack[historyStack.length - 1];

        const currentLevel = document.querySelector(`[data-level="${current}"]`);
        const prevLevel    = document.querySelector(`[data-level="${prev}"]`);
        if (currentLevel && prevLevel) {
          currentLevel.classList.remove('active');
          prevLevel.classList.add('active');
        }

        bBack.style.display = historyStack.length > 1 ? 'block' : 'none';
        bTitle.textContent = prev === 'root' ? 'Каталог' : prev;
      }
    });
  }

  // Переход вглубь по уровням
  document.querySelectorAll('.burger-level li[data-next]').forEach(item => {
    item.addEventListener('click', () => {
      const next    = item.dataset.next;
      const current = historyStack[historyStack.length - 1];

      const currentLevel = document.querySelector(`[data-level="${current}"]`);
      const nextLevel    = document.querySelector(`[data-level="${next}"]`);
      if (currentLevel && nextLevel) {
        currentLevel.classList.remove('active');
        nextLevel.classList.add('active');
      }

      historyStack.push(next);
      if (bBack)  { bBack.style.display = 'block'; }
      if (bTitle) { bTitle.textContent = item.textContent.trim(); }
    });
  });
})();

// =======================
// Блюр при наведении на меню
// =======================
document.querySelectorAll('.menu-item').forEach(item => {
  const dropdownEl = item.querySelector('.dropdown');
  item.addEventListener('mouseenter', () => {
    if (dropdownEl) document.body.classList.add('blur-active');
  });
  item.addEventListener('mouseleave', () => {
    document.body.classList.remove('blur-active');
  });
});

// =======================
// СИСТЕМА ИЗБРАННОГО
// =======================

function getFavorites() {
  const favs = localStorage.getItem('favorites');
  return favs ? JSON.parse(favs) : [];
}

function saveFavorites(favorites) {
  localStorage.setItem('favorites', JSON.stringify(favorites));
}

function updateFavCounter() {
  const favorites = getFavorites();
  const counter = document.querySelector('.fav-count');
  if (counter) {
    if (favorites.length > 0) {
      counter.textContent = favorites.length;
      counter.classList.add('show');
    } else {
      counter.classList.remove('show');
    }
  }
}

function isFavorite(productId) {
  const favorites = getFavorites();
  return favorites.some(item => item.id === productId);
}

function toggleFavorite(product) {
  let favorites = getFavorites();
  const index = favorites.findIndex(item => item.id === product.id);
  if (index > -1) {
    favorites.splice(index, 1);
  } else {
    favorites.push(product);
  }
  saveFavorites(favorites);
  updateFavCounter();
  updateFavButtons();
}

function updateFavButtons() {
  document.querySelectorAll('.fav-mini').forEach(btn => {
    const productId = btn.dataset.id;
    if (isFavorite(productId)) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

function attachFavEvents() {
  document.querySelectorAll('.fav-mini').forEach(btn => {
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);
    newBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const card = newBtn.closest('.catalog-card');
      const product = {
        id: newBtn.dataset.id,
        img: card.querySelector('.card-top img').src,
        price: card.querySelector('.price').textContent,
        small: card.querySelector('.model-small').textContent,
        big: card.querySelector('.model-big').textContent
      };
      toggleFavorite(product);
    });
  });
  updateFavButtons();
}

function openFavoritesModal() {
  const modal = document.getElementById('favoritesModal');
  if (modal) {
    renderFavorites();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeFavoritesModal() {
  const modal = document.getElementById('favoritesModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function renderFavorites() {
  const favorites  = getFavorites();
  const grid       = document.querySelector('.favorites-grid');
  const emptyState = document.querySelector('.favorites-empty');
  if (!grid || !emptyState) return;
  
  if (favorites.length === 0) {
    grid.style.display = 'none';
    emptyState.style.display = 'block';
  } else {
    grid.style.display = 'grid';
    emptyState.style.display = 'none';
    grid.innerHTML = favorites.map(item => {
      // Получаем ссылку на карточку товара
      const productLink = `product.html?id=${item.id}`;
      
      return `
        <div class="fav-card" data-id="${item.id}">
          <button class="fav-remove" data-id="${item.id}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          <img src="${item.img}" alt="${item.big}">
          <div class="price">${item.price}</div>
          <div class="model-name">${item.small}</div>
          <a href="${productLink}" class="cart-btn">Купить</a>
        </div>
      `;
    }).join('');
    
    // Удаление из избранного
    grid.querySelectorAll('.fav-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const productId = btn.dataset.id;
        let favorites = getFavorites();
        favorites = favorites.filter(item => item.id !== productId);
        saveFavorites(favorites);
        renderFavorites();
        updateFavCounter();
        updateFavButtons();
      });
    });
  }
}

function initFavorites() {
  updateFavCounter();
  
  const favIcon = document.querySelector('.icon[title="Избранное"]');
  if (favIcon) {
    favIcon.addEventListener('click', (e) => {
      e.preventDefault();
      openFavoritesModal();
    });
  }
  
  const closeBtn = document.querySelector('.favorites-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeFavoritesModal);
  }
  
  const modal = document.getElementById('favoritesModal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeFavoritesModal();
    });
  }
}

// =======================
// СИСТЕМА КОРЗИНЫ (с характеристиками)
// =======================

function getCart() {
  const cart = localStorage.getItem('cart');
  return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCounter() {
  const cart = getCart();
  const counter = document.querySelector('.cart-count');
  if (counter) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (totalItems > 0) {
      counter.textContent = totalItems;
      counter.classList.add('show');
    } else {
      counter.classList.remove('show');
    }
  }
}

function addToCart(product) {
  let cart = getCart();
  // Проверяем совпадение по id И характеристикам
  const existingItem = cart.find(item => 
    item.id === product.id &&
    item.memory === product.memory &&
    item.color === product.color &&
    item.sim === product.sim
  );
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  
  saveCart(cart);
  updateCartCounter();
  renderCart();
}

function removeFromCart(productId, memory, color, sim) {
  let cart = getCart();
  cart = cart.filter(item => !(
    item.id === productId &&
    item.memory === memory &&
    item.color === color &&
    item.sim === sim
  ));
  saveCart(cart);
  updateCartCounter();
  renderCart();
}

function updateQuantity(productId, memory, color, sim, newQuantity) {
  let cart = getCart();
  const item = cart.find(item => 
    item.id === productId &&
    item.memory === memory &&
    item.color === color &&
    item.sim === sim
  );
  
  if (item) {
    if (newQuantity <= 0) {
      removeFromCart(productId, memory, color, sim);
    } else {
      item.quantity = newQuantity;
      saveCart(cart);
      updateCartCounter();
      renderCart();
    }
  }
}

function calculateTotal() {
  const cart = getCart();
  return cart.reduce((total, item) => {
    const priceString = item.price.replace(/[^\d]/g, '');
    const price = parseInt(priceString);
    return total + (price * item.quantity);
  }, 0);
}

function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' ₽';
}

function renderCart() {
  const cart = getCart();
  const itemsContainer = document.querySelector('.cart-items');
  const emptyState = document.querySelector('.cart-empty');
  const totalPriceEl = document.querySelector('.total-price');
  const cartFooter = document.querySelector('.cart-footer');
  
  if (!itemsContainer || !emptyState || !totalPriceEl) return;
  
  if (cart.length === 0) {
    itemsContainer.style.display = 'none';
    itemsContainer.innerHTML = '';
    emptyState.style.display = 'block';
    totalPriceEl.textContent = '0 ₽';
    
    if (cartFooter) {
      cartFooter.style.display = 'none';
      cartFooter.style.visibility = 'hidden';
      cartFooter.style.opacity = '0';
    }
  } else {
    itemsContainer.style.display = 'flex';
    emptyState.style.display = 'none';
    
    if (cartFooter) {
      cartFooter.style.display = 'flex';
      cartFooter.style.visibility = 'visible';
      cartFooter.style.opacity = '1';
    }
    
    itemsContainer.innerHTML = cart.map(item => {
      const specs = [];
      if (item.memory) specs.push(item.memory);
      if (item.color) specs.push(item.color);
      if (item.sim) specs.push(item.sim);
      const specsText = specs.length > 0 ? specs.join(', ') : 'Стандартная комплектация';
      
      return `
        <div class="cart-item" 
             data-id="${item.id}" 
             data-memory="${item.memory || ''}" 
             data-color="${item.color || ''}" 
             data-sim="${item.sim || ''}">
          <img src="${item.img}" alt="${item.big}">
          <div class="cart-item-info">
            <div class="cart-item-name">${item.big}</div>
            <div class="cart-item-desc">${item.small}</div>
            <div class="cart-item-specs">${specsText}</div>
          </div>
          <div class="cart-item-price">${item.price}</div>
          <div class="cart-item-controls">
            <button class="qty-btn qty-minus">−</button>
            <span class="qty-display">${item.quantity}</span>
            <button class="qty-btn qty-plus">+</button>
          </div>
          <button class="cart-item-remove">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      `;
    }).join('');
    
    itemsContainer.querySelectorAll('.qty-minus').forEach(btn => {
      btn.addEventListener('click', () => {
        const cartItem = btn.closest('.cart-item');
        const productId = cartItem.dataset.id;
        const memory = cartItem.dataset.memory;
        const color = cartItem.dataset.color;
        const sim = cartItem.dataset.sim;
        const item = cart.find(i => 
          i.id === productId &&
          i.memory === memory &&
          i.color === color &&
          i.sim === sim
        );
        if (item) {
          updateQuantity(productId, memory, color, sim, item.quantity - 1);
        }
      });
    });
    
    itemsContainer.querySelectorAll('.qty-plus').forEach(btn => {
      btn.addEventListener('click', () => {
        const cartItem = btn.closest('.cart-item');
        const productId = cartItem.dataset.id;
        const memory = cartItem.dataset.memory;
        const color = cartItem.dataset.color;
        const sim = cartItem.dataset.sim;
        const item = cart.find(i => 
          i.id === productId &&
          i.memory === memory &&
          i.color === color &&
          i.sim === sim
        );
        if (item) {
          updateQuantity(productId, memory, color, sim, item.quantity + 1);
        }
      });
    });
    
    itemsContainer.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const cartItem = btn.closest('.cart-item');
        removeFromCart(
          cartItem.dataset.id,
          cartItem.dataset.memory,
          cartItem.dataset.color,
          cartItem.dataset.sim
        );
      });
    });
    
    const total = calculateTotal();
    totalPriceEl.textContent = formatPrice(total);
  }
}

function openCartModal() {
  const modal = document.getElementById('cartModal');
  if (modal) {
    renderCart();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeCartModal() {
  const modal = document.getElementById('cartModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// =======================
// ПЕРЕХОД НА СТРАНИЦУ ОФОРМЛЕНИЯ ЗАКАЗА
// =======================
function openCheckoutForm() {
  const cart = getCart();
  if (cart.length === 0) {
    alert('Корзина пуста! Добавьте товары перед оформлением заказа.');
    return;
  }
  
  // Перенаправляем на страницу оформления
  window.location.href = 'checkout.html';
}

function initCart() {
  updateCartCounter();
  
  const cartIcon = document.querySelector('.icon[title="Корзина"]');
  if (cartIcon) {
    cartIcon.addEventListener('click', (e) => {
      e.preventDefault();
      openCartModal();
    });
  }
  
  const closeBtn = document.querySelector('.cart-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeCartModal);
  }
  
  const modal = document.getElementById('cartModal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeCartModal();
    });
  }
  
  // Кнопка оформления заказа - редирект на checkout.html
  const checkoutBtn = document.querySelector('.checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', openCheckoutForm);
  }
}

// =======================
// СИНХРОНИЗАЦИЯ МЕЖДУ СТРАНИЦАМИ
// =======================
window.addEventListener('storage', (e) => {
  if (e.key === 'cart' || e.key === 'favorites') {
    updateCartCounter();
    updateFavCounter();
    updateFavButtons();
    
    const favModal = document.getElementById('favoritesModal');
    if (favModal && favModal.classList.contains('active')) {
      renderFavorites();
    }
    
    const cartModal = document.getElementById('cartModal');
    if (cartModal && cartModal.classList.contains('active')) {
      renderCart();
    }
  }
});

// =======================
// ПАГИНАЦИЯ (КНОПКИ "КУПИТЬ" ведут на страницу товара)
// =======================
const catalogGrid  = document.getElementById('catalogGrid');
const prevBtn      = document.getElementById('prevBtn');
const nextBtn      = document.getElementById('nextBtn');
const pageButtons  = document.querySelectorAll('.pagination .page[data-page]');
const totalPages   = 3;
let currentPage    = 1;

const products = {
  1: [
    { id: 'iphone17promax', img: 'img/iphon17pm.jpg',  price: '190 000 ₽', small: 'iPhone 17 Pro Max', big: 'Айфон 17 Про Макс', url: 'product.html?id=iphone17promax' },
    { id: 'iphone17pro',    img: 'img/iphon17pro.jpg', price: '190 000 ₽', small: 'iPhone 17 Pro',     big: 'Айфон 17 Про', url: 'product.html?id=iphone17pro' },
    { id: 'iphone17',       img: 'img/iphon17.jpg',    price: '190 000 ₽', small: 'iPhone 17',         big: 'Айфон 17', url: 'product.html?id=iphone17' },
    { id: 'iphone16promax', img: 'img/iphon16pm.jpg',  price: '190 000 ₽', small: 'iPhone 16 Pro Max', big: 'Айфон 16 Про Макс', url: 'product.html?id=iphone16promax' },
    { id: 'iphone16pro',    img: 'img/iphon16pro.jpg', price: '190 000 ₽', small: 'iPhone 16 Pro',     big: 'Айфон 16 Про', url: 'product.html?id=iphone16pro' },
    { id: 'iphone16',       img: 'img/iphon16.jpg',    price: '190 000 ₽', small: 'iPhone 16',         big: 'Айфон 16', url: 'product.html?id=iphone16' },
    { id: 'iphone15promax', img: 'img/iphon15pm.jpg',  price: '190 000 ₽', small: 'iPhone 15 Pro Max', big: 'Айфон 15 Про Макс', url: 'product.html?id=iphone15promax' },
    { id: 'iphone15pro',    img: 'img/iphon15pro.jpg', price: '190 000 ₽', small: 'iPhone 15 Pro',     big: 'Айфон 15 Про', url: 'product.html?id=iphone15pro' },
  ],
  2: [
    { id: 'iphoneair', img: 'img/iphonair.jpg', price: '190 000 ₽', small: 'iPhone Air', big: 'Айфон Air', url: 'product.html?id=iphoneair' },
  ],
  3: [
    { id: 'iphone17promax', img: 'img/iphon17pm.jpg', price: '190 000 ₽', small: 'iPhone 17 Pro Max', big: 'Айфон 17 Про Макс', url: 'product.html?id=iphone17promax' },
  ]
};

function renderPage(page) {
  if (!catalogGrid) return;
  catalogGrid.innerHTML = '';
  products[page].forEach(item => {
    catalogGrid.innerHTML += `
      <div class="catalog-card" data-id="${item.id}">
        <div class="card-top"><img src="${item.img}" alt="${item.big}"></div>
        <div class="price">${item.price}</div>
        <div class="model-small clickable-title" data-link="${item.url}">${item.small}</div>
        <div class="model-big clickable-title" data-link="${item.url}">${item.big}</div>
        <div class="card-actions">
          <button class="cart-btn" onclick="window.location.href='${item.url}'">Купить</button>
          <button class="fav-mini" data-id="${item.id}">
            <svg viewBox="0 0 24 24">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06
              a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78
              1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
      </div>
    `;
  });

  // Обработчики для заголовков товаров
  document.querySelectorAll('.clickable-title').forEach(title => {
    title.addEventListener('click', (e) => {
      const link = e.target.dataset.link;
      if (link) window.location.href = link;
    });
  });

  attachFavEvents();
  updatePagination();
}

function updatePagination() {
  if (!pageButtons.length || !prevBtn || !nextBtn) return;
  pageButtons.forEach(btn => {
    btn.classList.remove('active');
    if (Number(btn.dataset.page) === currentPage) btn.classList.add('active');
  });
  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === totalPages;
}

function changePage(newPage) {
  if (newPage < 1 || newPage > totalPages) return;
  currentPage = newPage;
  renderPage(currentPage);
}

if (prevBtn) prevBtn.addEventListener('click', () => changePage(currentPage - 1));
if (nextBtn) nextBtn.addEventListener('click', () => changePage(currentPage + 1));
pageButtons.forEach(btn => btn.addEventListener('click', () => changePage(Number(btn.dataset.page))));

renderPage(currentPage);

// =======================
// ИНИЦИАЛИЗАЦИЯ
// =======================
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initFavorites();
    initCart();
  });
} else {
  initFavorites();
  initCart();
}

// =======================
// НИЖНЯЯ НАВИГАЦИЯ
// =======================
(function () {
  const bnCatalog = document.getElementById('bnCatalog');
  if (bnCatalog) {
    bnCatalog.addEventListener('click', () => {
      if (typeof window._openBurger === 'function') window._openBurger();
    });
  }

  const bnCart = document.getElementById('bnCart');
  if (bnCart) {
    bnCart.addEventListener('click', () => {
      openCartModal();
    });
  }

  const bnFavorites = document.getElementById('bnFavorites');
  if (bnFavorites) {
    bnFavorites.addEventListener('click', () => {
      if (typeof openFavoritesModal === 'function') openFavoritesModal();
    });
  }

  const bnHelp = document.getElementById('bnHelp');
  if (bnHelp) {
    bnHelp.addEventListener('click', () => {
      alert('Раздел «Помощь» в разработке');
    });
  }

  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.bottom-nav-item').forEach(el => el.classList.remove('active'));
  if (page === '' || page === 'index.html') {
    const bnHome = document.getElementById('bnHome');
    if (bnHome) bnHome.classList.add('active');
  }
})();