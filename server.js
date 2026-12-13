const express = require('express');
const db = require('./db');

const app = express();

app.use(express.json());

// GET: Retrieve all students
app.get('/students', async (req, res) => {
    try {
        const students = await db('students');

        res.status(200).json({
            success: true,
            students: students
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            success: false,
            error: 'Failed to retrieve students'
        });
    }
});

// POST: Add a new student
app.post('/students', async (req, res) => {
    try {
        const { name, age, email } = req.body;

        if (!name || !age || !email) {
            return res.status(400).json({
                success: false,
                error: 'Name, age and email are required'
            });
        }

        const [id] = await db('students').insert({
            name: name,
            age: age,
            email: email
        });

        res.status(201).json({
            success: true,
            message: 'Student added successfully',
            id: id
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            success: false,
            error: 'Failed to add student'
        });
    }
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});