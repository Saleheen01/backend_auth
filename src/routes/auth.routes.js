const express = require('express');
const authController = require('../controllers/auth.controller');

const router = express.Router();



router.get('/test', (req, res) => {
    res.status(200).send('Auth router is working!');
});

router.post('/register', authController.registerUser)

module.exports = router;

/*
    const express = require('express');
const { registerUser } = require('../controllers/auth.controller');

const router = express.Router();

router.post('/register', registerUser);

module.exports = router;

*/