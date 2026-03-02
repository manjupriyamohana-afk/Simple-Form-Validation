// Get form elements
const form = document.getElementById("myForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const successMsg = document.getElementById("successMsg");

// Email format check
const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

// Submit validation
form.addEventListener("submit", function(e) {
    e.preventDefault();

    let valid = true;

    // Clear old messages
    nameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    successMsg.textContent = "";

    // Name check
    if (nameInput.value.trim() === "") {
        nameError.textContent = "Please enter your name";
        valid = false;
    }

    // Email check
    if (!emailInput.value.match(emailPattern)) {
        emailError.textContent = "Please enter a valid email";
        valid = false;
    }

    // Password check
    if (passwordInput.value.trim() === "") {
        passwordError.textContent = "Please enter password";
        valid = false;
    } else if (passwordInput.value.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters";
        valid = false;
    }

    // If everything valid
    if (valid) {
        successMsg.textContent = "You have successfully completed the form!";
        form.reset();
    }
});