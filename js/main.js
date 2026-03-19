// Массив товаров
const products = [
    { id: 1, name: "Футболка Oversize", brand: "Nike", price: 3499, image: "images/nike-tshirt.jpg", category: "футболки" },
    { id: 2, name: "Худи с принтом", brand: "Adidas", price: 5499, image: "images/adidas-hoodie.jpg", category: "худи" },
    { id: 3, name: "Джинсы прямые", brand: "Levi's", price: 6999, image: "images/levis-jeans.jpg", category: "джинсы" },
    { id: 4, name: "Кроссовки 574", brand: "New Balance", price: 8999, image: "images/nb-sneakers.jpg", category: "обувь" }
];

// Корзина
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Сохранение
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Обновление счетчика
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

// Добавление в корзину
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);
    
    if (cartItem) cartItem.quantity += 1;
    else cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 });
    
    saveCart();
    alert('Товар добавлен в корзину!');
}

// Удаление из корзины
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    displayCart();
}

// Изменение количества
function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) { removeFromCart(productId); return; }
    const item = cart.find(item => item.id === productId);
    if (item) { item.quantity = newQuantity; saveCart(); displayCart(); }
}

// Оформление заказа
function checkout() {
    alert('Спасибо за заказ! Менеджер свяжется с вами.');
    cart = []; saveCart(); displayCart();
}

// Отображение товаров на главной
function displayFeaturedProducts() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    grid.innerHTML = products.map(p => `
        <div class="product-card">
            <img src="${p.image}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${p.name}</h3>
                <p class="product-brand">${p.brand}</p>
                <p class="product-price">${p.price} ₽</p>
                <button class="add-to-cart" onclick="addToCart(${p.id})">В корзину</button>
            </div>
        </div>
    `).join('');
}

// Отображение каталога
function displayCatalog() {
    const grid = document.getElementById('catalog-grid');
    if (!grid) return;
    let filtered = [...products];
    
    const brand = document.getElementById('brand-filter')?.value;
    const category = document.getElementById('category-filter')?.value;
    const sort = document.getElementById('sort-filter')?.value;
    
    if (brand) filtered = filtered.filter(p => p.brand === brand);
    if (category) filtered = filtered.filter(p => p.category === category);
    if (sort === 'price-asc') filtered.sort((a,b) => a.price - b.price);
    if (sort === 'price-desc') filtered.sort((a,b) => b.price - a.price);
    
    if (filtered.length === 0) { grid.innerHTML = '<p style="text-align: center;">Нет товаров</p>'; return; }
    
    grid.innerHTML = filtered.map(p => `
        <div class="product-card">
            <img src="${p.image}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${p.name}</h3>
                <p class="product-brand">${p.brand}</p>
                <p class="product-price">${p.price} ₽</p>
                <button class="add-to-cart" onclick="addToCart(${p.id})">В корзину</button>
            </div>
        </div>
    `).join('');
}

// Отображение корзины
function displayCart() {
    const container = document.getElementById('cart-container');
    if (!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = '<div class="empty-cart"><h2>Корзина пуста</h2><a href="catalog.html" class="btn btn--primary">В каталог</a></div>';
        return;
    }
    
    let total = 0;
    container.innerHTML = `
        <div class="cart__items">
            ${cart.map(item => {
                total += item.price * item.quantity;
                return `
                    <div class="cart__item">
                        <img src="${item.image}" class="cart__item-image">
                        <div class="cart__item-title">${item.name}</div>
                        <div class="cart__item-price">${item.price} ₽</div>
                        <div class="cart__item-quantity">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity-1})">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity+1})">+</button>
                        </div>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">✕</button>
                    </div>
                `;
            }).join('')}
        </div>
        <div class="cart__total">
            <h3>Итого: <span class="total-price">${total} ₽</span></h3>
            <button class="checkout-btn" onclick="checkout()">Оформить заказ</button>
        </div>
    `;
}

// Обработчики фильтров
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    displayFeaturedProducts();
    displayCatalog();
    displayCart();
    
    document.getElementById('brand-filter')?.addEventListener('change', displayCatalog);
    document.getElementById('category-filter')?.addEventListener('change', displayCatalog);
    document.getElementById('sort-filter')?.addEventListener('change', displayCatalog);
});