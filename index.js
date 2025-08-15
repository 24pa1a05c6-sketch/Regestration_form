document.getElementById("userRegistration").addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form values
    let name = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let dob = document.getElementById("dob").value;
    let gender = document.getElementById("gender").value;

    // Error elements
    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let phoneError = document.getElementById("phoneError");
    let dobError = document.getElementById("dobError");
    let genderError = document.getElementById("genderError");
    let successMessage = document.getElementById("successMessage");

    // Reset previous errors
    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    dobError.textContent = "";
    genderError.textContent = "";
    successMessage.style.display = "none";

    let isValid = true;

    // Name validation
    if (name.length < 3) {
        nameError.textContent = "Name must be at least 3 characters.";
        isValid = false;
    }

    // Email validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email)) {
        emailError.textContent = "Enter a valid email.";
        isValid = false;
    }

    // Phone validation
    let phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
        phoneError.textContent = "Enter a valid 10-digit number.";
        isValid = false;
    }

    // DOB validation
    if (dob === "") {
        dobError.textContent = "Please select your date of birth.";
        isValid = false;
    }

    // Gender validation
    if (gender === "") {
        genderError.textContent = "Please select gender.";
        isValid = false;
    }

    // If valid
    if (isValid) {
        successMessage.style.display = "block";
        document.getElementById("userRegistration").reset();
    }
});
