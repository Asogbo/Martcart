// js/settings.js

// --- 1.5 GLOBAL THEME CHECK ---
(function() {
    const savedTheme = localStorage.getItem('martcart-theme');
    if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark-theme');
    }
})();

// 2. Auth Watcher (Main Pilot Logic)
firebase.auth().onAuthStateChanged(function (user) {
    if (user) {
        // Pre-fill profile fields
        const nameField = document.getElementById('updateName');
        const emailField = document.getElementById('displayEmail');
        if (nameField) nameField.value = user.displayName || "";
        if (emailField) emailField.value = user.email;

        // Apply theme visual state (buttons)
        const savedTheme = localStorage.getItem('martcart-theme');
        if (savedTheme === 'dark' && typeof setTheme === 'function') setTheme('dark');

        // 🔥 CRITICAL: Fetch ACTUAL orders from your database!
        renderFirebaseOrders(user.uid);
    } else {
        window.location.href = "login.html";
    }
});

// 3. FETCH ORDERS FROM FIREBASE (Professional Method)
function renderFirebaseOrders(userId) {
    const list = document.getElementById('orders-list');
    if (!list) return;

    const db = firebase.firestore();

    // Look for all orders belonging to this user
    db.collection('orders').where('userId', '==', userId).get()
        .then(function (snapshot) {
            if (snapshot.empty) {
                list.innerHTML = `<div class="empty-orders"><p>You haven't placed any orders yet.</p></div>`;
                return;
            }

            list.innerHTML = ""; // Clear the loading state
            snapshot.forEach(function (doc) {
                const order = doc.data();

                // Calculate display status
                let statusClass = "status-processing";
                const currentStatus = order.status.toLowerCase();
                if (currentStatus === "shipped" || currentStatus === "delivered") {
                    statusClass = "status-delivered";
                }

                // Create the HTML for items
                let itemsHtml = "";
                order.items.forEach(function (item) {
                    itemsHtml += `
                        <div class="order-item-row">
                            <img src="${item.image}" alt="${item.name}" class="order-item-img">
                            <div class="order-item-info">
                                <h4>${item.name}</h4>
                                <p>Size: ${item.size} • Qty: ${item.quantity}</p>
                            </div>
                        </div>
                    `;
                });

                // Add card to the list
                list.innerHTML += `
                    <div class="order-card">
                        <div class="order-header">
                            <span class="order-id">Order ID: ${order.orderId}</span>
                            <span class="order-status ${statusClass}">${order.status}</span>
                        </div>
                        <div class="order-items">${itemsHtml}</div>
                        <div class="order-footer">
                            <span class="order-date">${order.date}</span>
                            <div style="display: flex; gap: 15px; align-items:center;">
                                <a href="track-order.html?id=${order.orderId}" class="btn-save" style="padding: 10px 15px; font-size: 0.8rem; background: var(--accent-gold);">Track Status</a>
                                <span class="order-total">₦${order.total.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                `;
            });
        })
        .catch(function (error) {
            console.error("Error loading orders:", error);
            list.innerHTML = "<p>Error loading your orders. Please refresh.</p>";
        });
}

// 4. Update Profile Logic
const profForm = document.getElementById('profileForm');
if (profForm) {
    profForm.onsubmit = function (event) {
        event.preventDefault();
        const newName = document.getElementById('updateName').value;
        const user = firebase.auth().currentUser;
        
        const btn = profForm.querySelector('.btn-save');
        const oldText = btn.innerText;

        if (user) {
            btn.innerText = "SAVING PROFILE...";
            btn.disabled = true;
            
            setTimeout(() => {
                user.updateProfile({ displayName: newName }).then(function () {
                    alert("Name updated!");
                    location.reload();
                }).catch(() => {
                    btn.innerText = oldText;
                    btn.disabled = false;
                });
            }, 3000);
        }
    };
}

// 5. Update Password Logic
const passForm = document.getElementById('passwordForm');
if (passForm) {
    passForm.onsubmit = function (event) {
        event.preventDefault();
        const oldP = document.getElementById('currentPassword').value;
        const newP = document.getElementById('newPassword').value;
        const confP = document.getElementById('confirmPassword').value;

        if (newP !== confP) return alert("Passwords don't match!");

        const user = firebase.auth().currentUser;
        const cred = firebase.auth.EmailAuthProvider.credential(user.email, oldP);
        
        const btn = passForm.querySelector('.btn-save');
        const oldText = btn.innerText;
        btn.innerText = "SECURING PASSWORD...";
        btn.disabled = true;

        setTimeout(() => {
            user.reauthenticateWithCredential(cred).then(function () {
                user.updatePassword(newP).then(function () {
                    alert("Password changed successfully!");
                    btn.innerText = oldText;
                    btn.disabled = false;
                    passForm.reset();
                });
            }).catch(() => {
                alert("Current password incorrect.");
                btn.innerText = oldText;
                btn.disabled = false;
            });
        }, 3000);
    };
}

// 6. Theme Switching
function setTheme(mode) {
    const lBtn = document.getElementById('lightTheme');
    const dBtn = document.getElementById('darkTheme');
    if (mode === 'dark') {
        document.documentElement.classList.add('dark-theme');
        if (dBtn) dBtn.classList.add('active');
        if (lBtn) lBtn.classList.remove('active');
        localStorage.setItem('martcart-theme', 'dark');
    } else {
        document.documentElement.classList.remove('dark-theme');
        if (lBtn) lBtn.classList.add('active');
        if (dBtn) dBtn.classList.remove('active');
        localStorage.setItem('martcart-theme', 'light');
    }
}

// 7. Initialise Theme Selection (Wait for DOM)
document.addEventListener('DOMContentLoaded', function() {
    const lBtn = document.getElementById('lightTheme');
    const dBtn = document.getElementById('darkTheme');
    
    if (lBtn) lBtn.onclick = () => setTheme('light');
    if (dBtn) dBtn.onclick = () => setTheme('dark');
});

