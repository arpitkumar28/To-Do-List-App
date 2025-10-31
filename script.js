const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

function createTodoItem(text, completed = false) {
  const li = document.createElement('li');
  li.className = 'todo-item' + (completed ? ' completed' : '');


  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = completed;
  checkbox.onchange = function() {
    li.classList.toggle('completed', checkbox.checked);
  };

  
  const span = document.createElement('span');
  span.className = 'todo-text';
  span.contentEditable = false;
  span.innerText = text;

  
  const actions = document.createElement('div');
  actions.className = 'todo-actions';

  const editBtn = document.createElement('button');
  editBtn.className = 'edit-btn';
  editBtn.innerHTML = '✏️';
  editBtn.onclick = function() {
    span.contentEditable = true;
    span.focus();
    editBtn.style.display = "none";
    saveBtn.style.display = "inline";
  };

  const saveBtn = document.createElement('button');
  saveBtn.className = 'save-btn';
  saveBtn.innerHTML = '💾';
  saveBtn.style.display = "none";
  saveBtn.onclick = function() {
    span.contentEditable = false;
    saveBtn.style.display = "none";
    editBtn.style.display = "inline";
  };


  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.innerHTML = '🗑️';
  deleteBtn.onclick = function() {
    todoList.removeChild(li);
  };

  actions.appendChild(editBtn);
  actions.appendChild(saveBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(actions);

  return li;
}

todoForm.onsubmit = function(e) {
  e.preventDefault();
  const text = todoInput.value.trim();
  if (text === "") return;
  const todoItem = createTodoItem(text);
  todoList.appendChild(todoItem);
  todoInput.value = "";
};


