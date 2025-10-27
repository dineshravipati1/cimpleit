import React, { useState } from 'react';
import axios from 'axios';

const TaskForm = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim()) return alert('Please enter a title.');

        await axios.post('http://localhost:5000/api/tasks', { title, description });
        setTitle('');
        setDescription('');

        // Refresh page to show new task
        window.location.reload();
    };

    return (
        <div>
            <h2>Add New Task</h2>
            <form onSubmit={handleSubmit}>
                <label>Title:</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                /><br /><br />

                <label>Description:</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                /><br /><br />

                <button type="submit">Add Task</button>
            </form>
        </div>
    );
};

export default TaskForm;
//i modifed like same as server.js just for fun