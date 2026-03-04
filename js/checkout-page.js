// ===== СКРИПТ ДЛЯ СТРАНИЦЫ ОФОРМЛЕНИЯ ЗАКАЗА checkout.html =====

document.addEventListener('DOMContentLoaded', function() {
  console.log('🛒 Страница оформления заказа загружена');

  // =======================
  // ФУНКЦИИ ДЛЯ РАБОТЫ С КОРЗИНОЙ
  // =======================

  function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
  }

  function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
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

  function calculateItemTotal(item) {
    const priceString = item.price.replace(/[^\d]/g, '');
    const price = parseInt(priceString);
    return price * item.quantity;
  }

  // =======================
  // ОТОБРАЖЕНИЕ ТОВАРОВ В ЗАКАЗЕ
  // =======================

  function renderOrderItems() {
    const cart = getCart();
    const itemsList = document.getElementById('orderItemsList');
    const totalPriceEl = document.getElementById('orderTotalPrice');
    const emptyCart = document.getElementById('emptyCart');
    const checkoutContainer = document.getElementById('checkoutContainer');
    
    if (!itemsList || !totalPriceEl) return;
    
    if (cart.length === 0) {
      // Показываем сообщение о пустой корзине
      if (emptyCart) emptyCart.style.display = 'block';
      if (checkoutContainer) checkoutContainer.style.display = 'none';
      return;
    }
    
    // Скрываем сообщение о пустой корзине
    if (emptyCart) emptyCart.style.display = 'none';
    if (checkoutContainer) checkoutContainer.style.display = 'grid';
    
    itemsList.innerHTML = cart.map(item => {
      const specs = [];
      if (item.memory) specs.push(item.memory);
      if (item.color) specs.push(item.color);
      if (item.sim) specs.push(item.sim);
      const specsText = specs.length > 0 ? specs.join(', ') : 'Стандартная комплектация';
      
      const itemTotal = calculateItemTotal(item);
      
      return `
        <div class="order-item">
          <img src="${item.img}" alt="${item.big}" class="order-item-img">
          <div class="order-item-info">
            <div class="order-item-name">${item.big}</div>
            <div class="order-item-specs">${specsText}</div>
            <div class="order-item-qty">Количество: ${item.quantity} шт.</div>
          </div>
          <div class="order-item-price">${formatPrice(itemTotal)}</div>
        </div>
      `;
    }).join('');
    
    const total = calculateTotal();
    totalPriceEl.textContent = formatPrice(total);
  }

  // =======================
  // МАСКА ДЛЯ ТЕЛЕФОНА
  // =======================

  function initPhoneMask() {
    const phoneInput = document.getElementById('orderPhone');
    if (!phoneInput) return;
    
    phoneInput.addEventListener('input', function(e) {
      let value = e.target.value.replace(/\D/g, '');
      
      if (value.length === 0) {
        e.target.value = '';
        return;
      }
      
      if (value[0] !== '7' && value[0] !== '8') {
        value = '7' + value;
      }
      
      if (value[0] === '8') {
        value = '7' + value.slice(1);
      }
      
      let formattedValue = '+7';
      
      if (value.length > 1) {
        formattedValue += ' (' + value.substring(1, 4);
      }
      if (value.length >= 5) {
        formattedValue += ') ' + value.substring(4, 7);
      }
      if (value.length >= 8) {
        formattedValue += '-' + value.substring(7, 9);
      }
      if (value.length >= 10) {
        formattedValue += '-' + value.substring(9, 11);
      }
      
      e.target.value = formattedValue;
    });
    
    phoneInput.addEventListener('keydown', function(e) {
      if (e.key === 'Backspace' && e.target.value === '+7') {
        e.preventDefault();
      }
    });
  }

  // =======================
  // ОТПРАВКА ЗАКАЗА
  // =======================

  function submitOrder(e) {
    e.preventDefault();
    
    const name = document.getElementById('orderName').value.trim();
    const phone = document.getElementById('orderPhone').value.trim();
    const email = document.getElementById('orderEmail').value.trim();
    const comment = document.getElementById('orderComment').value.trim();
    
    if (!name || !phone) {
      alert('Пожалуйста, заполните обязательные поля (Имя и Телефон)');
      return;
    }
    
    const cart = getCart();
    if (cart.length === 0) {
      alert('Корзина пуста!');
      return;
    }
    
    const total = calculateTotal();
    
    // Формируем данные заказа
    const orderData = {
      name: name,
      phone: phone,
      email: email || 'Не указано',
      comment: comment || 'Нет комментариев',
      items: cart.map(item => {
        const specs = [];
        if (item.memory) specs.push(item.memory);
        if (item.color) specs.push(item.color);
        if (item.sim) specs.push(item.sim);
        return {
          name: item.big,
          price: item.price,
          quantity: item.quantity,
          specs: specs.join(', ')
        };
      }),
      total: formatPrice(total)
    };
    
    // Отправка через EmailJS
    sendOrderEmail(orderData);
  }

  function sendOrderEmail(orderData) {
    // Формируем текст письма
    let itemsList = orderData.items.map((item, index) => 
      `${index + 1}. ${item.name} ${item.specs ? '(' + item.specs + ')' : ''} - ${item.price} x ${item.quantity} шт.`
    ).join('\n');
    
    const emailBody = `
Новый заказ с сайта iStore!

Данные покупателя:
Имя: ${orderData.name}
Телефон: ${orderData.phone}
Email: ${orderData.email}

Товары:
${itemsList}

Итого: ${orderData.total}

Комментарий к заказу:
${orderData.comment}
    `;
    
    // Показываем индикатор загрузки
    const submitBtn = document.querySelector('.checkout-submit');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Отправка...';
    submitBtn.disabled = true;
    
    // EmailJS параметры
    emailjs.send('service_yzlpioi', 'template_c0fjmvo', {
      to_email: 'buslikbus@gmail.com',
      from_name: orderData.name,
      from_phone: orderData.phone,
      from_email: orderData.email,
      message: emailBody,
      order_total: orderData.total
    })
    .then(() => {
      // Очищаем корзину
      localStorage.removeItem('cart');
      
      // Показываем красивое модальное окно успеха
      showSuccessModal();
    })
    .catch((error) => {
      console.error('Ошибка отправки:', error);
      alert('❌ Произошла ошибка при отправке заказа.\n\nПожалуйста, позвоните нам по телефону или попробуйте позже.');
    })
    .finally(() => {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    });
  }

  // =======================
  // МОДАЛЬНОЕ ОКНО УСПЕШНОЙ ОТПРАВКИ
  // =======================
  
  function showSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }
  
  function hideSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
    // Перенаправляем на главную
    window.location.href = 'index.html';
  }

  // =======================
  // ИНИЦИАЛИЗАЦИЯ
  // =======================

  // Отображаем товары
  renderOrderItems();
  
  // Инициализируем маску телефона
  initPhoneMask();
  
  // Обработчик формы
  const orderForm = document.getElementById('orderForm');
  if (orderForm) {
    orderForm.addEventListener('submit', submitOrder);
  }
  
  // Обработчик кнопки в модальном окне успеха
  const successBtn = document.getElementById('successBtn');
  if (successBtn) {
    successBtn.addEventListener('click', hideSuccessModal);
  }

  console.log('✅ Страница оформления готова к работе');
});