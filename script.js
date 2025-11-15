const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const passwordField = document.getElementById("password");
const submitBtn = document.getElementById("submitBtn");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

// Validation function
function validateForm() {
    let valid = true;

    // Validate name
    if (nameField.value.trim() === "") {
        nameError.textContent = "Name cannot be empty";
        valid = false;
    } else {
        nameError.textContent = "";
    }

    // Validate email
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailField.value.match(emailPattern)) {
        emailError.textContent = "Enter a valid email";
        valid = false;
    } else {
        emailError.textContent = "";
    }

    // Validate password
    if (passwordField.value.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters";
        valid = false;
    } else {
        passwordError.textContent = "";
    }

    // Enable/disable button
    submitBtn.disabled = !valid;
}

// Real-time validation
nameField.addEventListener("input", validateForm);
emailField.addEventListener("input", validateForm);
passwordField.addEventListener("input", validateForm);

// ALert form submit
document.getElementById("regForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Form Submitted Successfully!");
});
