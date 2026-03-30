import React, { useState, useEffect } from "react";

function TodoList() {
    // Each todo is an object: { id, text, completed }
    // On first render, try to load saved todos from localStorage
    const [todos, setTodos] = useState(() => {
        const saved = localStorage.getItem('todos');
        return saved ? JSON.parse(saved) : [];
    });

    const [inputValue, setInputValue] = useState('');

    // 'all' shows everything, 'active' shows incomplete, 'done' shows completed
    const [filter, setFilter] = useState('all');

    // Whenever todos change, save them to localStorage so they survive a page refresh
    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]); // [todos] means this runs every time the todos array changes

    function handleInputChange(event) {
        setInputValue(event.target.value);
    }

    function handleSubmit() {
        if (inputValue.trim()) {
            // Date.now() gives a unique number to use as an id
            const newTodo = { id: Date.now(), text: inputValue.trim(), completed: false };
            setTodos([...todos, newTodo]);
            setInputValue('');
        }
    }

    function handleDelete(id) {
        // Keep every todo except the one with the matching id
        setTodos(todos.filter(todo => todo.id !== id));
    }

    function handleToggle(id) {
        // Map over all todos and flip completed on the one that matches
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    }

    // Derive which todos to show — no extra state needed, just computed from todos + filter
    const filteredTodos = todos.filter(todo => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'done') return todo.completed;
        return true; // 'all'
    });

    // Count incomplete todos for the summary line
    const remaining = todos.filter(todo => !todo.completed).length;

    return (
        <div className="todo-container">
            {/* Input row */}
            <div className="todo-input-row">
                <input
                    type="text"
                    value={inputValue}
                    onChange={handleInputChange}
                    onKeyDown={(event) => { if (event.key === 'Enter') handleSubmit(); }}
                    placeholder="Add a new todo..."
                />
                <button className="btn-add" onClick={handleSubmit}>Add</button>
            </div>

            {/* Filter tabs */}
            <div className="filter-tabs">
                <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All</button>
                <button className={filter === 'active' ? 'active' : ''} onClick={() => setFilter('active')}>Active</button>
                <button className={filter === 'done' ? 'active' : ''} onClick={() => setFilter('done')}>Done</button>
            </div>

            {/* Remaining count — updates automatically because it's derived from todos */}
            <p className="todo-count">{remaining} of {todos.length} remaining</p>

            <ul>
                {filteredTodos.map(todo => (
                    <li key={todo.id}>
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => handleToggle(todo.id)}
                        />
                        <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
                            {todo.text}
                        </span>
                        <button className="btn-delete" onClick={() => handleDelete(todo.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TodoList;
