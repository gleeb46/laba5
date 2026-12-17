const { useState } = React;

function Task(props) {
    return (
        <li className="task">
            <label className={props.task.completed ? 'completed' : ''}>
                <input
                    type="checkbox"
                    checked={props.task.completed}
                    onChange={() => props.onToggle(props.task.id)}
                />
                {props.task.text}
            </label>
            <button onClick={() => props.onDelete(props.task.id)}>Удалить</button>
        </li>
    );
}

function AddTaskForm(props) {
    const [text, setText] = useState('');

    function handleSubmit(event) {
        event.preventDefault();
        props.onAdd(text);
        setText('');
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Новая задача"
                value={text}
                onChange={(event) => setText(event.target.value)}
            />
            <button type="submit">Добавить</button>
        </form>
    );
}

function TaskList() {
    const [tasks, setTasks] = useState([]);

    function addTask(text) {
        if (text.trim() === '') {
            return;
        }

        const newTask = {
            id: Date.now(),
            text: text.trim(),
            completed: false
        };

        setTasks([...tasks, newTask]);
    }

    function deleteTask(id) {
        setTasks(tasks.filter((task) => task.id !== id));
    }

    function toggleTask(id) {
        setTasks(tasks.map((task) => {
            if (task.id === id) {
                return { ...task, completed: !task.completed };
            }
            return task;
        }));
    }

    return (
        <main>
            <h1>Мои задачи</h1>
            <AddTaskForm onAdd={addTask} />
            <ul>
                {tasks.map((task) => (
                    <Task
                        key={task.id}
                        task={task}
                        onDelete={deleteTask}
                        onToggle={toggleTask}
                    />
                ))}
            </ul>
        </main>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(<TaskList />);
