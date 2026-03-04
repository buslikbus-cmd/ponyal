document.addEventListener('DOMContentLoaded', () => {

  /* ===============================
     ПРОСТОЙ СВАЙП БЕЗ БЕСКОНЕЧНОСТИ
     =============================== */
  const wrapper = document.querySelector('.iphone-tabs-wrapper');
  const slider = document.querySelector('.iphone-tabs');

  const isMobile = window.innerWidth <= 900;
  
  if (!isMobile) {
    let isDown = false;
    let startX;
    let scrollLeft;

    wrapper.addEventListener('mousedown', (e) => {
      isDown = true;
      wrapper.style.cursor = 'grabbing';
      startX = e.pageX - wrapper.offsetLeft;
      scrollLeft = wrapper.scrollLeft;
    });

    wrapper.addEventListener('mouseleave', () => {
      isDown = false;
      wrapper.style.cursor = 'grab';
    });

    wrapper.addEventListener('mouseup', () => {
      isDown = false;
      wrapper.style.cursor = 'grab';
    });

    wrapper.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - wrapper.offsetLeft;
      const walk = (x - startX) * 2;
      wrapper.scrollLeft = scrollLeft - walk;
    });
  }

  /* ===============================
     DATA — ВСЕ МОДЕЛИ
     =============================== */
  const MODELS = {
    iphone17promax: {
      title: 'iPhone 17 Pro Max',
      price: '190 000 ₽',
      subtitle: 'Apple iPhone 17 Pro Max',
      name: 'Айфон 17 Про Макс',
      img: 'img/iphon17pm.jpg',
      link: 'product.html?id=iphone17promax'
    },
    iphone17pro: {
      title: 'iPhone 17 Pro',
      price: '175 000 ₽',
      subtitle: 'Apple iPhone 17 Pro',
      name: 'Айфон 17 Про',
      img: 'img/iphon17pro.jpg',
      link: 'product.html?id=iphone17pro'
    },
    iphone17: {
      title: 'iPhone 17',
      price: '98 000 ₽',
      subtitle: 'Apple iPhone 17',
      name: 'Айфон 17',
      img: 'img/iphon17.jpg',
      link: 'product.html?id=iphone17'
    },
    iphone16promax: {
      title: 'iPhone 16 Pro Max',
      price: '98 000 ₽',
      subtitle: 'Apple iPhone 16 Pro Max',
      name: 'Айфон 16 Про Макс',
      img: 'img/iphon16pm.jpg',
      link: 'product.html?id=iphone16promax'
    },
    iphone16pro: {
      title: 'iPhone 16 Pro',
      price: '98 000 ₽',
      subtitle: 'Apple iPhone 16 Pro',
      name: 'Айфон 16 Про',
      img: 'img/iphon16pro.jpg',
      link: 'product.html?id=iphone16pro'
    },
    iphone16plus: {
      title: 'iPhone 16 Plus',
      price: '95 000 ₽',
      subtitle: 'Apple iPhone 16 Plus',
      name: 'Айфон 16 Плюс',
      img: 'img/iphon16plus.jpg',
      link: 'product.html?id=iphone16plus'
    },
    iphone16: {
      title: 'iPhone 16',
      price: '98 000 ₽',
      subtitle: 'Apple iPhone 16',
      name: 'Айфон 16',
      img: 'img/iphon16.jpg',
      link: 'product.html?id=iphone16'
    },
    iphone16e: {
      title: 'iPhone 16e',
      price: '85 000 ₽',
      subtitle: 'Apple iPhone 16e',
      name: 'Айфон 16e',
      img: 'img/iphon16e.jpg',
      link: 'product.html?id=iphone16e'
    },
    iphoneair: {
      title: 'iPhone Air',
      price: '98 000 ₽',
      subtitle: 'Apple iPhone Air',
      name: 'Айфон Эир',
      img: 'img/iphonair.jpg',
      link: 'product.html?id=iphoneair'
    },
    iphone15promax: {
      title: 'iPhone 15 Pro Max',
      price: '98 000 ₽',
      subtitle: 'Apple iPhone 15 Pro Max',
      name: 'Айфон 15 Про Макс',
      img: 'img/iphon15pm.jpg',
      link: 'product.html?id=iphone15promax'
    },
    iphone15pro: {
      title: 'iPhone 15 Pro',
      price: '98 000 ₽',
      subtitle: 'Apple iPhone 15 Pro',
      name: 'Айфон 15 Про',
      img: 'img/iphon15pro.jpg',
      link: 'product.html?id=iphone15pro'
    },
    iphone15plus: {
      title: 'iPhone 15 Plus',
      price: '92 000 ₽',
      subtitle: 'Apple iPhone 15 Plus',
      name: 'Айфон 15 Плюс',
      img: 'img/iphon15plus.jpg',
      link: 'product.html?id=iphone15plus'
    },
    iphone15: {
      title: 'iPhone 15',
      price: '98 000 ₽',
      subtitle: 'Apple iPhone 15',
      name: 'Айфон 15',
      img: 'img/iphon15.jpg',
      link: 'product.html?id=iphone15'
    },
    iphone14plus: {
      title: 'iPhone 14 Plus',
      price: '85 000 ₽',
      subtitle: 'Apple iPhone 14 Plus',
      name: 'Айфон 14 Плюс',
      img: 'img/iphon14plus.jpg',
      link: 'product.html?id=iphone14plus'
    },
    iphone14: {
      title: 'iPhone 14',
      price: '78 000 ₽',
      subtitle: 'Apple iPhone 14',
      name: 'Айфон 14',
      img: 'img/iphon14.jpg',
      link: 'product.html?id=iphone14'
    },
    iphone13: {
      title: 'iPhone 13',
      price: '65 000 ₽',
      subtitle: 'Apple iPhone 13',
      name: 'Айфон 13',
      img: 'img/iphon13.jpg',
      link: 'product.html?id=iphone13'
    },
    iphone12: {
      title: 'iPhone 12',
      price: '55 000 ₽',
      subtitle: 'Apple iPhone 12',
      name: 'Айфон 12',
      img: 'img/iphon12.jpg',
      link: 'product.html?id=iphone12'
    },
    iphone11: {
      title: 'iPhone 11',
      price: '45 000 ₽',
      subtitle: 'Apple iPhone 11',
      name: 'Айфон 11',
      img: 'img/iphon11.jpg',
      link: 'product.html?id=iphone11'
    }
  };

  /* ===============================
     DOM ELEMENTS
     =============================== */
  const tabs = document.querySelectorAll('.iphone-tab');
  const title = document.querySelector('.model-title');
  const breadcrumb = document.querySelector('.breadcrumbs strong');

  const img = document.getElementById('modelImage');
  const price = document.getElementById('modelPrice');
  const subtitle = document.getElementById('modelSubtitle');
  const name = document.getElementById('modelName');
  const link = document.getElementById('modelLink');
  const favBtn = document.querySelector('.model-fav');

  /* ===============================
     SET MODEL
     =============================== */
  let currentProductId = 'iphone17promax'; // Добавляем глобальную переменную
  
  function setModel(key) {
    const data = MODELS[key];
    if (!data) return;

    currentProductId = key; // Обновляем текущий ID

    title.textContent = data.title;
    breadcrumb.textContent = data.title;

    img.src = data.img;
    img.alt = data.title;
    price.textContent = data.price;
    subtitle.textContent = data.subtitle;
    name.textContent = data.name;
    link.href = data.link;
    
    // Делаем название товара кликабельным
    if (name) {
      name.style.cursor = 'pointer';
      name.onclick = () => window.location.href = data.link;
    }
    
    // Обновляем data-id кнопки избранного
    if (favBtn) {
      favBtn.dataset.id = key;
      updateFavButton();
    }
  }

  /* ===============================
     TAB CLICK
     =============================== */
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const key = tab.textContent
        .toLowerCase()
        .replace(/\s+/g, '');
      setModel(key);
    });
  });

  /* ===============================
     LOAD FROM URL
     =============================== */
  const params = new URLSearchParams(window.location.search);
  const urlModel = params.get('model');

  if (urlModel && MODELS[urlModel]) {
    setModel(urlModel);

    tabs.forEach(tab => {
      const key = tab.textContent.toLowerCase().replace(/\s+/g, '');
      tab.classList.toggle('active', key === urlModel);
    });
  } else {
    setModel('iphone17promax');
  }

  /* ===============================
     СИСТЕМА ИЗБРАННОГО
     =============================== */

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
    updateFavButton();
  }

  function updateFavButton() {
    if (!favBtn) return;
    const productId = favBtn.dataset.id;
    if (isFavorite(productId)) {
      favBtn.classList.add('active');
    } else {
      favBtn.classList.remove('active');
    }
  }

  if (favBtn) {
    favBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const productId = favBtn.dataset.id;
      const data = MODELS[productId];
      
      if (data) {
        const product = {
          id: productId,
          img: data.img,
          price: data.price,
          small: data.subtitle,
          big: data.name
        };
        toggleFavorite(product);
      }
    });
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
    const favorites = getFavorites();
    const grid = document.querySelector('.favorites-grid');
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
          updateFavButton();
        });
      });
    }
  }

  function initFavorites() {
    updateFavCounter();
    updateFavButton();
    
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
        if (e.target === modal) {
          closeFavoritesModal();
        }
      });
    }
  }

  /* ===============================
     СИСТЕМА КОРЗИНЫ
     =============================== */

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
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    
    saveCart(cart);
    updateCartCounter();
    updateCartButtonState();
    renderCart();
  }

  function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    updateCartCounter();
    updateCartButtonState();
    renderCart();
  }

  function updateQuantity(productId, newQuantity) {
    let cart = getCart();
    const item = cart.find(item => item.id === productId);
    
    if (item) {
      if (newQuantity <= 0) {
        removeFromCart(productId);
      } else {
        item.quantity = newQuantity;
        saveCart(cart);
        updateCartCounter();
        updateCartButtonState();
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
          const productId = cartItem.dataset.id;
          const memory = cartItem.dataset.memory;
          const color = cartItem.dataset.color;
          const sim = cartItem.dataset.sim;
          removeFromCart(productId, memory, color, sim);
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

  function initCart() {
    updateCartCounter();
    
    // Иконка корзины в шапке
    const cartIcon = document.querySelector('.icon[title="Корзина"]');
    if (cartIcon) {
      cartIcon.addEventListener('click', (e) => {
        e.preventDefault();
        openCartModal();
      });
    }
    
    // Кнопка закрытия
    const closeBtn = document.querySelector('.cart-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeCartModal);
    }
    
    // Закрытие по клику вне модального окна
    const modal = document.getElementById('cartModal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeCartModal();
      });
    }
    
    // Кнопка оформления заказа
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        const cart = getCart();
        if (cart.length > 0) {
          window.location.href = 'checkout.html';
        }
      });
    }
  }

  /* ===============================
     НОВОЕ: СИНХРОНИЗАЦИЯ МЕЖДУ СТРАНИЦАМИ
     =============================== */
  window.addEventListener('storage', (e) => {
    if (e.key === 'cart') {
      updateCartCounter();
      
      // Обновляем корзину если она открыта
      const cartModal = document.getElementById('cartModal');
      if (cartModal && cartModal.classList.contains('active')) {
        renderCart();
      }
    } else if (e.key === 'favorites') {
      updateFavCounter();
      updateFavButton();
      
      // Обновляем избранное если оно открыто
      const favModal = document.getElementById('favoritesModal');
      if (favModal && favModal.classList.contains('active')) {
        renderFavorites();
      }
    }
  });

  /* ===============================
     БУРГЕР-МЕНЮ
     =============================== */
  let historyStack = ['root'];

  (function () {
    const overlay  = document.getElementById('burgerOverlay');
    const bMenu    = document.getElementById('burgerMenu');
    const bBtn     = document.getElementById('burgerBtn');
    const bClose   = document.getElementById('burgerClose');
    const bBack    = document.getElementById('burgerBack');
    const bTitle   = document.getElementById('burgerTitle');

    if (!bMenu) return;

    function resetBurger() {
      document.querySelectorAll('.burger-level')
        .forEach(l => l.classList.remove('active', 'previous'));
      const root = document.querySelector('[data-level="root"]');
      if (root) root.classList.add('active');
      if (bBack)  { bBack.style.display = 'none'; }
      if (bTitle) { bTitle.textContent = 'Каталог'; }
      historyStack = ['root'];
    }

    function openBurger() {
      bMenu.classList.add('active');
      if (overlay) overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeBurger() {
      bMenu.classList.remove('active');
      if (overlay) overlay.classList.remove('active');
      document.body.style.overflow = '';
      resetBurger();
    }

    window._openBurger  = openBurger;
    window._closeBurger = closeBurger;

    if (bBtn) {
      bBtn.addEventListener('click', openBurger);
    }

    if (bClose) {
      bClose.addEventListener('click', closeBurger);
    }

    if (overlay) {
      overlay.addEventListener('click', closeBurger);
    }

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

  /* ===============================
     НИЖНЯЯ НАВИГАЦИЯ
     =============================== */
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
        openFavoritesModal();
      });
    }

    const bnHelp = document.getElementById('bnHelp');
    if (bnHelp) {
      bnHelp.addEventListener('click', () => {
        // TODO: Добавить раздел помощи
        console.log('Переход в раздел помощи');
      });
    }
  })();

  // Блюр при наведении на меню
  document.querySelectorAll('.menu-item').forEach(item => {
    const dropdownEl = item.querySelector('.dropdown');
    item.addEventListener('mouseenter', () => {
      if (dropdownEl) document.body.classList.add('blur-active');
    });
    item.addEventListener('mouseleave', () => {
      document.body.classList.remove('blur-active');
    });
  });

  /* ===============================
     ИНИЦИАЛИЗАЦИЯ
     =============================== */
  initFavorites();
  initCart();
});