function TodoApp() {
    const [todos, setTodos] = React.useState([]);
    const [text, setText] = React.useState('');
    const [filter, setFilter] = React.useState('all');

    const addTodo = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        setTodos([...todos, { id: Date.now(), text, done: false }]);
        setText('');
    };

    const toggleTodo = (id) =>
        setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));

    const deleteTodo = (id) =>
        setTodos(todos.filter(t => t.id !== id));

    const clearCompleted = () =>
        setTodos(todos.filter(t => !t.done));

    const clearAll = () =>
        setTodos([]);

    const visibleTodos = todos.filter(t => {
        if (filter === 'active') return !t.done;
        if (filter === 'completed') return t.done;
        return true;
    });

    return (
        <div>
            <h1>Todo App</h1>

            <form onSubmit={addTodo}>
                <input value={text} onChange={(e) => setText(e.target.value)} />
                <button>Add</button>
            </form>

            <button onClick={() => setFilter('all')}>All</button>
            <button onClick={() => setFilter('active')}>Active</button>
            <button onClick={() => setFilter('completed')}>Completed</button>

            <ul>
                {visibleTodos.map(todo => (
                    <li key={todo.id}>
                        <input type="checkbox" checked={todo.done} onChange={() => toggleTodo(todo.id)} />
                        {todo.text}
                        <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                    </li>
                ))}
            </ul>

            <button onClick={clearCompleted}>Clear completed</button>
            <button onClick={clearAll}>Clear all</button>
        </div>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(<TodoApp />);
