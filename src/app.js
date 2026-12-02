const express = require('express');
const authRoutes = require('./routes/auth.routes');

const app = express();

console.log('APP.JS LOADED');
console.log('AUTH ROUTES:', typeof authRoutes);

app.use(express.json());

app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.send('Main app is working!');
});

module.exports = app;