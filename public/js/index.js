// js/index.js

// --- 1.5 GLOBAL THEME CHECK (Runs for everyone instantly) ---
(function () {
    const savedTheme = localStorage.getItem('martcart-theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
})();

// 2. Auth State Watcher
if (typeof firebase !== 'undefined') firebase.auth().onAuthStateChanged(function (user) {
    const statusDiv = document.getElementById('user-status');
    const heroTitle = document.getElementById('hero-title');

    if (user) {
        // --- HYBRID CLOUD CART SYNC ---
        const db = firebase.firestore();
        db.collection('users').doc(user.uid).get().then(doc => {
            if (doc.exists) {
                const cloudCart = doc.data().cart || [];
                let localCart = JSON.parse(localStorage.getItem('martcart-cart')) || [];
                
                // If they logged in with an empty cart, graciously restore their saved items
                if (localCart.length === 0 && cloudCart.length > 0) {
                    localStorage.setItem('martcart-cart', JSON.stringify(cloudCart));
                    if (typeof updateCartCount === 'function') updateCartCount();
                    if (typeof renderCart === 'function') renderCart();
                } 
                // If they added items as a Guest, aggressively push them to their cloud account
                else if (localCart.length > 0) {
                    db.collection('users').doc(user.uid).update({ cart: localCart });
                }
            }
        });

        const userName = user.displayName || "User";
        if (heroTitle) {
            heroTitle.innerHTML = `Hi ${userName},<br>Step Into <span class="highlight">Luxury.</span>`;
        }
        if (statusDiv) {
            statusDiv.innerHTML = `
                <a href="settings.html" class="nav-settings-link">Settings</a>
                <button onclick="logoutUser()" class="nav-logout-link">Logout</button>
            `;
        }
    } else {
        if (heroTitle) {
            heroTitle.innerHTML = `Step Into<br><span class="highlight">Luxury.</span>`;
        }
        if (statusDiv) {
            statusDiv.innerHTML = `<a href="login.html" class="nav-login-btn">Login</a>`;
        }
    }
});

// 3. Navigation Functions (Globally accessible)
function logoutUser() {
    const auth = firebase.auth();
    const confirmLogout = confirm("Are you sure you want to log out of MartCart?");
    if (confirmLogout) {
        auth.signOut().then(function () {
            document.body.classList.remove('dark-theme');
            localStorage.removeItem('martcart-theme');
            
            // CRITICAL FIX: Aggressively annihilate the old user's Cart from the physical machine!!
            localStorage.removeItem('martcart-cart'); 
            
            alert("Logged out successfully!");
            window.location.href = "index.html";
        }).catch(function (error) {
            alert("Error logging out: " + error.message);
        });
    }
}

function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}

function startSearch() {
    const searchBar = document.getElementById('search-input');
    if (!searchBar) return;
    const userTyped = searchBar.value.toLowerCase().trim();
    if (userTyped === "") return;
    window.location.href = "shop.html?search=" + userTyped;
}

// 4. Trending Now Drawer Logic
function toggleDrawer(shoeId, isOpen) {
    const drawer = document.getElementById('drawer-' + shoeId);
    if (drawer) {
        if (isOpen) {
            drawer.classList.add('active');
        } else {
            drawer.classList.remove('active');
        }
    }
}

function quickSelectSize(shoeId, size) {
    if (typeof addToCart === "function") {
        addToCart(shoeId, size);
    }
    toggleDrawer(shoeId, false);
}

function renderTrendingRandom() {
    const trendingGrid = document.querySelector('.featured-products .product-grid');
    if (!trendingGrid || typeof sneakers === 'undefined') return;

    const shuffled = [...sneakers];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    const topFour = shuffled.slice(0, 4);
    trendingGrid.innerHTML = "";

    topFour.forEach(function (shoe) {
        trendingGrid.innerHTML += `
            <div class="product-card">
                <a href="product.html?id=${shoe.id}" class="product-link">
                    <div class="product-image-container">
                        <img src="${shoe.mainImage}" alt="${shoe.name}" class="product-image">
                        <div class="size-drawer" id="drawer-${shoe.id}">
                            <p class="drawer-title">Choose Size</p>
                            <div class="drawer-sizes">
                                <button onclick="quickSelectSize('${shoe.id}', '37')">37</button>
                                <button onclick="quickSelectSize('${shoe.id}', '38')">38</button>
                                <button onclick="quickSelectSize('${shoe.id}', '39')">39</button>
                                <button onclick="quickSelectSize('${shoe.id}', '40')">40</button>
                                <button onclick="quickSelectSize('${shoe.id}', '41')">41</button>
                                <button onclick="quickSelectSize('${shoe.id}', '42')">42</button>
                                <button onclick="quickSelectSize('${shoe.id}', '43')">43</button>
                                <button onclick="quickSelectSize('${shoe.id}', '44')">44</button>
                                <button onclick="quickSelectSize('${shoe.id}', '45')">45</button>
                            </div>
                            <button class="close-drawer" onclick="toggleDrawer('${shoe.id}', false)">Cancel</button>
                        </div>
                    </div>
                </a>
                <button class="quick-add-btn" onclick="toggleDrawer('${shoe.id}', true)">Quick Add +</button>
                <div class="product-info">
                    <p class="product-brand">${shoe.brand}</p>
                    <h3 class="product-name">${shoe.name}</h3>
                    <p class="product-price">₦${shoe.price.toLocaleString()}</p>
                </div>
            </div>
        `;
    });
}

