const express = require('express');
const app = express();
app.use(express.json());

const users = []; 

// ADDED THIS: A tracker to log every incoming request
app.use((req, res, next) => {
    console.log(`[BACKEND] Received a ${req.method} request for: ${req.url}`);
    next();
});

// Registration Route
app.post(['/api/register', '/register'], (req, res) => {
    const { username, password } = req.body;
    users.push({ username, password });
    console.log(`[BACKEND] Success! Registered user: ${username}`);
    res.json({ message: 'User registered successfully in the Backend!' });
});

// Login Route
app.post(['/api/login', '/login'], (req, res) => {
    const { username, password } = req.body;
    const userExists = users.find(u => u.username === username && u.password === password);
    
    if (userExists) {
        console.log(`[BACKEND] Success! Logged in user: ${username}`);
        res.json({ message: 'Login successful! Welcome to the Home Page.' });
    } else {
        console.log(`[BACKEND] Failed login attempt for: ${username}`);
        res.status(401).json({ message: 'Invalid credentials' });
    }
});

app.listen(5000, () => console.log('Hidden Backend running on port 5000'));