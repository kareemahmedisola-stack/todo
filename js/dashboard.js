// ======================================================
// AUTH GUARD
// ======================================================

const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "login.html";
}

// ======================================================
// DOM REFERENCES
// ======================================================

const userNameEl = document.getElementById("userName");
const userEmailEl = document.getElementById("userEmail");
const logoutBtn = document.getElementById("logoutBtn");

const addTodoForm = document.getElementById("addTodoForm");
const todoInput = document.getElementById("todoInput");
const todoMessage = document.getElementById("todoMessage");

const todoListEl = document.getElementById("todoList");
const todoListStatus = document.getElementById("todoListStatus");
const emptyStateEl = document.getElementById("emptyState");

const editModal = document.getElementById("editModal");
const editTodoForm = document.getElementById("editTodoForm");
const editTodoInput = document.getElementById("editTodoInput");
const cancelEditBtn = document.getElementById("cancelEditBtn");

// ======================================================
// API URL
// ======================================================

const API_URL = "https://todos-zob9.onrender.com/api";

// ======================================================
// USER DATA
// ======================================================

let user = JSON.parse(localStorage.getItem("user")) || null;

// ======================================================
// HELPER: AUTH HEADERS
// ======================================================

function getHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  };
}

// ======================================================
// HELPER: ESCAPE HTML
// ======================================================

function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// ======================================================
// LOAD USER
// ======================================================

async function loadUser() {
  const cachedUser = JSON.parse(localStorage.getItem("user"));

  if (cachedUser) {
    user = cachedUser;

    userNameEl.textContent = cachedUser.name || "";
    userEmailEl.textContent = cachedUser.email || "";
  }

  try {
    const res = await fetch(`${API_URL}/auth/me`, {
      method: "GET",
      headers: getHeaders(),
    });

    const data = await res.json();

    console.log("User response:", data);

    if (res.ok) {
      user = data.user;

      userNameEl.textContent = data.user.name || "";
      userEmailEl.textContent = data.user.email || "";

      localStorage.setItem("user", JSON.stringify(data.user));
    } else {
      console.error("Could not load user:", data);

      // If token is invalid, log the user out.
      if (res.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "login.html";
      }
    }
  } catch (error) {
    console.error("Load user error:", error);
  }
}

// ======================================================
// ADD TODO
// ======================================================

addTodoForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const title = todoInput.value.trim();

  if (!title) {
    todoMessage.textContent = "Task is required.";
    return;
  }

  todoMessage.textContent = "";

  try {
    const res = await fetch(`${API_URL}/todos`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({
        title: title,
      }),
    });

    const data = await res.json();

    console.log("Add todo response:", data);

    if (res.ok) {
      todoInput.value = "";

      await loadTodos();
    } else {
      todoMessage.textContent = data.message || "Could not add todo.";
    }
  } catch (error) {
    console.error("Add todo error:", error);

    todoMessage.textContent = "Something went wrong while adding the task.";
  }
});

// ======================================================
// LOAD TODOS
// ======================================================

async function loadTodos() {
  try {
    const res = await fetch(`${API_URL}/todos`, {
      method: "GET",
      headers: getHeaders(),
    });

    const data = await res.json();


    if (!res.ok) {
      console.error("Could not load todos:", data);

      if (res.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "login.html";
      }

      return;
    }

    renderTodos(data.todos || []);
  } catch (error) {
    console.error("Load todos error:", error);
  }
}

// ======================================================
// RENDER TODOS
// ======================================================

function renderTodos(todos) {
  todoListEl.innerHTML = "";

  // ----------------------------------------
  // EMPTY STATE
  // ----------------------------------------

  if (todos.length === 0) {
    emptyStateEl.classList.remove("hidden");

    const name = user?.name || "You";

    todoListStatus.textContent = `${name}, you have no tasks.`;

    return;
  }

  // ----------------------------------------
  // TODOS EXIST
  // ----------------------------------------

  emptyStateEl.classList.add("hidden");

  todoListStatus.textContent = `You have ${todos.length} ${todos.length === 1 ? "todo" : "todos"}.`;

  // ----------------------------------------
  // CREATE TODO ITEMS
  // ----------------------------------------

  todos.forEach((todo) => {
    const li = document.createElement("li");

    li.className = "todo-items";

    // ----------------------------------------
    // CHECKBOX
    // ----------------------------------------

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.className = "todo-checkbox";

    checkbox.dataset.id = todo._id;
    checkbox.checked = Boolean(todo.completed);

    const label = document.createElement("label");

    label.htmlFor = `todo-${todo._id}`;
    checkbox.id = `todo-${todo._id}`;

    // ----------------------------------------
    // TODO TITLE
    // ----------------------------------------

    const span = document.createElement("span");

    span.className = "todo-title";
    span.textContent = todo.title;

    // ----------------------------------------
    // ACTIONS
    // ----------------------------------------

    const actions = document.createElement("div");

    actions.className = "todo-actions";

    // EDIT BUTTON

    const editButton = document.createElement("button");

    editButton.type = "button";
    editButton.className = "edit-btn";
    editButton.id = todo._id;
    editButton.textContent = "Edit";

    // DELETE BUTTON

    const deleteButton = document.createElement("button");

    deleteButton.type = "button";
    deleteButton.className = "delete-btn";
    deleteButton.dataset.id = todo._id;
    deleteButton.textContent = "Delete";

    // ----------------------------------------
    // BUILD ACTIONS
    // ----------------------------------------

    actions.appendChild(editButton);
    actions.appendChild(deleteButton);

    // ----------------------------------------
    // BUILD LI
    // ----------------------------------------

    li.appendChild(checkbox);
    li.appendChild(label);
    li.appendChild(span);
    li.appendChild(actions);

    // ----------------------------------------
    // ADD TO LIST
    // ----------------------------------------

    todoListEl.appendChild(li);
  });
}

