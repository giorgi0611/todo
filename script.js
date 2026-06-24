let todoList = [
    {
        id: 1,
        title: "Lorem ipsum dolor sit",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor.",
        priority: "High",
        dueDate: "2026-06-30",
        isCompleted: false
    },
    {
        id: 2,
        title: "Consectetur adipiscing",
        description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
        priority: "Medium",
        dueDate: "2026-06-25",
        isCompleted: true
    },
    {
        id: 3,
        title: "Magna aliqua ut enim",
        description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
        priority: "Low",
        dueDate: "2026-07-05",
        isCompleted: false
    }
];
let editModeId = null;
const todoForm = document.getElementById('todo-form');
const titleInput = document.getElementById('title');
const descInput = document.getElementById('description');
const priorityInput = document.getElementById('priority');
const dueDateInput = document.getElementById('due-date');
const submitBtn = document.getElementById('submit-btn');
const todoListContainer = document.getElementById('todo-list');
const filterPriority = document.getElementById('filter-priority');
const sortBtn = document.getElementById('sort-btn');
function renderTodos(listToRender = todoList) {
    todoListContainer.innerHTML = '';
    listToRender.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.priority.toLowerCase()} ${todo.isCompleted ? 'completed' : ''}`;
        li.innerHTML = `
            <h3>${todo.title}</h3>
            <p>${todo.description}</p>
            <div class="todo-meta">
                <span>პრიორიტეტი: <strong>${todo.priority}</strong></span>
                <span>ვადა: <strong>${todo.dueDate}</strong></span>
            </div>
            <div class="todo-actions">
                <button class="action-btn btn-complete" onclick="toggleComplete(${todo.id})">
                    ${todo.isCompleted ? 'დასაბრუნებლად' : 'შესრულდა'}
                </button>
                <button class="action-btn btn-edit" onclick="startEdit(${todo.id})">რედაქტირება</button>
                <button class="action-btn btn-delete" onclick="deleteTodo(${todo.id})">წაშლა</button>
            </div>
        `;
        todoListContainer.appendChild(li);
    });
}
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (editModeId !== null) {
        const todo = todoList.find(t => t.id === editModeId);
        if (todo) {
            todo.title = titleInput.value;
            todo.description = descInput.value;
            todo.priority = priorityInput.value;
            todo.dueDate = dueDateInput.value;
        }
        editModeId = null;
        submitBtn.textContent = 'დამატება';
        submitBtn.style.background = '';
    } else {
        const newTodo = {
            id: todoList.length > 0 ? Math.max(...todoList.map(t => t.id)) + 1 : 1,
            title: titleInput.value,
            description: descInput.value,
            priority: priorityInput.value,
            dueDate: dueDateInput.value,
            isCompleted: false
        };
        todoList.push(newTodo);
    }

    todoForm.reset();
    applyFilters();
});
function deleteTodo(id) {
    todoList = todoList.filter(t => t.id !== id);
    applyFilters();
}
function toggleComplete(id) {
    const todo = todoList.find(t => t.id === id);
    if (todo) {
        todo.isCompleted = !todo.isCompleted;
    }
    applyFilters();
}
function startEdit(id) {
    const todo = todoList.find(t => t.id === id);
    if (todo) {
        titleInput.value = todo.title;
        descInput.value = todo.description;
        priorityInput.value = todo.priority;
        dueDateInput.value = todo.dueDate;
        
        editModeId = id;
        submitBtn.textContent = 'განახლების შენახვა';
        submitBtn.style.background = '#d97706';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}
function applyFilters() {
    let filtered = [...todoList];
    const priorityValue = filterPriority.value;

    if (priorityValue !== 'all') {
        filtered = filtered.filter(t => t.priority === priorityValue);
    }

    renderTodos(filtered);
}
filterPriority.addEventListener('change', applyFilters);
sortBtn.addEventListener('click', () => {
    todoList.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
    applyFilters();
});
renderTodos();
