// js/signup.js

// Global Firebase Services
const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();

function showLoadingandDisable(buttonText, isDisabled) {
    const btn = document.getElementById('signup-btn');
    if (btn) {
        btn.innerHTML = buttonText;
        btn.disabled = isDisabled;
    }
}

function signUp() {
    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value.trim();
    const confirmPassword = document.getElementById('signup-confirm-password').value.trim();
    const checkbox = document.getElementById('signup-terms').checked;

    if (!name || !email || !password || !confirmPassword) {
        alert('All fields are mandatory');
        return;
    }
    if (password.length < 6) {
        alert('Password must be at least 6 characters long');
        return;
    }
    if (!checkbox) {
        alert('Please accept the terms and conditions');
        return;
    }
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }

    showLoadingandDisable('CREATING ACCOUNT...', true);

    // Artificial 4-Second UX Delay
    setTimeout(() => {
        auth.createUserWithEmailAndPassword(email, password)
            .then((userCredential) => {
                const user = userCredential.user;
                user.updateProfile({
                    displayName: name
                }).then(() => {
                    db.collection('users').doc(user.uid).set({
                        fullname: name,
                        email: email,
                        createdAt: firebase.firestore.FieldValue.serverTimestamp()
                    }).then(() => {
                        window.location.href = "login.html";
                    }).catch((error) => {
                        window.location.href = "login.html";
                    });
                });
            }).catch((error) => {
                alert("Sign up failed: " + error.message);
                showLoadingandDisable('CREATE YOUR ACCOUNT', false); // Unlock on failure
            });
    }, 4000);
}