if (localStorage.getItem("token")) {
  window.location.href = "dashboard.html";
}
const registerForm = document.getElementById("registerForm");
const formMessage = document.getElementById("formMessage");
const nameInput = document.getElementById("registerName");
const emailInput = document.getElementById("registerEmail");
const passwordInput = document.getElementById("registerPassword");
const nameError = document.getElementById("registerNameError");
const emailError = document.getElementById("registerEmailError");
const passwordError = document.getElementById("registerPasswordError");
const submitBtn = document.getElementById("registerSubmitBtn");
const toggleBtn = document.getElementById("toggleRegisterPassword");

//  to toggle password imput

toggleBtn.addEventListener("click", function () {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  toggleBtn.setAttribute("aria-pressed", String(isHidden));
  toggleBtn.querySelector(".visually-hidden").textContent = isHidden
    ? "hide password"
    : "show password";
});
registerForm.addEventListener("submit", async function (e) {
  e.preventDefault();
  clearField();
  clearMessage();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  if (!name || name === "") {
    nameError.textContent = "name is required";
    nameInput.setAttribute("aria-invalid", "true");
  }
  if (!email || email === "") {
    emailError.textContent = "email is required";
    emailInput.setAttribute("aria-invalid", "true");
  }
  if (!password || password === "" || password.length < 6) {
    passwordError.textContent =
      "password is required and it must be above six characters";
    passwordInput.setAttribute("aria-invalid", "true");
  }
  submitBtn.disabled = true;
  submitBtn.textContent = "account creating...";

  try {
    const res = await fetch(
      "https://todos-zob9.onrender.com/api/auth/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      },
    );
    const data = await res.json();
    if (!res.ok) {
      submitBtn.disabled = false;
      submitBtn.textContent = "create account";
      return;
    }
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    formMessage.textContent = data.message;
    window.location.href = "dashboard.html";
  } catch (error) {
    formMessage.textContent = error.message;
  }
});

function clearMessage() {
  formMessage.textContent = "";
  formMessage.className = "message hidden ";
}
function clearField() {
  nameError.textContent = "";
  nameInput.removeAttribute("aria-invalid");
  emailError.textContent = "";
  emailInput.removeAttribute("aria-invalid");
  passwordError.textContent = "";
  passwordInput.removeAttribute("aria-invalid");
}
