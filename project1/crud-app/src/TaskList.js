import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TaskList = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingTask, setEditingTask] = useState(null);
    const [updatedTitle, setUpdatedTitle] = useState('');
    const [updatedDescription, setUpdatedDescription] = useState('');

    const fetchTasks = async () => {
        const res = await axios.get('http://localhost:5000/api/tasks');
        setTasks(res.data);
        setLoading(false);
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const deleteTask = async (id) => {
        await axios.delete(`http://localhost:5000/api/tasks/${id}`);
        fetchTasks();
    };

    const startEditing = (task) => {
        setEditingTask(task.id);
        setUpdatedTitle(task.title);
        setUpdatedDescription(task.description);
    };

    const cancelEditing = () => {
        setEditingTask(null);
        setUpdatedTitle('');
        setUpdatedDescription('');
    };

    const updateTask = async (id) => {
        await axios.put(`http://localhost:5000/api/tasks/${id}`, {
            title: updatedTitle,
            description: updatedDescription,
        });
        cancelEditing();
        fetchTasks();
    };

    if (loading) return <p>Loading...</p>;

    return (
        <div>
            <h2>Task List</h2>
            <ul>
                {tasks.map((task) => (
                    <li key={task.id} style={{ marginBottom: '10px' }}>
                        {editingTask === task.id ? (
                            <>
                                <input
                                    type="text"
                                    value={updatedTitle}
                                    onChange={(e) => setUpdatedTitle(e.target.value)}
                                    placeholder="New title"
                                /><br />
                                <textarea
                                    value={updatedDescription}
                                    onChange={(e) => setUpdatedDescription(e.target.value)}
                                    placeholder="New description"
                                /><br />
                                <button onClick={() => updateTask(task.id)}>Save</button>
                                <button onClick={cancelEditing} style={{ marginLeft: '5px' }}>
                                    Cancel
                                </button>
                            </>
                        ) : (
                            <>
                                <strong>{task.title}</strong> — {task.description}
                                <button
                                    style={{ marginLeft: '10px' }}
                                    onClick={() => startEditing(task)}
                                >
                                    Edit
                                </button>
                                <button
                                    style={{ marginLeft: '5px' }}
                                    onClick={() => deleteTask(task.id)}
                                >
                                    Delete
                                </button>
                            </>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TaskList;
