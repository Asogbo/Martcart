// js/firebase-init.js

{
    const firebaseConfig = {
        apiKey: "AIzaSyBM6I0guUnVqiwN_P2KMppqRBiiJDgEdfo",
        authDomain: "martcart-64799.firebaseapp.com",
        projectId: "martcart-64799",
        storageBucket: "martcart-64799.firebasestorage.app",
        messagingSenderId: "1021434345809",
        appId: "1:1021434345809:web:ca66695f3f426ce8623b70"
    };

    if (typeof firebase !== "undefined" && !firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }
}
