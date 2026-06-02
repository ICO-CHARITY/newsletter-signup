"use strict";
// selecting elements
const container = document.querySelector(".container");
const sucessNote = document.querySelector(".success-note");
const forms = document.querySelector(".formbox");
const emails = document.getElementById("email");
const subscribe = document.querySelector(".subscribe");
const dismiss = document.querySelector(".dismiss");
const errorMessage = document.querySelector(".error-message");
const appreciate = document.querySelector(".appreciate");

// creating functions
function validateEmail(email) {
  const validate = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  return validate;
}

function showError(message) {
  const text = (errorMessage.textContent = message);
  return text;
}

forms.addEventListener("submit", function (e) {
  e.preventDefault();

  console.log(e.target);

  const emailValue = emails.value.trim();
  console.log(emailValue);

  if (emailValue === "") {
    showError("please enter email");
    emails.classList.add("errorbox");
    return;
  }

  if (!validateEmail(emailValue)) {
    showError("valid email required");
    emails.classList.add("errorbox");
    emails.value = "";
    return;
  }

  if (validateEmail(emailValue)) {
    container.classList.add("hidden");
    sucessNote.classList.remove("hidden");
    showError("");

    // display the email in success note
    appreciate.innerHTML = "";
    appreciate.insertAdjacentHTML(
      "afterbegin",
      `  
      A confirmation email has been sent to
            <span class="update-info">${emailValue}</span> Please open
            it and click the button inside to confirm your subscription.
          
      `,
    );

    return;
  }

  forms.reset();
});

// dismissing success note
dismiss.addEventListener("click", function () {
  container.classList.remove("hidden");
  sucessNote.classList.add("hidden");
  emails.classList.remove("errorbox");
  // errorMessage.textContent = "";
  showError("");
  emails.value = "";
});
