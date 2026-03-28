const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("task-list");
const clearBtn = document.getElementById("clear-btn");

let tasks = [];
let filter = "all";

// ADD TASK
addBtn.onclick = () => {
  const text = input.value.trim();
  if (text === "") return;

  tasks.push({
    id: Date.now(),
    text: text,
    completed: false
  });

  input.value = "";
  render();
};

// TOGGLE
function toggle(id) {
  tasks = tasks.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  render();
}

// DELETE
function remove(id) {
  tasks = tasks.filter(t => t.id !== id);
  render();
}

// FILTER
function setFilter(f) {
  filter = f;
  render();
}

// CLEAR COMPLETED
clearBtn.onclick = () => {
  tasks = tasks.filter(t => !t.completed);
  render();
};

// RENDER
function render() {
  list.innerHTML = "";

  let filtered = tasks;

  if (filter === "pending") {
    filtered = tasks.filter(t => !t.completed);
  } else if (filter === "completed") {
    filtered = tasks.filter(t => t.completed);
  }

  filtered.forEach(task => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${task.completed ? 'completed' : ''}">
        ${task.text}
      </span>
      <div>
        <button onclick="toggle(${task.id})">✔</button>
        <button onclick="remove(${task.id})">❌</button>
      </div>
    `;

    list.appendChild(li);
  });
}

// IMPORTANT (fix for button clicks)
window.toggle = toggle;
window.remove = remove;
window.setFilter = setFilter;