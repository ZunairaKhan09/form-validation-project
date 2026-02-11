const form = document.getElementById("registrationForm");
const submitBtn = document.getElementById("submitBtn");

const inputs = form.querySelectorAll("input");

// Real-time validation
inputs.forEach(input => {
    input.addEventListener("input", validateForm);
});

form.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Form Submitted Successfully!");
    form.reset();
    submitBtn.disabled = true;
    document.getElementById("strengthBar").style.width = "0%";
});

// MAIN VALIDATION
function validateForm() {

    let isValid = true;

    const name = fullname.value.trim();
    const emailValue = email.value.trim();
    const phoneValue = phone.value.trim();
    const passwordValue = password.value;
    const confirmPasswordValue = confirmPassword.value;

    // Name
    if (name.length < 5) {
        setError(fullname, "Name must be at least 5 characters");
        isValid = false;
    } else {
        setSuccess(fullname);
    }

    // ✅ BETTER EMAIL REGEX
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailValue)) {
        setError(email, "Enter valid email address");
        isValid = false;
    } else {
        setSuccess(email);
    }

    // Phone
    if (!/^[0-9]{10}$/.test(phoneValue) || phoneValue === "1234567890") {
        setError(phone, "Enter valid 10-digit phone number");
        isValid = false;
    } else {
        setSuccess(phone);
    }

    // Password
    if (!checkPasswordStrength(passwordValue, name)) {
        setError(password, "Password is not strong enough");
        isValid = false;
    } else {
        setSuccess(password);
    }

    // Confirm Password
    if (passwordValue !== confirmPasswordValue || confirmPasswordValue === "") {
        setError(confirmPassword, "Passwords do not match");
        isValid = false;
    } else {
        setSuccess(confirmPassword);
    }

    // Enable button only if all valid
    submitBtn.disabled = !isValid;
}

// Error function (FIXED for both normal + input-group fields)
function setError(input, message) {

    input.classList.add("error");
    input.classList.remove("success");

    const errorElement = input.closest(".mb-3").querySelector(".error-message");
    errorElement.innerText = message;
}

// Success function
function setSuccess(input) {

    input.classList.add("success");
    input.classList.remove("error");

    const errorElement = input.closest(".mb-3").querySelector(".error-message");
    errorElement.innerText = "";
}

// Password Strength
function checkPasswordStrength(password, name) {

    const strengthBar = document.getElementById("strengthBar");
    let strength = 0;

    // Length
    if (password.length >= 8) {
        strength++;
        lengthRule.classList.add("valid");
    } else {
        lengthRule.classList.remove("valid");
    }

    // Uppercase
    if (/[A-Z]/.test(password)) {
        strength++;
        upperRule.classList.add("valid");
    } else {
        upperRule.classList.remove("valid");
    }

    // Number
    if (/[0-9]/.test(password)) {
        strength++;
        numberRule.classList.add("valid");
    } else {
        numberRule.classList.remove("valid");
    }

    // Special
    if (/[@$!%*?&]/.test(password)) {
        strength++;
        specialRule.classList.add("valid");
    } else {
        specialRule.classList.remove("valid");
    }

    // Not common
    if (password.toLowerCase() !== "password" &&
        password.toLowerCase() !== name.toLowerCase()) {
        strength++;
        notCommonRule.classList.add("valid");
    } else {
        notCommonRule.classList.remove("valid");
    }

    strengthBar.style.width = (strength * 20) + "%";

    if (strength <= 2) {
        strengthBar.className = "progress-bar bg-danger";
    } else if (strength <= 4) {
        strengthBar.className = "progress-bar bg-warning";
    } else {
        strengthBar.className = "progress-bar bg-success";
    }

    return strength >= 3;
}

// Show/Hide Password
function togglePassword(fieldId, element) {

    const input = document.getElementById(fieldId);
    const icon = element.querySelector("i");

    if (input.type === "password") {
        input.type = "text";
        icon.classList.replace("bi-eye", "bi-eye-slash");
    } else {
        input.type = "password";
        icon.classList.replace("bi-eye-slash", "bi-eye");
    }
}
