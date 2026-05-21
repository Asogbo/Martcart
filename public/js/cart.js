// js/cart.js

// =========================================
// CART LOGIC
// =========================================

function addToCart(shoeId, selectedSize = null, shouldRedirect = false, shoeObject = null) {
    let cart = JSON.parse(localStorage.getItem('martcart-cart')) || [];
    let shoeToAdd = shoeObject;

    // If no object passed, search in local data.js
    if (!shoeToAdd && typeof sneakers !== 'undefined') {
        shoeToAdd = sneakers.find(s => s.id === shoeId);
    }

    // Also check cloud/database shoes if we are on the shop page (which defines databaseShoes)
    if (!shoeToAdd && typeof databaseShoes !== 'undefined') {
        shoeToAdd = databaseShoes.find(s => s.id === shoeId);
    }

    if (!shoeToAdd) {
        console.error("MARTCART: Could not find shoe to add to cart.");
        return;
    }

    let existingItem = cart.find(item => item.id === shoeId && item.size === selectedSize);

    if (existingItem) {
        if (existingItem.quantity < 10) {
            existingItem.quantity += 1;
            if (!shouldRedirect) alert("✅ " + shoeToAdd.name + " (Size " + selectedSize + ") quantity increased!");
        } else {
            alert("Limit of 10 reached for this size.");
            return;
        }
    } else {
        const newItem = {
            id: shoeToAdd.id,
            name: shoeToAdd.name,
            price: shoeToAdd.price,
            image: shoeToAdd.mainImage,
            brand: shoeToAdd.brand,
            size: selectedSize,
            quantity: 1
        };
        cart.push(newItem);
        if (!shouldRedirect) alert("✅ " + shoeToAdd.name + " (Size " + selectedSize + ") added to cart!");
    }

    localStorage.setItem('martcart-cart', JSON.stringify(cart));
    syncCartToCloud(cart);
    updateCartCount();

    if (shouldRedirect) {
        window.location.href = "cart.html";
    }
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('martcart-cart')) || [];
    let total = 0;
    cart.forEach(item => {
        total += item.quantity;
    });

    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        cartIcon.innerHTML = "Cart (" + total + ")";
    }
}

// Quietly push updates to cloud without interrupting the user UX
function syncCartToCloud(cartArray) {
    if (typeof firebase !== 'undefined' && firebase.auth().currentUser) {
        const uid = firebase.auth().currentUser.uid;
        firebase.firestore().collection('users').doc(uid).update({
            cart: cartArray
        }).catch(err => {
            console.warn("Could not sync cart to cloud:", err);
        });
    }
}

function renderCart() {
    const cartList = document.getElementById('cartItemsList');
    if (!cartList) return;

    const cart = JSON.parse(localStorage.getItem('martcart-cart')) || [];

    if (cart.length === 0) {
        cartList.innerHTML = `
            <div class="cart-empty-message">
                <p>Your cart is empty.</p>
                <a href="shop.html" class="btn-primary">Go Shopping</a>
            </div>
        `;
        const subtotalEl = document.getElementById('subtotal-price');
        const totalEl = document.getElementById('total-price');
        if (subtotalEl) subtotalEl.innerHTML = "₦0";
        if (totalEl) totalEl.innerHTML = "₦0";
        return;
    }

    cartList.innerHTML = "";
    let subtotal = 0;

    cart.forEach(item => {
        subtotal += (item.price * item.quantity);
        cartList.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" class="cart-item-img">
                <div class="cart-item-info">
                    <p class="item-brand">${item.brand}</p>
                    <h3 class="item-name">${item.name}</h3>
                    <p class="item-size">Size: ${item.size || 'N/A'}</p>
                    <p class="item-price">₦${item.price.toLocaleString()}</p>
                </div>
                <div class="item-controls">
                    <div class="quantity-picker">
                        <button class="qty-btn" onclick="updateQty('${item.id}', '${item.size}', -1)">-</button>
                        <span class="qty-number">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQty('${item.id}', '${item.size}', 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeItem('${item.id}', '${item.size}')">Remove</button>
                </div>
            </div>
        `;
    });

    const subtotalEl = document.getElementById('subtotal-price');
    const totalEl = document.getElementById('total-price');
    if (subtotalEl) subtotalEl.innerHTML = "₦" + subtotal.toLocaleString();
    if (totalEl) totalEl.innerHTML = "₦" + subtotal.toLocaleString();
}

function updateQty(shoeId, shoeSize, change) {
    let cart = JSON.parse(localStorage.getItem('martcart-cart')) || [];
    const item = cart.find(i => i.id === shoeId && i.size === shoeSize);
    if (item) {
        let newQty = item.quantity + change;
        if (newQty >= 1 && newQty <= 10) {
            item.quantity = newQty;
            localStorage.setItem('martcart-cart', JSON.stringify(cart));
            syncCartToCloud(cart);
            renderCart();
            updateCartCount();
        }
    }
}

function removeItem(shoeId, shoeSize) {
    let cart = JSON.parse(localStorage.getItem('martcart-cart')) || [];
    const newCart = cart.filter(i => !(i.id === shoeId && i.size === shoeSize));
    localStorage.setItem('martcart-cart', JSON.stringify(newCart));
    syncCartToCloud(newCart);
    renderCart();
    updateCartCount();
}

document.addEventListener('DOMContentLoaded', function () {
    updateCartCount();
    renderCart();

    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.onclick = function () {
            window.location.href = "checkout.html";
        };
    }
});
