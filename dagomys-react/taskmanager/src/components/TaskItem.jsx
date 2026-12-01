import { useState } from 'react';
import { useTasks } from '../context/TaskContext';

function TaskItem({ task }) {
    const { deleteTask, toggleTask, updateTask } = useTasks();

    const [isEditing, setIsEditing] = useState(false);
    const [newTitle, setNewTitle] = useState(task.title);

    function handleEdit() {
        setIsEditing(true);
    }
    function handleSave() {
        if (newTitle.trim() === '') return;
        updateTask(task.id, newTitle);
        setIsEditing(false);
    }
    return (
        <div className="task-item">
            <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} />
            {isEditing ? (
                <>
                    <input type="text" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
                    <button onClick={handleSave}>Сохранить</button>
                    <button onClick={() => setIsEditing(false)}>Отмена</button>
                </>
            ) : (  
                <>
                <div className={`task-title ${task.completed ? 'completed' : ''}`}>
                    {task.title} <small className='task-priority'>{task.priority}</small></div>
                <button onClick={handleEdit}>Редактировать</button>
                <button onClick={() => deleteTask(task.id)}>Удалить</button>
                </>
        )
    }
        </div>
    )
}

export default TaskItem;