// js/contact.js

// 2. CONTACT FORM LOGIC
function sendMessage(event) {
    if (event) event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const msg = document.getElementById('message').value;

    if (!name || !email || !msg) {
        alert("Please fill all required fields!");
        return;
    }

    const db = firebase.firestore();

    // Show a loading state on the button if you like, but we'll keep it simple
    db.collection('messages').add({
        name: name,
        email: email,
        subject: subject,
        message: msg,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    }).then(function () {
        alert("Success! Your message has been sent to the MartCart team.");
        const form = document.getElementById('contactForm');
        if (form) form.reset();
    }).catch(function (err) {
        alert("Error sending message: " + err.message);
    });
}

// 3. ATTACH THE EVENT
document.addEventListener('DOMContentLoaded', function () {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.onsubmit = sendMessage;
    }
});
