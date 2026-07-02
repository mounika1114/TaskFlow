
import React, { useState, useEffect } from 'react';
import Taskform from './Components/Taskform';
import Tasklist from './Components/Tasklist';
import ProgressTracker from './Components/ProgressTracker';

export default function App() {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (task) => {
        setTasks([...tasks, task]);
    };

    const updateTask = (updatedTask, index) => {
        const newTasks = [...tasks];
        newTasks[index] = updatedTask;
        setTasks(newTasks);
    };

    const deleteTask = (index) => {
        setTasks(tasks.filter((_, i) => i !== index));
    };

    const clearTasks = () => {
        setTasks([]);
    };
    return (
        <div id="root-container">
            <h1>Task Flow</h1>
            <h4><i>The Friendly Task Manager</i></h4>

            <Taskform addTask={addTask} />

            <Tasklist
                tasks={tasks}
                updateTask={updateTask}
                deleteTask={deleteTask}
            />

            <ProgressTracker tasks={tasks} />

            {tasks.length > 0 && (
                <button onClick={clearTasks} className="clear-btn">
                    Clear All Tasks
                </button>
            )}
        </div>
    );
}
