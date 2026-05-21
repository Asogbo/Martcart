// js/login.js

// Global Firebase Services
const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();

function loginButton() {
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value.trim();
    if (!email || !password) {
        alert('All fields are mandatory');
        return;
    } 
    
    // Aggressive Form Locking
    const btn = document.querySelector('.btn-primary');
    const oldText = btn.innerText;
    btn.innerText = "AUTHENTICATING...";
    btn.disabled = true;

    // Artificial 4-Second UX Delay
    setTimeout(() => {
        auth.signInWithEmailAndPassword(email, password)
            .then((userCredential) => {
                btn.innerText = "SUCCESS..."; // Keep disabled visually resolving
                window.location.href = "shop.html"; // Route formally to Shop
            }).catch((error) => {
                alert('Incorrect email or password');
                btn.innerText = oldText; // Restore visually
                btn.disabled = false; // Unlock
            });
    }, 4000);
}

function forgotPassword() {
    const email = document.getElementById('login-email').value.trim();
    if (!email) {
        alert('Please enter your email');
        return;
    } else {
        auth.sendPasswordResetEmail(email)
            .then(() => {
                alert('Password reset email sent');
            }).catch((error) => {
                alert('Password reset failed');
            });
    }
}