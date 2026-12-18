// ======================================
// ورود به حساب کاربری
// ======================================

const loginForm = document.querySelector("#loginForm");

if (loginForm) {
  const mobileInput = document.querySelector("#mobile");
  const passwordInput = document.querySelector("#password");

  const mobileMessage = document.querySelector("#mobileMessage");
  const passwordMessage = document.querySelector("#passwordMessage");

  const togglePassword = document.querySelector("#togglePassword");
  const showPassword = document.querySelector("#showPassword");

  const toast = document.querySelector("#toast");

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
  // اعتبارسنجی شماره موبایل
  // ======================================

  function validateLoginMobile() {
    const mobile = mobileInput.value.trim();

    if (mobile === "") {
      showMessage(mobileInput, mobileMessage, "شماره موبایل الزامی است", false);

      return false;
    }

    const pattern = /^09[0-9]{9}$/;

    if (!pattern.test(mobile)) {
      showMessage(mobileInput, mobileMessage, "شماره موبایل معتبر نیست", false);

      return false;
    }

    showMessage(mobileInput, mobileMessage, "شماره موبایل معتبر است", true);

    return true;
  }

  // ======================================
  // اعتبارسنجی رمز عبور
  // ======================================

  function validateLoginPassword() {
    const password = passwordInput.value;

    if (password === "") {
      showMessage(passwordInput, passwordMessage, "رمز عبور الزامی است", false);

      return false;
    }

    if (password.length < 8) {
      showMessage(
        passwordInput,
        passwordMessage,
        "رمز عبور باید حداقل ۸ کاراکتر باشد",
        false,
      );

      return false;
    }

    showMessage(passwordInput, passwordMessage, "رمز عبور معتبر است", true);

    return true;
  }

  // ======================================
  // بررسی هنگام تایپ
  // ======================================

  mobileInput.addEventListener("input", validateLoginMobile);

  passwordInput.addEventListener("input", validateLoginPassword);

  // ======================================
  // نمایش و مخفی کردن رمز عبور
  // ======================================

  function changeEyeIcon(isVisible) {
    if (isVisible) {
      togglePassword.innerHTML = `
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
      togglePassword.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round">
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/>
          <circle cx="12" cy="12" r="3"/>
        </svg>
      `;
    }
  }

  togglePassword.addEventListener("click", function () {
    const isVisible = passwordInput.type === "password";

    passwordInput.type = isVisible ? "text" : "password";

    changeEyeIcon(isVisible);
  });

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
    }, 8000);
  }
  // ======================================
  // عملیات ورود
  // ======================================

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const mobileValid = validateLoginMobile();
    const passwordValid = validateLoginPassword();

    if (!mobileValid || !passwordValid) {
      showToast("لطفاً اطلاعات ورود را بررسی کنید", "error");

      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const currentUser = users.find(function (user) {
      return (
        user.mobile === mobileInput.value.trim() &&
        user.password === passwordInput.value
      );
    });

    if (!currentUser) {
      showToast("شماره موبایل یا رمز عبور اشتباه است", "error");

      return;
    }

    localStorage.setItem(
      "currentUser",
      JSON.stringify({
        id: currentUser.id,
        name: currentUser.name,
        mobile: currentUser.mobile,
      }),
    );

    showToast("ورود شما با موفقیت انجام شد");

    setTimeout(function () {
      window.location.href = "index.html";
    }, 1500);
  });
}
