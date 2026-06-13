// Modal
const modalTrigger = document.querySelector("[data-native-modal]");

const modalId = modalTrigger.getAttribute("data-native-modal");
const nativeModal = document.getElementById(modalId);

const closeButtons = nativeModal.querySelectorAll("[data-dismiss]");

closeButtons.forEach((closeButton) => {
  closeButton.addEventListener("click", () => {
    nativeModal.close();
  });
});

modalTrigger.addEventListener("click", () => {
  nativeModal.showModal();
});


// Form validation messages
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".registration-form");
  const nativeModal = document.getElementById("native-modal");

  // Selecting the inputs
  const fullname = document.getElementById("fullname");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");

  // Selecting DOM elements reserved for rendering validation error messages
  const fullnameError = document.getElementById("fullname-error");
  const emailError = document.getElementById("email-error");
  const passwordError = document.getElementById("password-error");
  const confirmPasswordError = document.getElementById("confirm-password-error");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;
    let firstInvalidInput = null; //Here we keep the first input field with error

    // Full name validation
    if (fullname.value.trim() === "") {
      fullnameError.textContent = "Full name is required.";
      fullname.setAttribute("aria-invalid", "true");
      isValid = false;
      if (!firstInvalidInput) firstInvalidInput = fullname;
    } else {
      fullnameError.textContent = "";
      fullname.setAttribute("aria-invalid", "false");
    }

    // Email validation
    if (email.value.trim() === "") {
      emailError.textContent = "Email is required.";
      email.setAttribute("aria-invalid", "true");
      isValid = false;
      if (!firstInvalidInput) firstInvalidInput = email;
    } else if (!email.value.includes("@")) {
      emailError.textContent = "Please enter a valid email address.";
      email.setAttribute("aria-invalid", "true");
      isValid = false;
      if (!firstInvalidInput) firstInvalidInput = email;
    } else {
      emailError.textContent = "";
      email.setAttribute("aria-invalid", "false");
    }

    // Password validation
    if (password.value.trim() === "") {
      passwordError.textContent = "Password is required.";
      password.setAttribute("aria-invalid", "true");
      isValid = false;
      if (!firstInvalidInput) firstInvalidInput = password;
    } else if (password.value.length < 8) {
      passwordError.textContent = "Password does not meet the minimum length requirement.";
      password.setAttribute("aria-invalid", "true");
      isValid = false;
      if (!firstInvalidInput) firstInvalidInput = password;
    } else {
      passwordError.textContent = "";
      password.setAttribute("aria-invalid", "false");
    }

    // Confirm password validation
    if (confirmPassword.value.trim() === "") {
      confirmPasswordError.textContent = "Confirming password is required.";
      confirmPassword.setAttribute("aria-invalid", "true");
      isValid = false;
      if (!firstInvalidInput) firstInvalidInput = confirmPassword;
    } else if (confirmPassword.value !== password.value) {
      confirmPasswordError.textContent = "Passwords do not match.";
      confirmPassword.setAttribute("aria-invalid", "true");
      isValid = false;
      if (!firstInvalidInput) firstInvalidInput = confirmPassword;
    } else {
      confirmPasswordError.textContent = "";
      confirmPassword.setAttribute("aria-invalid", "false");
    }

    // If there is un error, the focus will move to the invalid input
    if (!isValid && firstInvalidInput) {
      firstInvalidInput.focus();
      return;
    }

    // Success case
    if (isValid) {
      const spinner = form.querySelector('.loading[aria-live="polite"] .spinner');
      const success = form.querySelector('.success[aria-live="polite"]');
      const submitBtn = form.querySelector('button[type="submit"]');

      // Disabling the submit button
      submitBtn.setAttribute("aria-disabled", "true");
      submitBtn.classList.add("opacity-50", "cursor-not-allowed");

      // Showing the loading status
      if (spinner) spinner.classList.remove('hidden');
      if (spinner.nextElementSibling) spinner.nextElementSibling.classList.remove('hidden');
      if (success) success.textContent = '';

      setTimeout(() => {
        submitBtn.disabled = false;
        if (spinner) spinner.classList.add('hidden');
        if (spinner.nextElementSibling) spinner.nextElementSibling.classList.add('hidden');
        // Setting the status message outside of the modal
        if (success && modalTrigger) {
          modalTrigger.parentNode.insertBefore(success, modalTrigger.nextSibling);

          // Showing the status message and closing the modal
          setTimeout(() => {
            success.textContent = 'You have successfully registered!';
          }, 100);
        }
        if (nativeModal) {
          nativeModal.close();
        }

        form.reset();
        submitBtn.removeAttribute("aria-disabled");
        submitBtn.classList.remove("opacity-50", "cursor-not-allowed");
      }, 3000);
    }
  });
});
