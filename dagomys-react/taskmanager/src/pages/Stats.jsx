import { useState } from "react";
import { useTasks } from "../context/TaskContext";

function Stats() {
    const { tasks } = useTasks();
    const completedTasks = tasks.filter((task) => task.completed).length;
    const totalTasks = tasks.length;
    const activeTasks = totalTasks - completedTasks;
    const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

    return (
        <main className="container">
        <div className="stats">
            <h1>Статистика</h1>
            <div><h2>{completedTasks}</h2><p>Завершенные задачи</p></div>
            <div><h2>{totalTasks}</h2><p>Всего задач</p></div>
            <div><h2>{activeTasks}</h2><p>Активных задач</p></div>
            <div><h2>{completionRate.toFixed(2)}%</h2><p>Процент завершения</p></div>
        </div></main>
    );
}

export default Stats;