// ===== ОБНОВЛЕННЫЙ PRODUCT.JS - ДОБАВЛЕНЫ ХАРАКТЕРИСТИКИ В КОРЗИНУ =====

document.addEventListener('DOMContentLoaded', function() {
  console.log('🚀 DOM загружен, начинаем инициализацию...');

  // Перенаправление по логотипу
  const logoEl = document.querySelector('.logo');
  if (logoEl) {
    logoEl.addEventListener('click', () => {
      window.location.href = 'index.html';
    });
  }

  // =======================
  // Данные для продуктов
  // =======================
  const products = {
    iphone17promax: {
      name: "Apple iPhone 17 Pro Max",
      price: "190 000 ₽",
      colors: {
        darkblue: { name: "Синий", image: "img/iphon17pm.jpg" },
        orange: { name: "Оранжевый", image: "img/iphon17pm2.jpg" },
        silver: { name: "Серебристый", image: "img/iphon17pm3.jpg" }
      },
      memory: ["256 ГБ", "512 ГБ", "1024 ГБ", "2048 ГБ"],
      sim: ["eSIM", "SIM + eSIM"],
      specs: {
        "Серия": "iPhone 17 Pro Max",
        "SIM-карта": "SIM + eSIM",
        "Процессор": "Apple A19 Pro (6-ядерный CPU + 6-ядерный CPU, 16-ядерный Neural Engine)",
        "Материал": "алюминиевый unibody",
        "Разъем": "USB-C",
        "Фронтальная камера": "18 Мп (Center Stage)",
        "Основная камера": "48 Мп + 48 Мп + 48 Мп (широкоугольная + сверхширокая + телеобъектив)",
        "Диагональ экрана": "6.9\"",
        "Разрешение": "2868×1320",
        "Поддержка": "MagSafe"
      }
    },
    iphone17pro: {
      name: "Apple iPhone 17 Pro",
      price: "175 000 ₽",
      colors: {
        silver: { name: "Серебристый", image: "img/iphona2.png" },
        black: { name: "Черный", image: "img/orange17pro.webp" }
      },
      memory: ["128 ГБ", "256 ГБ", "512 ГБ"],
      sim: ["eSIM", "SIM + eSIM"],
      specs: {
        "Серия": "iPhone 17 Pro",
        "SIM-карта": "SIM + eSIM",
        "Процессор": "Apple A19 Pro",
        "Материал": "титановый корпус",
        "Разъем": "USB-C",
        "Фронтальная камера": "18 Мп",
        "Основная камера": "48 Мп + 48 Мп + 12 Мп",
        "Диагональ экрана": "6.3\"",
        "Разрешение": "2556×1179",
        "Поддержка": "MagSafe"
      }
    },
    iphone17: {
      name: "Apple iPhone 17",
      price: "160 000 ₽",
      colors: {
        darkblue: { name: "Синий", image: "img/iphona1.png" },
        orange: { name: "Оранжевый", image: "img/iphona2.png" },
        silver: { name: "Серебристый", image: "img/iphona3.png" }
      },
      memory: ["256 ГБ", "512 ГБ", "1024 ГБ"],
      sim: ["eSIM", "SIM + eSIM"],
      specs: {
        "Серия": "iPhone 17",
        "SIM-карта": "SIM + eSIM",
        "Процессор": "Apple A18",
        "Материал": "алюминий + стекло",
        "Разъем": "USB-C",
        "Фронтальная камера": "12 Мп",
        "Основная камера": "48 Мп + 12 Мп",
        "Диагональ экрана": "6.1\"",
        "Разрешение": "2556×1179",
        "Поддержка": "MagSafe"
      }
    },
    iphone16promax: {
      name: "Apple iPhone 16 Pro Max",
      price: "100 000 ₽",
      colors: {
        darkblue: { name: "Синий", image: "img/iphona1.png" },
        orange: { name: "Оранжевый", image: "img/iphona2.png" },
        silver: { name: "Серебристый", image: "img/iphona3.png" }
      },
      memory: ["256 ГБ", "512 ГБ", "1024 ГБ"],
      sim: ["eSIM", "SIM + eSIM"],
      specs: {
        "Серия": "iPhone 16 Pro Max",
        "SIM-карта": "SIM + eSIM",
        "Процессор": "Apple A18 Pro",
        "Материал": "титановый корпус",
        "Разъем": "USB-C",
        "Диагональ экрана": "6.9\"",
        "Поддержка": "MagSafe"
      }
    },
    iphone16pro: {
      name: "Apple iPhone 16 Pro",
      price: "95 000 ₽",
      colors: {
        darkblue: { name: "Синий", image: "img/iphona1.png" },
        orange: { name: "Оранжевый", image: "img/iphona2.png" },
        silver: { name: "Серебристый", image: "img/iphona3.png" }
      },
      memory: ["256 ГБ", "512 ГБ", "1024 ГБ"],
      sim: ["eSIM", "SIM + eSIM"],
      specs: {
        "Серия": "iPhone 16 Pro",
        "SIM-карта": "SIM + eSIM",
        "Процессор": "Apple A18 Pro",
        "Материал": "титановый корпус",
        "Разъем": "USB-C",
        "Диагональ экрана": "6.3\"",
        "Поддержка": "MagSafe"
      }
    },
    iphone16: {
      name: "Apple iPhone 16",
      price: "85 000 ₽",
      colors: {
        darkblue: { name: "Синий", image: "img/iphona1.png" },
        orange: { name: "Оранжевый", image: "img/iphona2.png" },
        silver: { name: "Серебристый", image: "img/iphona3.png" }
      },
      memory: ["256 ГБ", "512 ГБ", "1024 ГБ"],
      sim: ["eSIM", "SIM + eSIM"],
      specs: {
        "Серия": "iPhone 16",
        "SIM-карта": "SIM + eSIM",
        "Процессор": "Apple A18",
        "Материал": "алюминий + стекло",
        "Разъем": "USB-C",
        "Диагональ экрана": "6.1\"",
        "Поддержка": "MagSafe"
      }
    },
  };

  // =======================
  // Определяем продукт по id из URL
  // =======================
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id') || 'iphone17promax';
  const product = products[productId];

  console.log('🎯 Выбран продукт:', productId);
  console.log('📱 Данные продукта:', product);

  if (!product) {
    console.error('❌ Продукт не найден:', productId);
    alert('Продукт не найден! ID: ' + productId);
    return;
  }

  // =======================
  // Контейнеры
  // =======================
  const titleEl = document.getElementById("product-title");
  const priceEl = document.getElementById("product-price");
  const mainImg = document.getElementById("mainImg");
  const colorOptions = document.getElementById("colorOptions");
  const thumbsContainer = document.querySelector(".thumbs");
  const memoryContainer = document.getElementById("memoryOptions");
  const simContainer = document.getElementById("simOptions");
  const specsContainer = document.getElementById("specsList");
  const favBtn = document.querySelector('.product-fav');
  const buyBtn = document.querySelector('.buy-btn');

  // ===== ПЕРЕМЕННЫЕ ДЛЯ ВЫБРАННЫХ ХАРАКТЕРИСТИК =====
  let selectedColor = null;
  let selectedColorName = "";
  let selectedMemory = "";
  let selectedSim = "";

  // =======================
  // Устанавливаем название и цену
  // =======================
  if (titleEl) {
    titleEl.textContent = product.name;
  }

  if (priceEl) {
    priceEl.textContent = product.price;
  }

  // =======================
  // Генерация кнопок цветов и миниатюр
  // =======================
  const colorKeys = Object.keys(product.colors);
  selectedColor = colorKeys[0]; // Первый цвет по умолчанию
  selectedColorName = product.colors[selectedColor].name;

  if (colorOptions && thumbsContainer) {
    colorOptions.innerHTML = "";
    thumbsContainer.innerHTML = "";

    colorKeys.forEach(color => {
      // Кнопка цвета
      const btn = document.createElement("button");
      btn.className = "color-btn";
      btn.dataset.color = color;
      btn.style.backgroundColor = color;
      if (color === selectedColor) btn.classList.add("active");
      colorOptions.appendChild(btn);

      // Миниатюра
      const thumb = document.createElement("img");
      thumb.src = product.colors[color].image;
      thumb.dataset.color = color;
      if (color === selectedColor) thumb.classList.add("active");
      thumbsContainer.appendChild(thumb);
    });

    // Устанавливаем начальное изображение mainImg
    if (mainImg) {
      mainImg.src = product.colors[selectedColor].image;
    }
  }

  // =======================
  // Генерация кнопок памяти
  // =======================
  if (memoryContainer && product.memory) {
    memoryContainer.innerHTML = "";
    
    product.memory.forEach((mem, i) => {
      const btn = document.createElement("button");
      btn.className = "mem-btn";
      btn.textContent = mem;
      if (i === 0) {
        btn.classList.add("active");
        selectedMemory = mem; // Устанавливаем по умолчанию
      }
      memoryContainer.appendChild(btn);
    });
  }

  // =======================
  // Генерация кнопок SIM
  // =======================
  if (simContainer && product.sim) {
    simContainer.innerHTML = "";
    
    product.sim.forEach((simType, i) => {
      const btn = document.createElement("button");
      btn.className = "sim-btn";
      btn.textContent = simType;
      if (i === 0) {
        btn.classList.add("active");
        selectedSim = simType; // Устанавливаем по умолчанию
      }
      simContainer.appendChild(btn);
    });
    
    // События на кнопки SIM
    document.querySelectorAll(".sim-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".sim-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        selectedSim = btn.textContent;
        console.log('📱 Выбран SIM:', selectedSim);
        
        // ✅ ВАЖНО: Обновляем состояние кнопки при смене SIM!
        updateCartButtonState();
      });
    });
  }

  // =======================
  // Генерация характеристик
  // =======================
  if (specsContainer && product.specs) {
    specsContainer.innerHTML = "";
    
    Object.entries(product.specs).forEach(([label, value]) => {
      const specItem = document.createElement("div");
      specItem.className = "spec-item";
      specItem.innerHTML = `
        <span class="spec-label">${label}</span>
        <span class="spec-value">${value}</span>
      `;
      specsContainer.appendChild(specItem);
    });
  }

  // =======================
  // Функция смены цвета
  // =======================
  function changeColor(color) {
    selectedColor = color;
    selectedColorName = product.colors[color].name;
    console.log('🎨 Выбран цвет:', selectedColorName);
    
    if (mainImg) {
      mainImg.style.opacity = 0;
      setTimeout(() => {
        mainImg.src = product.colors[color].image;
        mainImg.style.opacity = 1;
      }, 150);
    }

    document.querySelectorAll(".color-btn").forEach(b => 
      b.classList.toggle("active", b.dataset.color === color)
    );
    document.querySelectorAll(".thumbs img").forEach(img => 
      img.classList.toggle("active", img.dataset.color === color)
    );
    
    // ✅ ВАЖНО: Обновляем состояние кнопки при смене цвета!
    updateCartButtonState();
  }

  // =======================
  // События на кнопки цветов и миниатюры
  // =======================
  document.querySelectorAll(".color-btn").forEach(btn => {
    btn.addEventListener("click", () => changeColor(btn.dataset.color));
  });

  document.querySelectorAll(".thumbs img").forEach(img => {
    img.addEventListener("click", () => changeColor(img.dataset.color));
  });

  // =======================
  // События на кнопки памяти
  // =======================
  document.querySelectorAll(".mem-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mem-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedMemory = btn.textContent;
      console.log('💾 Выбрана память:', selectedMemory);
      
      // ✅ ВАЖНО: Обновляем состояние кнопки при смене памяти!
      updateCartButtonState();
    });
  });

  // =======================
  // Стрелки
  // =======================
  let currentIndex = 0;
  const leftArrow = document.querySelector(".arrow.left");
  const rightArrow = document.querySelector(".arrow.right");

  if (leftArrow) {
    leftArrow.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + colorKeys.length) % colorKeys.length;
      changeColor(colorKeys[currentIndex]);
    });
  }

  if (rightArrow) {
    rightArrow.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % colorKeys.length;
      changeColor(colorKeys[currentIndex]);
    });
  }

  // =======================
  // Блюр при наведении на меню
  // =======================
  document.querySelectorAll('.menu-item').forEach(item => {
    const dropdown = item.querySelector('.dropdown');
    item.addEventListener('mouseenter', () => {
      if (dropdown) document.body.classList.add('blur-active');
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

  function isFavorite(productIdToCheck) {
    const favorites = getFavorites();
    return favorites.some(item => item.id === productIdToCheck);
  }

  function toggleFavorite(productData) {
    let favorites = getFavorites();
    const index = favorites.findIndex(item => item.id === productData.id);
    
    if (index > -1) {
      favorites.splice(index, 1);
    } else {
      favorites.push(productData);
    }
    
    saveFavorites(favorites);
    updateFavCounter();
    updateFavButton();
  }

  function updateFavButton() {
    if (!favBtn) return;
    if (isFavorite(productId)) {
      favBtn.classList.add('active');
    } else {
      favBtn.classList.remove('active');
    }
  }

  if (favBtn) {
    favBtn.dataset.id = productId;
    
    favBtn.addEventListener('click', (e) => {
      e.preventDefault();
      
      const productData = {
        id: productId,
        img: product.colors[selectedColor].image,
        price: product.price,
        small: product.name,
        big: product.name
      };
      
      toggleFavorite(productData);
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
          const removedProductId = btn.dataset.id;
          let favorites = getFavorites();
          favorites = favorites.filter(item => item.id !== removedProductId);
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

  // =======================
  // СИСТЕМА КОРЗИНЫ (С ХАРАКТЕРИСТИКАМИ!)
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

  // ===== КЛЮЧЕВАЯ ФУНКЦИЯ: ДОБАВЛЕНИЕ В КОРЗИНУ С ХАРАКТЕРИСТИКАМИ =====
  function addToCart(productToAdd) {
    let cart = getCart();
    
    // Проверяем наличие товара с ТАКИМИ ЖЕ характеристиками
    const existingItem = cart.find(item => 
      item.id === productToAdd.id &&
      item.memory === productToAdd.memory &&
      item.color === productToAdd.color &&
      item.sim === productToAdd.sim
    );
    
    if (existingItem) {
      // Увеличиваем количество если характеристики совпадают
      existingItem.quantity += 1;
      console.log('📦 Увеличено количество существующего товара');
    } else {
      // Добавляем как новый товар с характеристиками
      cart.push({ ...productToAdd, quantity: 1 });
      console.log('✅ Добавлен новый товар с характеристиками:', productToAdd);
    }
    
    saveCart(cart);
    updateCartCounter();
    updateCartButtonState();
    renderCart();
  }

  function removeFromCart(productIdToRemove, memory, color, sim) {
    let cart = getCart();
    cart = cart.filter(item => !(
      item.id === productIdToRemove &&
      item.memory === memory &&
      item.color === color &&
      item.sim === sim
    ));
    saveCart(cart);
    updateCartCounter();
    updateCartButtonState();
    renderCart();
  }

  function updateQuantity(productIdToUpdate, memory, color, sim, newQuantity) {
    let cart = getCart();
    const item = cart.find(item => 
      item.id === productIdToUpdate &&
      item.memory === memory &&
      item.color === color &&
      item.sim === sim
    );
    
    if (item) {
      if (newQuantity <= 0) {
        removeFromCart(productIdToUpdate, memory, color, sim);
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
        // Формируем строку с характеристиками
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
          const productIdToUpdate = cartItem.dataset.id;
          const memory = cartItem.dataset.memory;
          const color = cartItem.dataset.color;
          const sim = cartItem.dataset.sim;
          const item = cart.find(i => 
            i.id === productIdToUpdate &&
            i.memory === memory &&
            i.color === color &&
            i.sim === sim
          );
          if (item) {
            updateQuantity(productIdToUpdate, memory, color, sim, item.quantity - 1);
          }
        });
      });
      
      itemsContainer.querySelectorAll('.qty-plus').forEach(btn => {
        btn.addEventListener('click', () => {
          const cartItem = btn.closest('.cart-item');
          const productIdToUpdate = cartItem.dataset.id;
          const memory = cartItem.dataset.memory;
          const color = cartItem.dataset.color;
          const sim = cartItem.dataset.sim;
          const item = cart.find(i => 
            i.id === productIdToUpdate &&
            i.memory === memory &&
            i.color === color &&
            i.sim === sim
          );
          if (item) {
            updateQuantity(productIdToUpdate, memory, color, sim, item.quantity + 1);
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

  function updateCartButtonState() {
    const cart = getCart();
    const cartItem = cart.find(item => 
      item.id === productId &&
      item.memory === selectedMemory &&
      item.color === selectedColorName &&
      item.sim === selectedSim
    );
    const qtyControls = document.querySelector('.quantity-controls');
    const qtyValue = document.querySelector('.qty-value');
    
    if (cartItem) {
      // Товар с ЭТИМИ характеристиками в корзине
      if (buyBtn) buyBtn.classList.add('hidden');
      if (qtyControls) {
        qtyControls.classList.add('active');
        if (qtyValue) {
          qtyValue.textContent = cartItem.quantity;
        }
      }
    } else {
      // Товара с этими характеристиками нет в корзине
      if (buyBtn) buyBtn.classList.remove('hidden');
      if (qtyControls) qtyControls.classList.remove('active');
    }
  }

  function initCart() {
    updateCartCounter();
    updateCartButtonState();
    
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
        if (typeof openCheckoutForm === 'function') {
          openCheckoutForm();
        } else {
          alert('Функция оформления заказа не найдена');
        }
      });
    }

    // ===== КНОПКА "КУПИТЬ" С СОХРАНЕНИЕМ ХАРАКТЕРИСТИК =====
    if (buyBtn) {
      buyBtn.addEventListener('click', () => {
        console.log('🛒 Добавление в корзину...');
        console.log('ID:', productId);
        console.log('Память:', selectedMemory);
        console.log('Цвет:', selectedColorName);
        console.log('SIM:', selectedSim);
        
        const productData = {
          id: productId,
          img: product.colors[selectedColor].image,
          price: product.price,
          small: product.name,
          big: product.name,
          memory: selectedMemory,      // ← СОХРАНЯЕМ
          color: selectedColorName,    // ← СОХРАНЯЕМ
          sim: selectedSim             // ← СОХРАНЯЕМ
        };
        
        addToCart(productData);
        console.log('✅ Товар добавлен в корзину с характеристиками!');
      });
    }

    // Кнопки +/- на странице товара
    const qtyMinusBtn = document.querySelector('.qty-minus-product');
    const qtyPlusBtn = document.querySelector('.qty-plus-product');
    
    if (qtyMinusBtn) {
      qtyMinusBtn.addEventListener('click', () => {
        const cart = getCart();
        const item = cart.find(i => 
          i.id === productId &&
          i.memory === selectedMemory &&
          i.color === selectedColorName &&
          i.sim === selectedSim
        );
        if (item) {
          if (item.quantity > 1) {
            updateQuantity(productId, selectedMemory, selectedColorName, selectedSim, item.quantity - 1);
          } else {
            removeFromCart(productId, selectedMemory, selectedColorName, selectedSim);
          }
        }
      });
    }
    
    if (qtyPlusBtn) {
      qtyPlusBtn.addEventListener('click', () => {
        const cart = getCart();
        const item = cart.find(i => 
          i.id === productId &&
          i.memory === selectedMemory &&
          i.color === selectedColorName &&
          i.sim === selectedSim
        );
        if (item) {
          updateQuantity(productId, selectedMemory, selectedColorName, selectedSim, item.quantity + 1);
        }
      });
    }
  }

  // =======================
  // НОВОЕ: СИНХРОНИЗАЦИЯ МЕЖДУ СТРАНИЦАМИ
  // =======================
  window.addEventListener('storage', (e) => {
    if (e.key === 'cart') {
      updateCartCounter();
      updateCartButtonState();
      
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

  // =======================
  // БУРГЕР-МЕНЮ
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

  // =======================
  // ИНИЦИАЛИЗАЦИЯ
  // =======================
  initFavorites();
  initCart();

  console.log('✅ Инициализация завершена успешно!');
  console.log('Текущие выбранные характеристики:');
  console.log('- Память:', selectedMemory);
  console.log('- Цвет:', selectedColorName);
  console.log('- SIM:', selectedSim);
});