// 5. NEWSLETTER LOGIC (Simple & Straightforward)
const newsletterForm = document.getElementById('newsletterForm');
const newsletterStatus = document.getElementById('newsletterStatus');

if (newsletterForm) {
    newsletterForm.onsubmit = function (event) {
        // Stop the page from refreshing when we click subscribe
        event.preventDefault();

        const emailField = document.getElementById('newsletterEmail');
        const emailValue = emailField.value.trim();
        const db = firebase.firestore();

        // Show a "Processing" message
        newsletterStatus.innerHTML = "Joining the club...";
        newsletterStatus.style.color = "var(--accent-gold)";

        try {
            const db = firebase.firestore();

            // Save the email to your Firestore "newsletter" collection
            db.collection('newsletter').add({
                email: emailValue,
                subscribedAt: firebase.firestore.FieldValue.serverTimestamp()
            }).then(function () {
                // Success! Tell the user with an alert and refresh
                alert("Success! You've joined the MartCart club. Your 10% discount is on the way!");
                window.location.href = "index.html";
            }).catch(function (error) {
                // If Firebase rejects it (Permissions, offline, etc.)
                console.error("Newsletter Error:", error);
                newsletterStatus.innerHTML = "Error: " + error.message;
                newsletterStatus.style.color = "#e74c3c";
            });
        } catch (err) {
            // If the code itself crashes
            console.error("Crash Error:", err);
            newsletterStatus.innerHTML = "Crash: Check if Firestore is enabled in Console.";
            newsletterStatus.style.color = "#e74c3c";
        }
    };
}

// 6. SCROLL REVEAL (Premium Smoothness)
function initScrollReveal() {
    // This looks for items with the "reveal" class as you scroll
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('active'); // Lights up the CSS animation
            }
        });
    }, { threshold: 0.1 }); // Triggers when 10% of the section is visible

    document.querySelectorAll('.reveal').forEach(function (el) {
        observer.observe(el);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderTrendingRandom();

    // =========================================
    // HERO CAROUSEL LOGIC
    // =========================================
    const heroImgElement = document.getElementById('hero-img');
    if (heroImgElement) {
        const heroImages = [
            "heroimage2.png.jpeg",
            "heroimage3.png.jpeg",
            "heroimage6.png.jpeg",
            "heroimage8.png.jpeg"
        ];

        let heroCurrentIndex = 0;
        heroImgElement.style.transition = 'opacity 0.6s ease-in-out';

        setInterval(() => {
            // Fade out
            heroImgElement.style.opacity = '0';

            // Swap src after fade out completes (600ms match)
            setTimeout(() => {
                heroCurrentIndex = (heroCurrentIndex + 1) % heroImages.length;
                heroImgElement.src = heroImages[heroCurrentIndex];

                // Fade back in
                heroImgElement.style.opacity = '1';
            }, 600);

        }, 4000); // 4 seconds per image
    }
    initScrollReveal(); // Launch the reveal logic

    const searchButton = document.getElementById('search-btn');
    const searchBar = document.getElementById('search-input');
    if (searchButton) searchButton.onclick = startSearch;
    if (searchBar) {
        searchBar.onkeypress = function (event) {
            if (event.key === "Enter") startSearch();
        };
    }
});

// =========================================
// GLOBAL UI HELPERS
// =========================================
function togglePasswordVisibility(inputId, iconElement) {
    const input = document.getElementById(inputId);
    if (!input) return;

    if (input.type === "password") {
        input.type = "text";
        iconElement.classList.add("visible");
    } else {
        input.type = "password";
        iconElement.classList.remove("visible");
    }
}