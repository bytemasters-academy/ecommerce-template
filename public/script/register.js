// ======================================
// انتخاب عناصر HTML
// ======================================
const registerForm = document.querySelector("#registerForm");

const nameInput = document.querySelector("#name");
const mobileInput = document.querySelector("#mobile");
const passwordInput = document.querySelector("#password");
const confirmInput = document.querySelector("#confirm");
const termsInput = document.querySelector("#terms");

const toast = document.querySelector("#toast");

// ======================================
// نمایش پیام زیر هر فیلد
// ======================================

function showMessage(input, messageElement, message, isValid) {
  messageElement.textContent = message;

  messageElement.className = "field-message";

  input.classList.remove("valid", "invalid");

  if (message) {
    if (isValid) {
      messageElement.classList.add("success");
      input.classList.add("valid");
    } else {
      messageElement.classList.add("error");
      input.classList.add("invalid");
    }
  }
}

// ======================================
// اعتبارسنجی نام
// ======================================

function validateName() {
  const name = nameInput.value.trim();
  const message = document.querySelector("#nameMessage");

  if (name === "") {
    showMessage(nameInput, message, "نام و نام خانوادگی الزامی است", false);
    return false;
  }

  if (name.length < 3) {
    showMessage(nameInput, message, "نام باید حداقل ۳ کاراکتر باشد", false);
    return false;
  }

  showMessage(nameInput, message, "نام معتبر است", true);
  return true;
}

// ======================================
// اعتبارسنجی شماره موبایل
// ======================================

function validateMobile() {
  const mobile = mobileInput.value.trim();
  const message = document.querySelector("#mobileMessage");

  if (mobile === "") {
    showMessage(mobileInput, message, "شماره موبایل الزامی است", false);
    return false;
  }

  const mobilePattern = /^09[0-9]{9}$/;

  if (!mobilePattern.test(mobile)) {
    showMessage(mobileInput, message, "شماره موبایل معتبر نیست", false);
    return false;
  }

  showMessage(mobileInput, message, "شماره موبایل معتبر است", true);
  return true;
}

// ======================================
// اعتبارسنجی رمز عبور
// ======================================

function validatePassword() {
  const password = passwordInput.value;
  const message = document.querySelector("#passwordMessage");

  if (password === "") {
    showMessage(passwordInput, message, "رمز عبور الزامی است", false);
    return false;
  }

  if (password.length < 8) {
    showMessage(
      passwordInput,
      message,
      "رمز عبور باید حداقل ۸ کاراکتر باشد",
      false,
    );
    return false;
  }

  showMessage(passwordInput, message, "رمز عبور معتبر است", true);

  return true;
}

// ======================================
// اعتبارسنجی تکرار رمز عبور
// ======================================

function validateConfirm() {
  const password = passwordInput.value;
  const confirm = confirmInput.value;

  const message = document.querySelector("#confirmMessage");

  if (confirm === "") {
    showMessage(confirmInput, message, "تکرار رمز عبور الزامی است", false);
    return false;
  }

  if (password !== confirm) {
    showMessage(
      confirmInput,
      message,
      "رمز عبور با تکرار آن یکسان نیست",
      false,
    );
    return false;
  }

  showMessage(confirmInput, message, "رمزهای عبور یکسان هستند", true);

  return true;
}

// ======================================
// اعتبارسنجی قوانین
// ======================================

function validateTerms() {
  const message = document.querySelector("#termsMessage");

  if (!termsInput.checked) {
    message.textContent = "پذیرش قوانین الزامی است";
    message.className = "field-message error";

    return false;
  }

  message.textContent = "قوانین پذیرفته شد";
  message.className = "field-message success";

  return true;
}

// ======================================
// اعتبارسنجی هنگام تایپ
// ======================================

nameInput.addEventListener("input", validateName);

mobileInput.addEventListener("input", validateMobile);

passwordInput.addEventListener("input", function () {
  validatePassword();

  if (confirmInput.value !== "") {
    validateConfirm();
  }
});

confirmInput.addEventListener("input", validateConfirm);

termsInput.addEventListener("change", validateTerms);

// ======================================
// نمایش و مخفی کردن رمز عبور
// ======================================

const toggleButtons = document.querySelectorAll(".toggle-password");

toggleButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const targetId = button.dataset.target;

    const input = document.querySelector(`#${targetId}`);

    if (input.type === "password") {
      input.type = "text";

      button.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 3l18 18"/>
          <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/>
          <path d="M9.9 5.2A11 11 0 0 1 12 5c6.5 0 10 7 10 7a15 15 0 0 1-3.1 3.8"/>
          <path d="M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7c1.2 0 2.3-.2 3.3-.6"/>
        </svg>
      `;
    } else {
      input.type = "password";

      button.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round">
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/>
          <circle cx="12" cy="12" r="3"/>
        </svg>
      `;
    }
  });
});

// ======================================
// نمایش نوتیفیکیشن
// ======================================

let toastTimer;

function showToast(message, type = "success") {
  toast.textContent = message;

  toast.className = "toast";

  if (type === "error") {
    toast.classList.add("error");
  }

  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 5000);
}

// ======================================
// عملیات ثبت نام
// ======================================

registerForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const isNameValid = validateName();
  const isMobileValid = validateMobile();
  const isPasswordValid = validatePassword();
  const isConfirmValid = validateConfirm();
  const isTermsValid = validateTerms();

  if (
    !isNameValid ||
    !isMobileValid ||
    !isPasswordValid ||
    !isConfirmValid ||
    !isTermsValid
  ) {
    showToast("لطفاً اطلاعات فرم را بررسی کنید", "error");

    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const userExists = users.find(function (user) {
    return user.mobile === mobileInput.value.trim();
  });

  if (userExists) {
    showMessage(
      mobileInput,
      document.querySelector("#mobileMessage"),
      "این شماره موبایل قبلاً ثبت شده است",
      false,
    );

    showToast("این شماره موبایل قبلاً ثبت شده است", "error");

    return;
  }

  const newUser = {
    id: Date.now(),

    name: nameInput.value.trim(),

    mobile: mobileInput.value.trim(),

    password: passwordInput.value,
  };

  users.push(newUser);

  localStorage.setItem("users", JSON.stringify(users));

  registerForm.reset();

  document.querySelectorAll(".field-message").forEach(function (message) {
    message.textContent = "";
    message.className = "field-message";
  });

  document.querySelectorAll("#registerForm input").forEach(function (input) {
    input.classList.remove("valid", "invalid");
  });

  toggleButtons.forEach(function (button) {
    const input = document.querySelector(`#${button.dataset.target}`);

    input.type = "password";

    button.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2"
        stroke-linecap="round" stroke-linejoin="round">
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
    `;
  });

  showToast("ثبت نام شما با موفقیت انجام شد");
});
