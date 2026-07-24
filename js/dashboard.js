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
      localStorage.setItem("user", JSON.stringify(data.user));
    }
  } catch (error) {
    console.log(error.message);
  }
}

addTodoForm.addEventListener("submit", async function (e) {
  e.preventDefault();
  const title = todoInput.value.trim();
  if (!title) {
    console.log("task is required");
    return;
  }
  try {
    const res = await fetch("https://todos-zob9.onrender.com/api/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({
        title,
      }),
    });
    const data = await res.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
  todoInput.value = "";
});
async function loadtodos() {
  try {
    const res = await fetch("https://todos-zob9.onrender.com/api/todos", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await res.json();
    rendertodos(data.todos);
    console.log(data);
  } catch (error) {}
}
function rendertodos(todos) {
  todoListEl.innerHTML = ""
  if ( todos.length === 0 ) {
    emptyStateEl.classList.remove( "hidden" )
    const user = JSON.parse(localStorage.getItem("user"))
    todoListStatus.textContent = ` ${ user.name } you have no task`
    return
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
loadtodos();