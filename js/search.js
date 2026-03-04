// =======================
// СИСТЕМА ПОИСКА
// =======================

// База данных всех товаров для поиска
const allProducts = [
  { id: 'iphone17promax', name: 'iPhone 17 Pro Max', desc: 'Айфон 17 Про Макс', price: '190 000 ₽', img: 'img/iphon17pm.jpg', url: '/iphone-17-pro-max' },
  { id: 'iphone17pro', name: 'iPhone 17 Pro', desc: 'Айфон 17 Про', price: '190 000 ₽', img: 'img/iphon17pro.jpg', url: '/iphone-17-pro' },
  { id: 'iphone17', name: 'iPhone 17', desc: 'Айфон 17', price: '190 000 ₽', img: 'img/iphon17.jpg', url: '/iphone-17' },
  { id: 'iphone16promax', name: 'iPhone 16 Pro Max', desc: 'Айфон 16 Про Макс', price: '190 000 ₽', img: 'img/iphon16pm.jpg', url: '/iphone-16-pro-max' },
  { id: 'iphone16pro', name: 'iPhone 16 Pro', desc: 'Айфон 16 Про', price: '190 000 ₽', img: 'img/iphon16pro.jpg', url: '/iphone-16-pro' },
  { id: 'iphone16', name: 'iPhone 16', desc: 'Айфон 16', price: '190 000 ₽', img: 'img/iphon16.jpg', url: '/iphone-16' },
  { id: 'iphone15promax', name: 'iPhone 15 Pro Max', desc: 'Айфон 15 Про Макс', price: '190 000 ₽', img: 'img/iphon15pm.jpg', url: '/iphone-15-pro-max' },
  { id: 'iphone15pro', name: 'iPhone 15 Pro', desc: 'Айфон 15 Про', price: '190 000 ₽', img: 'img/iphon15pro.jpg', url: '/iphone-15-pro' },
  { id: 'iphoneair', name: 'iPhone Air', desc: 'Айфон Air', price: '190 000 ₽', img: 'img/iphonair.jpg', url: '/iphone-air' },
];

// =======================
// ДЕСКТОПНЫЙ ПОИСК (выпадающий список)
// =======================

function renderDesktopSearchResults(results, query) {
  const dropdown = document.getElementById('searchDropdown');
  const emptyState = dropdown.querySelector('.search-dropdown-empty');
  const noResults = dropdown.querySelector('.search-dropdown-no-results');
  const resultsContainer = dropdown.querySelector('.search-dropdown-results');
  
  if (!dropdown || !emptyState || !noResults || !resultsContainer) return;
  
  // Если нет запроса - показываем подсказку
  if (!query || query.trim() === '') {
    emptyState.style.display = 'block';
    noResults.classList.remove('visible');
    resultsContainer.classList.remove('visible');
    resultsContainer.innerHTML = '';
    return;
  }
  
  // Если есть результаты
  if (results.length > 0) {
    emptyState.style.display = 'none';
    noResults.classList.remove('visible');
    resultsContainer.classList.add('visible');
    
    resultsContainer.innerHTML = results.map(product => `
      <a href="${product.url}" class="search-dropdown-item">
        <img src="${product.img}" alt="${product.name}" class="search-dropdown-img">
        <div class="search-dropdown-info">
          <div class="search-dropdown-name">${product.name}</div>
          <div class="search-dropdown-desc">${product.desc}</div>
        </div>
        <div class="search-dropdown-price">${product.price}</div>
      </a>
    `).join('');
  } else {
    // Нет результатов
    emptyState.style.display = 'none';
    resultsContainer.classList.remove('visible');
    resultsContainer.innerHTML = '';
    noResults.classList.add('visible');
  }
}

function initDesktopSearch() {
  const desktopInput = document.getElementById('desktopSearchInput');
  const dropdown = document.getElementById('searchDropdown');
  
  if (!desktopInput || !dropdown) return;
  
  // Показываем dropdown при фокусе
  desktopInput.addEventListener('focus', () => {
    dropdown.classList.add('active');
  });
  
  // Живой поиск при вводе
  desktopInput.addEventListener('input', (e) => {
    const query = e.target.value;
    const results = searchProducts(query);
    renderDesktopSearchResults(results, query);
    
    if (query.trim() !== '') {
      dropdown.classList.add('active');
    }
  });
  
  // Закрытие при клике вне
  document.addEventListener('click', (e) => {
    if (!desktopInput.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.classList.remove('active');
    }
  });
  
  // Закрытие по Escape
  desktopInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      dropdown.classList.remove('active');
      desktopInput.blur();
    }
  });
}

// =======================
// МОБИЛЬНЫЙ ПОИСК (модальное окно)
// =======================

