
// Shopping Cart Counter

let cartCount = Number(localStorage.getItem("cartCount")) || 0;

function updateCart() {
    document.querySelectorAll(".cart-count").forEach(function(item) {
        item.innerText = cartCount;
    });
}

updateCart();

// Add To Cart

document.querySelectorAll(".add-cart").forEach(function(button) {

    button.addEventListener("click", function() {

        cartCount++;

        localStorage.setItem("cartCount", cartCount);

        updateCart();

        button.innerText = "Added ✓";

        setTimeout(function() {
            button.innerText = "Add to Cart";
        }, 1200);

    });

});

// Contact Form

let contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        document.getElementById("formMessage").innerText =
            "Thank you! Your message has been received.";

        contactForm.reset();

    });

}

// Login Form

let loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        document.getElementById("loginMessage").innerText =
            "Demo login submitted successfully!";

        loginForm.reset();

    });

}
