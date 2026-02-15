// code to receive data from the form
let entryform = document.querySelector("#entryform");
let submitBtn = document.querySelector("#submitBtn");
let editingIndex = null; // Track which todo is being edited

entryform.addEventListener("submit", (e) => {
  e.preventDefault();
  let title = document.querySelector("#title");
  let desc = document.querySelector("#description");
  let titlevalue = title.value.trim();
  let descriptionvalue = desc.value.trim();
  
  if (!titlevalue) {
    alert("Please enter a title!");
    return;
  }
  
  if (editingIndex !== null) {
    // Update existing todo
    updateTodo(editingIndex, titlevalue, descriptionvalue);
    editingIndex = null;
    submitBtn.value = "Add Todo";
  } else {
    // Add new todo
    addTodo(titlevalue, descriptionvalue);
  }
  
  title.value = "";
  desc.value = "";
});

function addTodo(title, description) {
  let oldarray = getTodo();
  oldarray.push({ 
    title, 
    description,
    completed: false,
    createdAt: new Date().toISOString()
  });
  saveTodo(oldarray);
}

function updateTodo(index, title, description) {
  let todos = getTodo();
  todos[index].title = title;
  todos[index].description = description;
  saveTodo(todos);
}

function saveTodo(todos) {
  localStorage.setItem("datas", JSON.stringify(todos));
  renderTodo();
  updateStats();
}

function getTodo() {
  let localstoragedatas = localStorage.getItem("datas");
  let datasIOriginalFrom = JSON.parse(localstoragedatas);
  return datasIOriginalFrom ? datasIOriginalFrom : [];
}

function renderTodo() {
  let todoscontainer = document.querySelector("#todostask");
  todoscontainer.innerHTML = "";
  let localstoragedatas = getTodo();
  
  if (localstoragedatas.length === 0) {
    todoscontainer.innerHTML = '<div class="empty-state">No todos yet. </div>';
    return;
  }
  
  localstoragedatas.forEach((singletodo, index) => {
    let singletododiv = document.createElement("div");
    singletododiv.setAttribute("class", "tododiv");
    
    if (singletodo.completed) {
      singletododiv.classList.add("completed");
    }
    
    let todotitle = document.createElement("h3");
    let todoDesc = document.createElement("p");
    let buttonGroup = document.createElement("div");
    buttonGroup.className = "button-group";
    
    // Complete/Uncomplete button
    let completeBtn = document.createElement("button");
    if (singletodo.completed) {
      completeBtn.innerText = "Undo";
      completeBtn.className = "uncomplete-btn";
    } else {
      completeBtn.innerText = "Complete";
      completeBtn.className = "complete-btn";
    }
    completeBtn.setAttribute("onClick", `toggleComplete(${index})`);
    
    // Edit button
    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.className = "edit-btn";
    editBtn.setAttribute("onClick", `editTodo(${index})`);
    
    // Delete button
    let deletebtn = document.createElement("button");
    deletebtn.innerText = "Delete";
    deletebtn.className = "delete-btn";
    deletebtn.setAttribute("onClick", `deleteTodo(${index})`);
    
    todotitle.innerText = singletodo.title;
    todoDesc.innerText = singletodo.description || "No description";
    
    buttonGroup.appendChild(completeBtn);
    buttonGroup.appendChild(editBtn);
    buttonGroup.appendChild(deletebtn);
    
    singletododiv.appendChild(todotitle);
    singletododiv.appendChild(todoDesc);
    singletododiv.appendChild(buttonGroup);
    todoscontainer.appendChild(singletododiv);
  });
}

function toggleComplete(index) {
  let todos = getTodo();
  todos[index].completed = !todos[index].completed;
  saveTodo(todos);
}

function editTodo(index) {
  let todos = getTodo();
  let todo = todos[index];
  
  document.querySelector("#title").value = todo.title;
  document.querySelector("#description").value = todo.description;
  
  editingIndex = index;
  submitBtn.value = "Update Todo";
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteTodo(index) {
  if (confirm("Are you sure you want to delete this todo?")) {
    let olddata = getTodo();
    olddata.splice(index, 1);
    saveTodo(olddata);
  }
}

function updateStats() {
  let todos = getTodo();
  let total = todos.length;
  let completed = todos.filter(todo => todo.completed).length;
  let active = total - completed;
  
  document.getElementById("totalCount").innerText = total;
  document.getElementById("activeCount").innerText = active;
  document.getElementById("completedCount").innerText = completed;
}

// Initialize on page load
window.addEventListener("load", () => {
  renderTodo();
  updateStats();
});