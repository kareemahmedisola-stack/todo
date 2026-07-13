// ---------- Auth guard ----------

if (!localStorage.getItem("token")) {
  window.location.href = "login.html";
}
// ---------- DOM refs ----------
const userNameEl = document.getElementById("userName");
const userEmailEl = document.getElementById("userEmail");
const logoutBtn = document.getElementById("logoutBtn");

const addTodoForm = document.getElementById("addTodoForm");
const todoInput = document.getElementById("todoInput");
const todoMessage = document.getElementById("todoMessage");
const todoListEl = document.getElementById("todoList");
const todoListStatus = document.getElementById("todoListStatus"); // polite live region
const emptyStateEl = document.getElementById("emptyState");

const editModal = document.getElementById("editModal");
const editTodoForm = document.getElementById("editTodoForm");
const editTodoInput = document.getElementById("editTodoInput");
const cancelEditBtn = document.getElementById("cancelEditBtn");

async function loadUser() {
  const cached = JSON.parse(localStorage.getItem("user"));
  if (cached) {
    userNameEl.textContent = cached.name;
    userEmailEl.textContent = cached.email;
  }
  try {
    const res = await fetch("https://todos-zob9.onrender.com/api/auth/me", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await res.json();
    console.log(data);
    if (!res.ok) {
      userNameEl.textContent = data.user.name;
      userEmailEl.textContent = data.user.email;
      localStorage.setItem("user",JSON.stringify(data.user ))
    }
  } catch ( error ) {
    console.log(error.message)
   }
  
}
logoutBtn.addEventListener("click", async function () {
  try {
    await fetch("https://todos-zob9.onrender.com/api/auth/logout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.log("error");
  } finally {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "login.html";
  }
});

loadUser();