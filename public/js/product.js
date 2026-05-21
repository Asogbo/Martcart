// js/product.js

// =========================================
// PRODUCT LOGIC
// =========================================

let selectedSizeForProduct = null;

function changeImage(imgSrc, thumbElement) {
    const mainImg = document.getElementById('main-product-img');
    const thumbnails = document.querySelectorAll('.thumb-card');

    if (mainImg) {
        mainImg.src = imgSrc;
    }

    thumbnails.forEach(thumb => {
        thumb.classList.remove('active');
    });

    if (thumbElement) {
        thumbElement.classList.add('active');
    }
}

function selectSize(btn) {
    // Remove active from all size buttons
    const buttons = document.querySelectorAll('.size-btn');
    buttons.forEach(b => b.classList.remove('active'));

    // Add active to clicked button
    btn.classList.add('active');
    selectedSizeForProduct = btn.innerText;
}

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId || typeof sneakers === 'undefined') return;

    // 1. Try to find in local data.js
    const shoe = sneakers.find(s => s.id === productId);
    
    if (shoe) {
        renderShoeDetails(shoe);
    } else {
        // 2. FALLBACK: Try to find in the Cloud Database!
        const db = firebase.firestore();
        db.collection('products').where('id', '==', productId).get().then(function(snapshot) {
            if (!snapshot.empty) {
                const cloudShoe = snapshot.docs[0].data();
                renderShoeDetails(cloudShoe);
            } else {
                const container = document.querySelector('.product-container');
                if (container) container.innerHTML = "<h2>Product not found in our catalog.</h2>";
            }
        });
    }
});

// --- RENDER FUNCTION (Handles both Local and Cloud shoes) ---
function renderShoeDetails(shoe) {
    const brandEl = document.querySelector('.p-brand');
    const nameEl = document.querySelector('.p-title');
    const priceEl = document.querySelector('.p-price');
    const descEl = document.querySelector('.desc-text');
    const mainImgEl = document.getElementById('main-product-img');

    if (brandEl) brandEl.innerText = shoe.brand;
    if (nameEl) nameEl.innerText = shoe.name;
    if (priceEl) priceEl.innerText = "₦" + shoe.price.toLocaleString();
    if (descEl) descEl.innerText = shoe.description;
    if (mainImgEl) mainImgEl.src = shoe.mainImage;

    // Load thumbnails
    const thumbContainer = document.querySelector('.thumbnail-grid');
    if (thumbContainer && shoe.images) {
        thumbContainer.innerHTML = "";
        shoe.images.forEach((img, idx) => {
            thumbContainer.innerHTML += `
                <div class="thumb-card ${idx === 0 ? 'active' : ''}" onclick="changeImage('${img}', this)">
                    <img src="${img}" alt="thumbnail">
                </div>
            `;
        });
    }

    // Add to Cart Logic
    const addCartBtn = document.querySelector('.add-cart-btn');
    if (addCartBtn) {
        addCartBtn.onclick = function () {
            if (!selectedSizeForProduct) return alert("Please select a size first!");
            if (typeof addToCart === 'function') {
                // Pass false for redirect so user stays on page
                addToCart(shoe.id, selectedSizeForProduct, false, shoe);
            }
        };
    }

    // Buy Now Logic
    const buyNowBtn = document.querySelector('.buy-now-btn');
    if (buyNowBtn) {
        buyNowBtn.onclick = function () {
            if (!selectedSizeForProduct) return alert("Please select a size first!");
            if (typeof addToCart === 'function') {
                // Pass false for redirect because we do it manually but 
                // send the customer directly to the cart
                addToCart(shoe.id, selectedSizeForProduct, false, shoe);
                window.location.href = "cart.html";
            }
        };
    }
}
