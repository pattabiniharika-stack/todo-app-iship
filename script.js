// DOM ELEMENTS

const todoForm =
  document.getElementById("todo-form");

const todoInput =
  document.getElementById("todo-input");

const todoList =
  document.getElementById("todo-list");

const filterButtons =
  document.querySelectorAll(".filter-btn");

// APP STATE

let todos =
  JSON.parse(localStorage.getItem("todos")) || [];

let currentFilter = "all";

// CREATE COUNTER

const counter =
  document.createElement("div");

counter.className = "task-counter";

document.querySelector(".app")
  .insertBefore(counter, todoList);

// SAVE TODOS

function saveTodos() {

  localStorage.setItem(
    "todos",
    JSON.stringify(todos)
  );

}

// UPDATE COUNTER

function updateCounter() {

  const activeTasks =
    todos.filter(todo => !todo.completed).length;

  counter.textContent =
    `Active Tasks: ${activeTasks}`;

}

// RENDER TODOS

function renderTodos() {

  todoList.innerHTML = "";

  let filteredTodos = todos;

  // FILTERING

  if (currentFilter === "active") {

    filteredTodos =
      todos.filter(todo => !todo.completed);

  }

  if (currentFilter === "completed") {

    filteredTodos =
      todos.filter(todo => todo.completed);

  }

  // EMPTY MESSAGE

  if (filteredTodos.length === 0) {

    todoList.innerHTML = `

      <div class="empty-message">

        No tasks found 🚀

      </div>

    `;

  }

  // CREATE TODOS

  filteredTodos.forEach(todo => {

    const li =
      document.createElement("li");

    li.className =
      `todo-item ${todo.completed ? "completed" : ""}`;

    li.innerHTML = `

      <span>${todo.text}</span>

      <div class="actions">

        <button
          class="complete-btn"
          data-id="${todo.id}">
          ✓
        </button>

        <button
          class="edit-btn"
          data-id="${todo.id}">
          Edit
        </button>

        <button
          class="delete-btn"
          data-id="${todo.id}">
          Delete
        </button>

      </div>

    `;

    todoList.appendChild(li);

  });

  updateCounter();

}

// ADD TASK

todoForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const text =
    todoInput.value.trim();

  if (text === "") return;

  const newTodo = {

    id: Date.now(),

    text: text,

    completed: false

  };

  todos.push(newTodo);

  saveTodos();

  renderTodos();

  todoInput.value = "";

});

// EVENT DELEGATION

todoList.addEventListener("click", function(event) {

  const id =
    Number(event.target.dataset.id);

  // COMPLETE

  if (event.target.classList.contains("complete-btn")) {

    todos = todos.map(todo => {

      if (todo.id === id) {

        return {

          ...todo,

          completed: !todo.completed

        };

      }

      return todo;

    });

  }

  // DELETE

  if (event.target.classList.contains("delete-btn")) {

    todos =
      todos.filter(todo => todo.id !== id);

  }

  // EDIT

  if (event.target.classList.contains("edit-btn")) {

    const updatedText =
      prompt("Edit your task:");

    if (
      updatedText !== null &&
      updatedText.trim() !== ""
    ) {

      todos = todos.map(todo => {

        if (todo.id === id) {

          return {

            ...todo,

            text: updatedText.trim()

          };

        }

        return todo;

      });

    }

  }

  saveTodos();

  renderTodos();

});

// FILTER BUTTONS

filterButtons.forEach(button => {

  button.addEventListener("click", function() {

    filterButtons.forEach(btn => {

      btn.classList.remove("active");

    });

    this.classList.add("active");

    currentFilter =
      this.dataset.filter;

    renderTodos();

  });

});

// INITIAL RENDER

renderTodos();