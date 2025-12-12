const form = document.getElementById('todo-form');
const taskInput = document.getElementById('task-input');
const dateInput = document.getElementById('date-input');
const todoList = document.getElementById('todo-list');
const filterAll = document.getElementById('filter-all');
const filterPending = document.getElementById('filter-pending');
const filterCompleted = document.getElementById('filter-completed');

let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = 'all';

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function renderTodos() {
    todoList.innerHTML = '';
    const filteredTodos = todos.filter(todo => {
        if (currentFilter === 'pending') return !todo.completed;
        if (currentFilter === 'completed') return todo.completed;
        return true;
    });
    filteredTodos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = todo.completed ? 'completed' : '';
        li.innerHTML = `
            <div class="task-info">
                <strong>${todo.task}</strong> - ${todo.date}
            </div>
             <div class="task-actions">
                <button class="complete-btn" data-index="${index}">Mark ${todo.completed ? 'Incomplete' : 'Complete'}</button>
                <button class="delete-btn" data-index="${index}">Delete</button>
            </div>
        `;
        todoList.appendChild(li);
    });
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const task = taskInput.value.trim();
    const date = dateInput.value;
    if (task && date) {
        todos.push({ task, date, completed: false });
        saveTodos();
        renderTodos();
        taskInput.value = '';
        dateInput.value = '';
    }
});

 todoList.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) {
        const index = e.target.dataset.index;
        todos.splice(index, 1);
        saveTodos();
        renderTodos();
    } else if (e.target.classList.contains('complete-btn')) {
        const index = e.target.dataset.index;
        todos[index].completed = !todos[index].completed;
        saveTodos();
        renderTodos();
    }
});

filterAll.addEventListener('click', () => {
    currentFilter = 'all';
    renderTodos();
});

filterPending.addEventListener('click', () => {
    currentFilter = 'pending';
    renderTodos();
});

filterCompleted.addEventListener('click', () => {
    currentFilter = 'completed';
    renderTodos();
});

renderTodos();