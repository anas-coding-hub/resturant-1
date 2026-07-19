// Default Menu Items
let menuData = JSON.parse(localStorage.getItem('hamza_menu_db')) || [
    { id: 1, name: "ZINGER BURGER", price: 350, cat: "Fast Food" },
    { id: 2, name: "CLUB SANDWICH", price: 350, cat: "Fast Food" },
    { id: 3, name: "SHAWARMA", price: 150, cat: "Fast Food" },
    { id: 4, name: "CHEST BROAST", price: 420, cat: "Fast Food" },
    { id: 5, name: "LEG BROAST", price: 400, cat: "Fast Food" },
    { id: 6, name: "LACHHA PARATHA", price: 40, cat: "Paratha & Chai" },
    { id: 7, name: "ALOO PARATHA", price: 100, cat: "Paratha & Chai" },
    { id: 8, name: "CHICKEN CHEESE PARATHA", price: 350, cat: "Paratha & Chai" },
    { id: 9, name: "CHAI MALAI CHAY", price: 60, cat: "Paratha & Chai" }
];

let cart = [];
let isAdmin = false;
const PASS = "hamza786"; // Manager Password

// 1. Menu Dikhane ka Function
function renderMenu() {
    const ffContainer = document.getElementById('fast-food-container');
    const pcContainer = document.getElementById('paratha-container');
    
    ffContainer.innerHTML = '';
    pcContainer.innerHTML = '';

    menuData.forEach(item => {
        const cardHtml = `
            <div class="item-card">
                <h3>${item.name}</h3>
                <span class="price">Rs. ${item.price}</span>
                <button class="add-btn" onclick="addToCart(${item.id})">ADD +</button>
                ${isAdmin ? `<button class="delete-btn" onclick="deleteItem(${item.id})">Remove Item</button>` : ''}
            </div>
        `;

        if(item.cat === "Fast Food") ffContainer.innerHTML += cardHtml;
        else pcContainer.innerHTML += cardHtml;
    });
}

// 2. Add to Cart
function addToCart(id) {
    const item = menuData.find(i => i.id === id);
    cart.push(item);
    updateOrderBar();
}

function updateOrderBar() {
    const bar = document.getElementById('order-bar');
    if(cart.length > 0) {
        bar.classList.remove('hidden');
        document.getElementById('items-count').innerText = cart.length + " Items";
        let total = cart.reduce((sum, item) => sum + item.price, 0);
        document.getElementById('total-price').innerText = "Rs. " + total;
    }
}

// 3. Login Logic
function showLoginModal() {
    document.getElementById('login-modal').classList.remove('hidden');
}

function hideLoginModal() {
    document.getElementById('login-modal').classList.add('hidden');
    document.getElementById('admin-password').value = '';
}

function verifyPassword() {
    const p = document.getElementById('admin-password').value;
    if(p === PASS) {
        isAdmin = true;
        hideLoginModal();
        document.getElementById('admin-panel').classList.remove('hidden');
        document.getElementById('admin-login-btn').classList.add('hidden');
        document.getElementById('admin-logout-btn').classList.remove('hidden');
        renderMenu();
    } else {
        document.getElementById('login-error').classList.remove('hidden');
    }
}

function logout() {
    isAdmin = false;
    document.getElementById('admin-panel').classList.add('hidden');
    document.getElementById('admin-login-btn').classList.remove('hidden');
    document.getElementById('admin-logout-btn').classList.add('hidden');
    renderMenu();
}

// 4. Manager Actions
function addItem() {
    const n = document.getElementById('new-name').value;
    const p = document.getElementById('new-price').value;
    const c = document.getElementById('new-cat').value;

    if(n && p) {
        menuData.push({ id: Date.now(), name: n.toUpperCase(), price: parseInt(p), cat: c });
        saveData();
        document.getElementById('new-name').value = '';
        document.getElementById('new-price').value = '';
    }
}

function deleteItem(id) {
    menuData = menuData.filter(i => i.id !== id);
    saveData();
}

function saveData() {
    localStorage.setItem('hamza_menu_db', JSON.stringify(menuData));
    renderMenu();
}

// 5. WhatsApp Logic
function checkoutWhatsApp() {
    const phone = "923161011949";
    let bill = cart.reduce((s, i) => s + i.price, 0);
    let msg = "*HAMZA RESTAURANT ORDER*%0A%0A";
    cart.forEach((item, index) => {
        msg += `${index+1}. ${item.name} - Rs.${item.price}%0A`;
    });
    msg += `%0A*Total Bill: Rs. ${bill}*%0A%0AName: %0AAddress: `;
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank');
}

// Start on Load
renderMenu();
