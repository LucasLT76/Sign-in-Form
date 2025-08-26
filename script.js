const form = document.querySelector("#signup-form");
const inputs = form.querySelectorAll("input");

// Helper: show error
function showError(input, message) {
  const error = input.parentElement.querySelector(".error");
  error.textContent = message;
  error.classList.add("active");
  input.classList.add("error-border");
}

// Helper: clear error
function clearError(input) {
  const error = input.parentElement.querySelector(".error");
  error.textContent = "";
  error.classList.remove("active");
  input.classList.remove("error-border");
}

// Email validation regex
function isValidEmail(emailValue) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);
}

// On submit
form.addEventListener("submit", (e) => {
  e.preventDefault();

  let valid = true;

  inputs.forEach((input) => {
    const value = input.value.trim();

    if (!value) {
      showError(input, `${input.placeholder} cannot be empty`);
      valid = false;
    } else if (input.type === "email" && !isValidEmail(value)) {
      showError(input, "Looks like this is not a valid email");
      valid = false;
    } else {
      clearError(input);
    }
  });

  if (valid) {
    alert("Form submitted successfully!");
    form.reset();
  }
});
