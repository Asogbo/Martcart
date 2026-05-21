// js/checkout.js

// 2. Load Cart Data
let checkoutCart = JSON.parse(localStorage.getItem('martcart-cart')) || [];
let finalTotalKobo = 0;

// 3. Auth Management
firebase.auth().onAuthStateChanged(function (user) {
    if (!user) {
        alert("Please login to proceed with checkout.");
        window.location.href = "login.html";
        return;
    }

    // Auto-fill form if data exists
    if (user.displayName) {
        const names = user.displayName.split(" ");
        const fName = document.getElementById('ship-firstname');
        const lName = document.getElementById('ship-lastname');
        if (fName && names[0]) fName.value = names[0];
        if (lName && names[1]) lName.value = names[1];
    }
});

// 4. Summarize Order
function renderSummary() {
    const list = document.getElementById('checkout-items-list');
    const subTotalElem = document.getElementById('subtotal-val');
    const totalElem = document.getElementById('total-val');

    if (!list) return;

    if (checkoutCart.length === 0) {
        alert("Your cart is empty. Taking you back to shop...");
        window.location.href = "shop.html";
        return;
    }

    let subTotal = 0;
    list.innerHTML = "";

    checkoutCart.forEach(function (item) {
        subTotal += (item.price * item.quantity);
        list.innerHTML += `
            <div class="mini-item">
                <img src="${item.image}" alt="${item.name}" class="mini-img">
                <div class="mini-info">
                    <h4>${item.name}</h4>
                    <p>Size: ${item.size} • Qty: ${item.quantity}</p>
                    <p>₦${(item.price * item.quantity).toLocaleString()}</p>
                </div>
            </div>
        `;
    });

    const shipping = 0; // Free Shipping
    const total = subTotal + shipping;
    finalTotalKobo = Math.round(total * 100);

    if (subTotalElem) subTotalElem.innerText = "₦" + subTotal.toLocaleString();
    if (totalElem) totalElem.innerText = "₦" + total.toLocaleString();

    const shipElem = document.getElementById('shipping-val');
    if (shipElem) shipElem.innerText = "Free";
}

// 5. Navigation Steps
function goToStep(num) {
    // Progress Indicators
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.checkout-step-content').forEach(c => c.classList.remove('active'));

    const stepEl = document.getElementById('step-' + num);
    const indEl = document.getElementById('stepIndicator-' + num);

    if (stepEl) stepEl.classList.add('active');
    if (indEl) indEl.classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Attach Form Logic
const shipForm = document.getElementById('shipping-form');
if (shipForm) {
    shipForm.onsubmit = function (e) {
        e.preventDefault();
        const address = document.getElementById('ship-address').value;
        const city = document.getElementById('ship-city').value;
        const display = document.getElementById('review-address-display');
        if (display) display.innerHTML = address + ", " + city;
        goToStep(2);
    };
}

// 6. PAYMENT HANDLER
function startPayment() {
    const btn = document.getElementById('place-order-btn');
    const user = firebase.auth().currentUser;

    if (!user) {
        alert("Session expired. Please login again.");
        window.location.href = "login.html";
        return;
    }

    if (finalTotalKobo <= 0) {
        alert("Invalid order amount. Please check your cart.");
        if (btn) {
            btn.innerText = "Place Order";
            btn.disabled = false;
        }
        return;
    }

    // Check if Paystack library is loaded
    if (typeof PaystackPop === 'undefined') {
        alert("Payment system is still loading. Please wait 2 seconds and try again.");
        if (btn) {
            btn.innerText = "Place Order";
            btn.disabled = false;
        }
        return;
    }

    try {
        const handler = PaystackPop.setup({
            key: 'pk_test_65dd3dbe89b0c2920a34ce4084faefc9b7df6654',
            email: user.email,
            amount: finalTotalKobo,
            currency: "NGN",
            callback: function (response) {
                // Payment Finished! Save to database
                finalizingOrder(checkoutCart, (finalTotalKobo / 100));
            },
            onClose: function () {
                alert("Payment window closed.");
                if (btn) {
                    btn.innerText = "Place Order";
                    btn.disabled = false;
                }
            }
        });
        handler.openIframe();
    } catch (error) {
        console.error("Paystack Startup Error:", error);
        alert("Could not start payment. Error: " + error.message);
        if (btn) {
            btn.innerText = "Place Order";
            btn.disabled = false;
        }
    }
}

// 7. FINALIZING ORDER (Save to Firebase & Redirect)
function finalizingOrder(items, total) {
    const orderId = "MC-" + Math.floor(1000 + Math.random() * 9000);
    const dateStr = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    const user = firebase.auth().currentUser;

    const orderObj = {
        orderId: orderId,
        date: dateStr,
        items: items,
        total: total,
        status: "Processing",
        customerEmail: user ? user.email : "Guest",
        userId: user ? user.uid : "None",
        // CRITICAL MISSING FIELD: This is exactly what the Admin and Profile pages sort by!
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    };

    // Save to Firestore
    const db = firebase.firestore();
    db.collection('orders').doc(orderId).set(orderObj)
        .then(function () {
            // Success! Clear cart locally AND in the cloud so they don't accidentally buy it twice!
            localStorage.removeItem('martcart-cart');
            if (user) db.collection('users').doc(user.uid).update({ cart: [] }).catch(e => console.log('silent sync fail'));
            window.location.href = "order-success.html";
        })
        .catch(function (err) {
            console.error("Firebase Order Save Error:", err);
            // Even if database fails, we clear local cart so they don't buy twice
            localStorage.removeItem('martcart-cart');
            if (user) db.collection('users').doc(user.uid).update({ cart: [] }).catch(e => console.log('silent sync fail'));
            window.location.href = "order-success.html";
        });
}

// 8. Launch logic
const shippingForm = document.getElementById('shipping-form');
if (shippingForm) {
    shippingForm.addEventListener('submit', function (e) {
        e.preventDefault(); // Stop the form from causing a page reload

        const btn = document.getElementById('place-order-btn');
        if (btn) {
            btn.innerText = "INITIALIZING PAYMENT...";
            btn.disabled = true;
        }

        // Start payment ONLY after all required fields are validated
        setTimeout(startPayment, 500);
    });
}

document.addEventListener('DOMContentLoaded', renderSummary);
