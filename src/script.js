//access all input + submit button
const fullName = document.querySelector("#name");
const phone = document.querySelector("#phone");
const email = document.querySelector("#email");
const message = document.querySelector("#message");
const submit = document.querySelector(".btn");
const submitError = document.querySelector(".alert");

// Update validation message styling based on state
function setValidationState(element, type, message) {
  element.classList.remove("text-error", "text-success");

  if (type === "success") {
    element.classList.add("text-success");
    element.innerHTML = `<i class="fa-solid fa-circle-check mr-1"></i>${message}`;
    return;
  }

  element.classList.add("text-error");
  element.textContent = message;
}

// Reset feedback styling to default state
function resetValidationState(element) {
  element.classList.remove("text-success");
  element.classList.add("text-error");
  element.textContent = "";
}

//full name validation
function validateFullName() {
  const nameError = fullName.nextElementSibling;   //access span
  const fullNameValue = fullName.value;

  if(fullNameValue.length == 0) {
    setValidationState(nameError, "error", "Name is required");
    return false;
  }
  if(!fullNameValue.match(/^[A-Za-z]+\s+[A-Za-z]+$/)) {
    setValidationState(nameError, "error", "Write full name");
    return false;
  }
  setValidationState(nameError, "success", "Validated");
  return true;
}

fullName.addEventListener("keyup", validateFullName);

//phone number validation
function validatePhoneNumber() {
  const phoneError = phone.nextElementSibling;   //access span
  const phoneValue = phone.value;

  if(phoneValue.length == 0) {
    setValidationState(phoneError, "error", "Phone no. is required");
    return false;
  }
  if(phoneValue.length !== 11) {
    setValidationState(phoneError, "error", "Phone no. should be 11 digits");
    return false;
  }
  if(!phoneValue.match(/[0-9]{11}$/)) {
    setValidationState(phoneError, "error", "Phone no. should be only digits");
    return false;
  }
  setValidationState(phoneError, "success", "Validated");
  return true;
}

phone.addEventListener("keyup", validatePhoneNumber);

// email validation
function validateEmail() {
  const emailError = email.nextElementSibling;   //access span
  const emailValue = email.value;

  if(emailValue.length == 0) {
    setValidationState(emailError, "error", "Email is required");
    return false;
  }
  if(!emailValue.match(/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/)) {
    setValidationState(emailError, "error", "Invalid email");
    return false;
  }
  setValidationState(emailError, "success", "Validated");
  return true;
}

email.addEventListener("keyup", validateEmail);

//message validation
function validateMessage() {
  const messageError = message.nextElementSibling;   //access span
  const messageValue = message.value;
  let requiredChar = 20;
  let needChar = requiredChar - messageValue.length;

  if(needChar > 0) {
    setValidationState(messageError, "error", `${needChar} more characters need`);
    return false;
  }

  setValidationState(messageError, "success", "Validated");
  return true;
}

message.addEventListener("keyup", validateMessage);

//validation submit button
function handleSubmit(e) {
  e.preventDefault();

  if(!validateFullName() || !validatePhoneNumber() || !validateEmail() || !validateMessage()) {
    submitError.classList.remove('hidden');
    submitError.style.display = ''; // Reset inline style
    setTimeout(() => {
      submitError.classList.add('hidden');
    }, 2000);
    return false;
  } else {
      Swal.fire({
        title: "Hurrah!",
        text: "Form was Submitted Successfully!",
        icon: "success",
        backdrop: false, 
      });

      // Clear form fields after successfully submit
      fullName.value = '';
      phone.value = '';
      email.value = '';
      message.value = '';
      resetValidationState(fullName.nextElementSibling);
      resetValidationState(phone.nextElementSibling);
      resetValidationState(email.nextElementSibling);
      resetValidationState(message.nextElementSibling);

      return true;
  }
}

submit.addEventListener("click", handleSubmit);