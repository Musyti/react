import TaskItem from './TaskItem';
import { useTasks } from '../context/TaskContext';

function TaskList({ tasks }) {
    const { deleteTask, toggleTask, updateTask } = useTasks();

    if (tasks.length === 0) {
        return <p className="no-tasks">Нет задач для отображения</p>;
    }
    return (
        <ul className="task-list">
            {tasks.map((task) => (
                <TaskItem key={task.id} task={task} />
            ))}
        </ul>
    );
}

export default TaskList;