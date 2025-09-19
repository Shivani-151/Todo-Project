// Complete Todo App with persistent checked status

let todoItemsContainer = document.getElementById("todoItemsContainer");
let addTodoButton = document.getElementById("addTodoButton");
let saveTodoButton = document.getElementById("saveTodoButton");

// Default todos (used only if nothing in localStorage)
let todoList = [
    { text: "Learn HTML", uniqueNo: 1, isChecked: false },
    { text: "Learn CSS", uniqueNo: 2, isChecked: false },
    { text: "Learn JavaScript", uniqueNo: 3, isChecked: false }
];

// Get todos from localStorage or use default
function getTodoListFromLocalStorage() {
    let stringifiedTodoList = localStorage.getItem("todoList");
    let parsedTodoList = JSON.parse(stringifiedTodoList);
    if (parsedTodoList === null) {
        return todoList;
    } else {
        return parsedTodoList;
    }
}
todoList = getTodoListFromLocalStorage();
let todosCount = todoList.length > 0 ? todoList[todoList.length - 1].uniqueNo : 0;

// Save todos to localStorage
function saveTodosToLocalStorage() {
    localStorage.setItem("todoList", JSON.stringify(todoList));
}

// Handle status change (checkbox)
function onTodoStatusChange(checkboxId, labelId, todoIndex) {
    let checkboxElement = document.getElementById(checkboxId);
    let labelElement = document.getElementById(labelId);
    labelElement.classList.toggle('checked');
    todoList[todoIndex].isChecked = checkboxElement.checked;
    saveTodosToLocalStorage();
}

// Handle delete
function onDeleteTodo(todoId, todoIndex) {
    let todoElement = document.getElementById(todoId);
    todoItemsContainer.removeChild(todoElement);
    todoList.splice(todoIndex, 1);
    saveTodosToLocalStorage();
    renderTodos();
}

// Create and append a todo item
function createAndAppendTodo(todo, index) {
    let todoId = 'todo' + todo.uniqueNo;
    let checkboxId = 'checkbox' + todo.uniqueNo;
    let labelId = 'label' + todo.uniqueNo;

    let todoElement = document.createElement("li");
    todoElement.classList.add("todo-item-container", "d-flex", "flex-row");
    todoElement.id = todoId;
    todoItemsContainer.appendChild(todoElement);

    let inputElement = document.createElement("input");
    inputElement.type = "checkbox";
    inputElement.id = checkboxId;
    inputElement.checked = !!todo.isChecked;
    inputElement.onclick = function() {
        onTodoStatusChange(checkboxId, labelId, index);
    };
    inputElement.classList.add("checkbox-input");
    todoElement.appendChild(inputElement);

    let labelContainer = document.createElement("div");
    labelContainer.classList.add("label-container", "d-flex", "flex-row");
    todoElement.appendChild(labelContainer);

    let labelElement = document.createElement("label");
    labelElement.setAttribute("for", checkboxId);
    labelElement.id = labelId;
    labelElement.classList.add("checkbox-label");
    labelElement.textContent = todo.text;
    if (todo.isChecked) {
        labelElement.classList.add("checked");
    }
    labelContainer.appendChild(labelElement);

    let deleteIconContainer = document.createElement("div");
    deleteIconContainer.classList.add("delete-icon-container");
    labelContainer.appendChild(deleteIconContainer);

    let deleteIcon = document.createElement("i");
    deleteIcon.classList.add("far", "fa-trash-alt", "delete-icon");
    deleteIcon.onclick = function() {
        onDeleteTodo(todoId, index);
    };
    deleteIconContainer.appendChild(deleteIcon);
}

// Render all todos
function renderTodos() {
    todoItemsContainer.innerHTML = "";
    todoList.forEach((todo, index) => {
        createAndAppendTodo(todo, index);
    });
}

// Initial render
renderTodos();

// Add new todo
function onAddTodo() {
    let userInputElement = document.getElementById("todoUserInput");
    let userInputValue = userInputElement.value.trim();

    if (userInputValue === "") {
        alert("Enter Valid Text");
        return;
    }

    todosCount = todosCount + 1;

    let newTodo = {
        text: userInputValue,
        uniqueNo: todosCount,
        isChecked: false
    };

    todoList.push(newTodo);
    saveTodosToLocalStorage();
    renderTodos();
    userInputElement.value = "";
}

addTodoButton.onclick = function() {
    onAddTodo();
};

saveTodoButton.onclick = function() {
    saveTodosToLocalStorage();
};