function openSearchModal() {
  const modal = document.getElementById('searchModal');
  const input = document.getElementById('searchInput');
  
  if (modal && input) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // ⭐ УБРАЛИ АВТОФОКУС - пользователь сам кликнет в поле
    // Это убирает фиолетовую обводку при открытии
    // setTimeout(() => {
    //   input.focus();
    // }, 300);
  }
}

function closeSearchModal() {
  const modal = document.getElementById('searchModal');
  const input = document.getElementById('searchInput');
  
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    
    if (input) {
      input.value = '';
      updateSearchClearButton();
      renderMobileSearchResults([]);
    }
  }
}

function updateSearchClearButton() {
  const input = document.getElementById('searchInput');
  const clearBtn = document.getElementById('searchClear');
  
  if (input && clearBtn) {
    if (input.value.length > 0) {
      clearBtn.classList.add('visible');
    } else {
      clearBtn.classList.remove('visible');
    }
  }
}

function searchProducts(query) {
  if (!query || query.trim() === '') {
    return [];
  }
  
  const lowerQuery = query.toLowerCase().trim();
  
  return allProducts.filter(product => {
    const nameMatch = product.name.toLowerCase().includes(lowerQuery);
    const descMatch = product.desc.toLowerCase().includes(lowerQuery);
    const idMatch = product.id.toLowerCase().includes(lowerQuery);
    
    return nameMatch || descMatch || idMatch;
  });
}

function renderMobileSearchResults(results) {
  const resultsGrid = document.querySelector('.search-results-grid');
  const emptyState = document.querySelector('.search-empty');
  const input = document.getElementById('searchInput');
  
  if (!resultsGrid || !emptyState) return;
  
  // Если нет запроса - показываем пустое состояние
  if (!input.value || input.value.trim() === '') {
    resultsGrid.innerHTML = '';
    resultsGrid.style.display = 'none';
    emptyState.style.display = 'block';
    
    const noResults = document.querySelector('.search-no-results');
    if (noResults) {
      noResults.classList.remove('visible');
    }
    return;
  }
  
  // Если есть результаты
  if (results.length > 0) {
    emptyState.style.display = 'none';
    resultsGrid.style.display = 'grid';
    
    resultsGrid.innerHTML = results.map(product => `
      <a href="${product.url}" class="search-result-card">
        <img src="${product.img}" alt="${product.name}" class="search-result-img">
        <div class="search-result-info">
          <div class="search-result-name">${product.name}</div>
          <div class="search-result-desc">${product.desc}</div>
          <div class="search-result-price">${product.price}</div>
        </div>
      </a>
    `).join('');
    
    let noResults = document.querySelector('.search-no-results');
    if (noResults) {
      noResults.classList.remove('visible');
    }
  } else {
    // Нет результатов
    resultsGrid.innerHTML = '';
    resultsGrid.style.display = 'none';
    emptyState.style.display = 'none';
    
    let noResults = document.querySelector('.search-no-results');
    if (!noResults) {
      noResults = document.createElement('div');
      noResults.className = 'search-no-results';
      noResults.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.35-4.35"></path>
        </svg>
        <h3>Ничего не найдено</h3>
        <p>Попробуйте изменить запрос</p>
      `;
      document.querySelector('.search-results').appendChild(noResults);
    }
    noResults.classList.add('visible');
  }
}

function initMobileSearch() {
  const searchIcon = document.getElementById('searchIcon');
  const searchModalClose = document.getElementById('searchModalClose');
  const searchClear = document.getElementById('searchClear');
  const searchInput = document.getElementById('searchInput');
  const searchModal = document.getElementById('searchModal');
  
  // Открытие по клику на иконку (только мобильные)
  if (searchIcon) {
    searchIcon.addEventListener('click', (e) => {
      e.preventDefault();
      openSearchModal();
    });
  }
  
  // Закрытие по кнопке
  if (searchModalClose) {
    searchModalClose.addEventListener('click', closeSearchModal);
  }
  
  // Закрытие по клику вне модального окна
  if (searchModal) {
    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) {
        closeSearchModal();
      }
    });
  }
  
  // Очистка поля
  if (searchClear) {
    searchClear.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
        updateSearchClearButton();
        renderMobileSearchResults([]);
      }
    });
  }
  
  // Живой поиск при вводе
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      updateSearchClearButton();
      const results = searchProducts(e.target.value);
      renderMobileSearchResults(results);
    });
    
    // Закрытие по Escape
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeSearchModal();
      }
    });
  }
}

// =======================
// ИНИЦИАЛИЗАЦИЯ
// =======================

function initSearch() {
  initDesktopSearch();
  initMobileSearch();
}

// Запускаем инициализацию
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSearch);
} else {
  initSearch();
}