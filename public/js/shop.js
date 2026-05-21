// js/shop.js

// =========================================
// SHOP LOGIC
// =========================================

// --- DATABASE BRIDGE (Phase 1) ---
let databaseShoes = [];

function loadDatabaseShoes() {
    const db = firebase.firestore();
    const productGrid = document.getElementById('productGrid');
    
    // Inject visible skeleton text before network initiates!
    if (productGrid) {
        productGrid.innerHTML = "<div style='grid-column: 1 / -1; min-height: 200px; display: flex; justify-content: center; align-items: center; font-size: 1.2rem; font-weight: 600; color: var(--text-muted); padding: 50px;'>Loading Live Stock...</div>";
    }

    // Getting newest products first!
    db.collection('products').orderBy('createdAt', 'desc').get().then(function (snapshot) {
        databaseShoes = snapshot.docs.map(function (doc) { return doc.data(); });
        console.log("MARTCART LOG: Cloud sneakers loaded = " + databaseShoes.length);
        applyFilters(); 
    }).catch(function(err) {
        console.error("MARTCART ERR: Could not load cloud stock:", err);
        applyFilters(); // Still show local data.js shoes even if cloud fails!
    });
}

function toggleFilters() {
    const sidebar = document.getElementById('shopSidebar');
    if (sidebar) {
        sidebar.classList.toggle('active');
    }
}

function toggleDrawer(shoeId, isOpen) {
    // Prevent default a-tag behavior by capturing event in HTML, but here we just toggle
    const event = window.event;
    if (event && event.preventDefault) {
        event.preventDefault();
        event.stopPropagation();
    }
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
    const event = window.event;
    if (event && event.preventDefault) {
        event.preventDefault();
        event.stopPropagation();
    }
    if (typeof addToCart === "function") {
        addToCart(shoeId, size, false); // Add to cart without redirect
    } else {
        alert("Cart system is disconnected!");
    }
    toggleDrawer(shoeId, false);
}

function showShoes(listOfShoes) {
    const grid = document.getElementById('productGrid');
    const countEl = document.getElementById('count');
    if (countEl) countEl.innerText = listOfShoes.length;
    
    if (!grid) return;
    grid.innerHTML = "";

    if (listOfShoes.length === 0) {
        grid.innerHTML = "<div class='no-results' style='padding-top: 30px;'><h3 style='font-size: 1.3rem; font-weight: 500;'>No result found.</h3></div>";
        return;
    }

    listOfShoes.forEach(shoe => {
        grid.innerHTML += `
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
                            <!-- Added type=button to prevent form submission side-effects -->
                            <button type="button" class="close-drawer" onclick="event.preventDefault(); toggleDrawer('${shoe.id}', false)">Cancel</button>
                        </div>
                    </div>
                </a>
                <button type="button" class="quick-add-btn" onclick="toggleDrawer('${shoe.id}', true)">Quick Add +</button>
                <div class="product-info">
                    <p class="product-brand">${shoe.brand}</p>
                    <h3 class="product-name">${shoe.name}</h3>
                    <p class="product-price">₦${shoe.price.toLocaleString()}</p>
                </div>
            </div>
        `;
    });
}

function applyFilters() {
    // 0. MERGE LOCAL + CLOUD SHOES
    if (typeof sneakers === 'undefined') return;
    let filtered = [...sneakers, ...databaseShoes];

    // 1. SEARCH FILTER
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        const query = searchInput.value.toLowerCase().trim();
        if (query !== "") {
            filtered = filtered.filter(s =>
                s.name.toLowerCase().includes(query) ||
                s.brand.toLowerCase().includes(query)
            );
        }
    }

    // 2. BRAND CHECKBOXES
    const selectedBrands = [];
    const brandBoxes = document.querySelectorAll('.filter-group input[type="checkbox"]');
    brandBoxes.forEach(box => {
        // We look for boxes in the "Brand" section (nike, adidas, etc)
        const val = box.value.toLowerCase();
        if (box.checked && (val === 'nike' || val === 'adidas' || val === 'puma' || val === 'new balance')) {
            selectedBrands.push(val);
        }
    });

    if (selectedBrands.length > 0) {
        filtered = filtered.filter(s => selectedBrands.includes(s.brand.toLowerCase()));
    }

    // 3. CATEGORY CHECKBOXES
    const selectedCats = [];
    brandBoxes.forEach(box => {
        const val = box.value.toLowerCase();
        if (box.checked && (val === 'lifestyle' || val === 'classics' || val === 'sports' || val === 'running')) {
            selectedCats.push(val);
        }
    });

    if (selectedCats.length > 0) {
        filtered = filtered.filter(s => s.category && selectedCats.includes(s.category.toLowerCase()));
    }

    // 4. PRICE SLIDER
    const priceSlider = document.getElementById('priceSlider');
    const priceDisplay = document.getElementById('currentPriceDisplay');
    if (priceSlider) {
        const maxPrice = parseInt(priceSlider.value);
        if (priceDisplay) priceDisplay.innerText = "₦" + maxPrice.toLocaleString();
        filtered = filtered.filter(s => s.price <= maxPrice);
    }

    showShoes(filtered);
}

document.addEventListener('DOMContentLoaded', () => {
    // Check URL for search words
    const urlParams = new URLSearchParams(window.location.search);
    const urlSearch = urlParams.get('search');
    const urlCat = urlParams.get('category');
    const urlBrand = urlParams.get('brand');

    if (urlSearch) {
        const sInput = document.getElementById('search-input');
        if (sInput) sInput.value = urlSearch;
    }

    // Pre-check checkboxes if URL has category or brand
    const allBoxes = document.querySelectorAll('.filter-group input[type="checkbox"]');
    allBoxes.forEach(box => {
        if (urlCat && box.value.toLowerCase() === urlCat.toLowerCase()) box.checked = true;
        if (urlBrand && box.value.toLowerCase() === urlBrand.toLowerCase()) box.checked = true;
    });

    // START THE BRIDGE
    if (typeof loadDatabaseShoes === 'function') {
        loadDatabaseShoes();
    } else {
        applyFilters();
    }

    // Listen for changes
    const inputs = document.querySelectorAll('.filter-group input');
    inputs.forEach(input => {
        input.addEventListener('change', applyFilters);
        input.addEventListener('input', applyFilters);
    });

    const searchBtn = document.getElementById('search-btn');
    if (searchBtn) {
        searchBtn.onclick = applyFilters;
    }
});
