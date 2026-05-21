// js/track-order.js

// 2. TRACKING LOGIC
function trackOrder() {
    const orderIdInput = document.getElementById('orderIdInput').value.trim();
    const errorMsg = document.getElementById('track-error-msg');
    const resultsArea = document.getElementById('trackResults');

    if (!orderIdInput) {
        alert("Please enter a valid Order ID.");
        return;
    }

    // Reset UI
    errorMsg.style.display = "none";
    resultsArea.style.display = "none";

    const db = firebase.firestore();

    // Search for the Order ID in Firestore
    db.collection('orders').doc(orderIdInput).get()
        .then(function (doc) {
            if (doc.exists) {
                // We found it!
                const order = doc.data();
                showOrderDetails(order);
            } else {
                // Not found
                errorMsg.innerHTML = "We couldn't find an order with that ID. Please check and try again.";
                errorMsg.style.display = "block";
            }
        })
        .catch(function (error) {
            console.error("Tracking Error:", error);
            errorMsg.innerHTML = "Error: " + error.message;
            errorMsg.style.display = "block";
        });
}

function showOrderDetails(order) {
    const resultsArea = document.getElementById('trackResults');

    // Fill basic info
    document.getElementById('res-id').innerText = order.orderId;
    document.getElementById('res-date').innerText = order.date;

    // Handle Timeline (Processing -> Authenticated -> Shipped)
    const steps = ['processing', 'authenticated', 'shipped'];
    const currentStatus = order.status.toLowerCase();

    // Reset status steps
    steps.forEach(function (step) {
        document.getElementById('step-' + step).classList.remove('completed');
    });

    // Mark completed steps up to the current one
    if (currentStatus === 'processing') {
        document.getElementById('step-processing').classList.add('completed');
    } else if (currentStatus === 'authenticated') {
        document.getElementById('step-processing').classList.add('completed');
        document.getElementById('step-authenticated').classList.add('completed');
    } else if (currentStatus === 'shipped') {
        document.getElementById('step-processing').classList.add('completed');
        document.getElementById('step-authenticated').classList.add('completed');
        document.getElementById('step-shipped').classList.add('completed');
    }

    // Show Items
    const itemsList = document.getElementById('res-items-list');
    itemsList.innerHTML = "";
    if (order.items) {
        order.items.forEach(function (item) {
            itemsList.innerHTML += `
                <div class="mini-item-card">
                    <img src="${item.image}" alt="${item.name}">
                    <div>
                        <p class="mini-item-name">${item.name}</p>
                        <p style="font-size: 0.7rem; color: #888;">Qty: ${item.quantity}</p>
                    </div>
                </div>
            `;
        });
    }

    // Reveal the results area with animation
    resultsArea.style.display = "block";
}

// 3. ATTACH EVENTS
document.addEventListener('DOMContentLoaded', function () {
    const trackBtn = document.getElementById('trackBtn');
    if (trackBtn) {
        trackBtn.onclick = trackOrder;
    }

    // --- AUTO-TRACK LOGIC ---
    // If someone visits "track-order.html?id=MC-1234", it will search automatically!
    const urlParams = new URLSearchParams(window.location.search);
    const idFromUrl = urlParams.get('id');
    if (idFromUrl) {
        document.getElementById('orderIdInput').value = idFromUrl;
        trackOrder(); // Search immediately!
    }

    // Allow pressing "Enter" to search
    const input = document.getElementById('orderIdInput');
    if (input) {
        input.onkeypress = function (e) {
            if (e.key === 'Enter') trackOrder();
        };
    }
});
