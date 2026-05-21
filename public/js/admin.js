// js/admin.js

// 2. Tab Switching Logic
function showTab(e, tabName) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.admin-tab');
    tabs.forEach(t => t.style.display = 'none');

    // Remove active class from links
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(l => l.classList.remove('active'));

    // Show selected tab
    document.getElementById(tabName + '-tab').style.display = 'block';
    
    // Set active link
    if (e && e.currentTarget) {
        e.currentTarget.classList.add('active');
    }

    // Auto-close hamburger menu on mobile
    const navLinks = document.getElementById('navLinks');
    if (navLinks && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        const hamburger = document.querySelector('.hamburger');
        if (hamburger) hamburger.classList.remove('active');
    }
}

// 3. Load All Orders (From EVERYONE)
function loadAllOrders() {
    const db = firebase.firestore();
    const orderList = document.getElementById('admin-orders-list');
    let totalRevenue = 0;
    let activeCount = 0;

    // We look at the "orders" collection
    db.collection('orders').orderBy('timestamp', 'desc').get().then((snapshot) => {
        orderList.innerHTML = "";
        
        if (snapshot.empty) {
            orderList.innerHTML = "<tr><td colspan='6' style='text-align:center;'>No orders found.</td></tr>";
            return;
        }

        snapshot.forEach((doc) => {
            const order = doc.data();
            const orderId = doc.id; // Firebase ID

            // Update Stats
            totalRevenue += order.total;
            if (order.status === 'Processing') activeCount++;

            // Create Table Row
            const row = `
                <tr>
                    <td data-label="Order ID"><strong>${order.orderId}</strong></td>
                    <td data-label="Customer">${order.customerEmail}</td>
                    <td data-label="Date">${order.date}</td>
                    <td data-label="Total">₦${order.total.toLocaleString()}</td>
                    <td data-label="Status"><span class="status-badge status-${order.status.toLowerCase()}">${order.status}</span></td>
                    <td data-label="Action">
                        <select class="status-dropdown" onchange="updateOrderStatus('${orderId}', this.value)">
                            <option value="Processing" ${order.status === 'Processing' ? 'selected' : ''}>Processing</option>
                            <option value="Shipped" ${order.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
                            <option value="Delivered" ${order.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                        </select>
                    </td>
                </tr>
            `;
            orderList.innerHTML += row;
        });

        // Update Stat Cards
        document.getElementById('stat-total-sales').innerText = "₦" + totalRevenue.toLocaleString();
        document.getElementById('stat-active-orders').innerText = activeCount;
    });
}

// 4. Update Order Status (Dropdown Trigger)
function updateOrderStatus(docId, newStatus) {
    const db = firebase.firestore();

    db.collection('orders').doc(docId).update({
        status: newStatus
    }).then(() => {
        loadAllOrders(); // Refresh table dynamically (badges run immediately)
    }).catch(err => {
        alert("Failed to update status: " + err.message);
        loadAllOrders(); // Revert visual to cloud state
    });
}

// 5. Inventory Uploader Logic (Local Heavy Compression)
const uploadForm = document.getElementById('upload-form');
if (uploadForm) {

    // Safely compresses image entirely in the browser (No API Keys, No Storage Buckets needed!)
    // Generates a tiny ~15KB string that safely sneaks right under the Firestore 1MB limit.
    async function getHighlyCompressedBase64(file) {
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = (e) => {
                const img = new Image();
                img.src = e.target.result;
                img.onload = () => {
                    const canvas = document.createElement("canvas");
                    const MAX_WIDTH = 350; // Heavily scaled for safety and speed
                    const scaleSize = MAX_WIDTH / img.width;
                    canvas.width = MAX_WIDTH;
                    canvas.height = img.height * scaleSize;

                    const ctx = canvas.getContext("2d");
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                    
                    // Aggressive compression (40% JPEG quality) to guarantee safety
                    resolve(canvas.toDataURL("image/jpeg", 0.4)); 
                };
            };
        });
    }

    uploadForm.onsubmit = async function (e) {
        e.preventDefault();

        const db = firebase.firestore();
        const uploadBtn = document.getElementById('upload-btn');
        uploadBtn.innerText = "COMPRESSING & SAVING IN-BROWSER...";
        uploadBtn.disabled = true;

        // Pick files from HTML inputs
        const files = [
            document.getElementById('p-file-1').files[0],
            document.getElementById('p-file-2').files[0],
            document.getElementById('p-file-3').files[0],
            document.getElementById('p-file-4').files[0]
        ].filter(f => f);

        try {
            // Broadcast 4 simultaneous compressions locally!
            const uploadPromises = files.map(file => getHighlyCompressedBase64(file));
            const imageUrls = await Promise.all(uploadPromises);

            const productName = document.getElementById('p-name').value;
            const safeId = productName.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now();

            const newProduct = {
                id: safeId,
                name: productName,
                brand: document.getElementById('p-brand').value,
                category: document.getElementById('p-category').value,
                price: parseInt(document.getElementById('p-price').value),
                mainImage: imageUrls[0], 
                images: imageUrls,       
                description: document.getElementById('p-desc').value,
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            };

            // Inject the lightweight JSON object directly into Firestore 
            await db.collection('products').add(newProduct);
            
            alert("SNEAKER UPLOADED SUCCESSFULLY! 👟✨");
            uploadBtn.innerText = "UPLOAD TO SHOP";
            uploadBtn.disabled = false;
            uploadForm.reset(); 
            loadNewProducts();

        } catch (error) {
            console.error("Upload Error:", error);
            alert("UPLOAD FAILED: " + error.message);
            uploadBtn.innerText = "UPLOAD TO SHOP"; 
            uploadBtn.disabled = false;
        }
    };
}