todoListEl.addEventListener("change", async function (e) {
  if (!e.target.classList.contains("todo-checkbox")) {
    return;
  }

  const checkbox = e.target;

  // Get the todo ID from data-id.
  const id = checkbox.dataset.id;

  // Get the new checked state.
  const completed = checkbox.checked;

  console.log("Updating todo:", {
    id,
    completed,
  });

  try {
    const res = await fetch(`${API_URL}/todos/${id}`, {
      method: "PUT",

      headers: getHeaders(),

      body: JSON.stringify({
        completed: completed,
      }),
    });

    const data = await res.json();

    console.log("Update todo response:", data);

    if (!res.ok) {
      console.error("Could not update todo:", data);

      // Revert checkbox if server update failed.
      checkbox.checked = !completed;

      return;
    }

    // Reload todos so the UI reflects
    // the database state.

    await loadTodos();
  } catch (error) {
    console.error("Update todo error:", error);

    // Revert checkbox if request failed.
    checkbox.checked = !completed;
  }
});

// ======================================================
// DELETE TODO
// ======================================================

todoListEl.addEventListener("click", async function (e) {
  if (!e.target.classList.contains("delete-btn")) {
    return;
  }

  const id = e.target.dataset.id;

  console.log("Deleting todo:", id);

  try {
    const res = await fetch(`${API_URL}/todos/${id}`, {
      method: "DELETE",
      headers: getHeaders(),
    });

    const data = await res.json();

    console.log("Delete todo response:", data);

    if (res.ok) {
      await loadTodos();
    } else {
      console.error("Could not delete todo:", data);
    }
  } catch (error) {
    console.error("Delete todo error:", error);
  }
});

// ======================================================
// EDIT TODO
// ======================================================

todoListEl.addEventListener("click", async function (e) {
  if (!e.target.classList.contains("del")) {
    return;
  }

  const id = e.target.dataset.id;

  console.log("Deleting todo:", id);

  try {
    const res = await fetch(`${API_URL}/todos/${id}`, {
      method: "DELETE",
      headers: getHeaders(),
    });

    const data = await res.json();

    console.log("Delete todo response:", data);

    if (res.ok) {
      await loadTodos();
    } else {
      console.error("Could not delete todo:", data);
    }
  } catch (error) {
    console.error("Delete todo error:", error);
  }
});

// ======================================================
// LOGOUT
// ======================================================
todoListEl.addEventListener("click", function (e) {
  if (!e.target.classList.contains("edit-btn")) return;
  const id = e.target.id;
  editModal.id = id;
  editModal.classList.remove("hidden");
  editTodoInput.focus();
});
editTodoForm.addEventListener("submit", async function (e) {
  e.preventDefault();
  const title = editTodoInput.value.trim();
  if (!title) return;
  console.log(editModal.id);
  try {
    const res = await fetch(
      `https://todos-zob9.onrender.com/api/todos/${editModal.id}`,
      {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify({
          title,
        }),
      },
    );

    const data = await res.json();
    console.log(data);
    if (res.ok) {
      await loadTodos();
      editModal.classList.add("hidden");
    } else {
      console.error("Could not edit todo:", data);
    }
  } catch (error) {
    console.error("edit todo error:", error);
  }
});

logoutBtn.addEventListener("click", async function () {
  try {
    await fetch(`${API_URL}/auth/logout`, {
      method: "POST",

      headers: getHeaders(),
    });
  } catch (error) {
    console.error("Logout error:", error);
  } finally {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "login.html";
  }
});

// ======================================================
// INITIAL LOAD
// ======================================================

loadUser();
loadTodos();
