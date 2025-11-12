const list = document.getElementById("list");
const newTodo = document.getElementById("newTodo");
const addBtn = document.getElementById("addBtn");
const count = document.getElementById("count");
const emptyMsg = document.getElementById("emptyMsg");

let todos = JSON.parse(localStorage.getItem("todos") || "[]");
let filter = "all";

function render() {
  list.innerHTML = "";
  const filtered = todos.filter(t => 
    filter === "all" || (filter === "active" ? !t.done : t.done)
  );

  filtered.forEach((todo, i) => {
    const li = document.createElement("li");
    li.className = "task" + (todo.done ? " completed" : "");
    li.innerHTML = `
      <span>${todo.text}</span>
      <div>
        <button onclick="toggle(${i})">✔</button>
        <button onclick="remove(${i})">🗑</button>
      </div>
    `;
    list.appendChild(li);
  });

  count.textContent = `${todos.filter(t => !t.done).length} tasks`;
  emptyMsg.hidden = todos.length !== 0;
  localStorage.setItem("todos", JSON.stringify(todos));
}

function addTask() {
  const text = newTodo.value.trim();
  if (!text) return;
  todos.push({ text, done: false });
  newTodo.value = "";
  render();
}

function toggle(i) {
  todos[i].done = !todos[i].done;
  render();
}

function remove(i) {
  todos.splice(i, 1);
  render();
}

addBtn.addEventListener("click", addTask);
newTodo.addEventListener("keypress", e => e.key === "Enter" && addTask());

document.querySelectorAll(".filters button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filter = btn.dataset.filter;
    render();
  });
});

document.getElementById("clearCompleted").onclick = () => {
  todos = todos.filter(t => !t.done);
  render();
};
document.getElementById("clearAll").onclick = () => {
  todos = [];
  render();
};

render();
