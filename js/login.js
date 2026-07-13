

if (localStorage.getItem("token")) {
  window.location.href = "dashboard.html";
}

const loginForm = document.getElementById( "loginForm" );
const formMessage = document.getElementById("formMessage");
const emailInput = document.getElementById("loginEmail");
const passwordInput = document.getElementById("loginPassword");
const emailError = document.getElementById("loginEmailError");
const passwordError = document.getElementById("loginPasswordError");
const submitBtn = document.getElementById("loginSubmitBtn");
const toggleBtn = document.getElementById("toggleLoginPassword");



toggleBtn.addEventListener("click", function () {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  toggleBtn.setAttribute("aria-pressed", String(isHidden));
  toggleBtn.querySelector(".visually-hidden").textContent = isHidden
    ? "hide password"
    : "show password";
} );



loginForm.addEventListener("submit", async function (e) {
  e.preventDefault();
  clearField();
  clearMessage();

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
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
  submitBtn.textContent = "account logging in...";

  try {
    const res = await fetch(
      "https://todos-zob9.onrender.com/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      },
    );
    const data = await res.json();
    if (!res.ok) {
      submitBtn.disabled = false;
      submitBtn.textContent = "log in";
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
  emailError.textContent = "";
  emailInput.removeAttribute("aria-invalid");
  passwordError.textContent = "";
  passwordInput.removeAttribute("aria-invalid");
}