// 6. View Uploaded Products
function loadNewProducts() {
    const db = firebase.firestore();
    const newList = document.getElementById('new-products-list');

    db.collection('products').orderBy('createdAt', 'desc').get().then((snapshot) => {
        newList.innerHTML = "";
        snapshot.forEach((doc) => {
            const p = doc.data();
            const docId = doc.id;

            newList.innerHTML += `
                <div class="mini-card" style="display:flex; justify-content:space-between; gap:10px; margin-bottom:15px; align-items:center; background:#f9f9f9; padding:15px; border-radius:15px;">
                    <div style="display:flex; gap:15px; align-items:center;">
                        <img src="${p.mainImage}" width="60" height="60" style="object-fit:cover; border-radius:8px;">
                        <div>
                            <p style="font-weight:700; font-size:0.9rem; margin:0;">${p.name}</p>
                            <p style="font-size:0.8rem; color:var(--text-muted); margin:0;">₦${p.price.toLocaleString()} • <span style="text-transform: capitalize;">${p.category || 'No Category'}</span></p>
                        </div>
                    </div>
                    <button id="del-btn-${docId}" onclick="deleteProduct('${docId}')" style="background:#ff4d4d; color:white; border:none; padding:8px 12px; border-radius:8px; cursor:pointer; font-size:0.75rem; font-weight:700; transition: all 0.3s ease;">Delete</button>
                </div>
            `;
        });
    });
}

// --- DELETE PRODUCT FUNCTION ---
function deleteProduct(docId) {
    if (confirm("Are you sure you want to remove this sneaker from your shop forever?")) {
        const btn = document.getElementById(`del-btn-${docId}`);
        const oldText = btn.innerText;
        btn.innerText = "Deleting...";
        btn.disabled = true;
        btn.style.opacity = "0.6";

        // Artificial 3-Second Loading Delay
        setTimeout(() => {
            const db = firebase.firestore();
            db.collection('products').doc(docId).delete().then(() => {
                loadNewProducts(); // Refresh list automatically!
            }).catch(error => {
                alert("Failed to delete: " + error.message);
                btn.innerText = oldText;
                btn.disabled = false;
                btn.style.opacity = "1";
            });
        }, 3000);
    }
}

// 7. Newsletter Subscribers
function loadSubscribers() {
    const db = firebase.firestore();
    const subList = document.getElementById('subscribers-list');

    db.collection('newsletter').orderBy('subscribedAt', 'desc').get().then((snapshot) => {
        subList.innerHTML = "";
        document.getElementById('stat-subscribers').innerText = snapshot.size;

        snapshot.forEach((doc) => {
            const data = doc.data();
            const date = data.subscribedAt ? data.subscribedAt.toDate().toLocaleDateString() : "---";
            subList.innerHTML += `
                <div class="sub-item">
                    <span class="sub-email">${data.email}</span>
                    <span class="sub-date">Joined: ${date}</span>
                </div>
            `;
        });
    });
}

// 9. MOBILE MENU TOGGLE
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    if (navLinks) {
        navLinks.style.display = (navLinks.style.display === "flex") ? "none" : "flex";
    }
}

// 8. OWNER-ONLY SECURITY CHECK
firebase.auth().onAuthStateChanged(function (user) {
    // --- DARK MODE CHECK ---
    const savedTheme = localStorage.getItem('martcart-theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }

    if (!user) {
        alert("Please login with your Admin account to continue.");
        window.location.href = "login.html";
        return;
    }

    firebase.firestore().collection('admins').doc(user.uid).get()
        .then(function (doc) {
            if (doc.exists) {
                loadAllOrders();
                loadNewProducts();
                loadSubscribers();
            } else {
                alert("Access Denied: You are not an authorized administrator.");
                window.location.href = "index.html";
            }
        })
        .catch(function (err) {
            console.error("Admin verification failed:", err);
            alert("Could not verify admin access. Please try again.");
            window.location.href = "index.html";
        });
});

function logoutAdmin() {
    firebase.auth().signOut().then(() => {
        window.location.href = "index.html";
    });
}

// --- SEARCH ORDERS FUNCTION ---
function filterOrders() {
    const query = document.getElementById('admin-order-search').value.toLowerCase();
    const rows = document.querySelectorAll('#admin-orders-list tr');

    rows.forEach(function (row) {
        const text = row.innerText.toLowerCase();
        if (text.includes(query)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}
