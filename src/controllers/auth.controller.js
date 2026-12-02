const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');


console.log('Imported userModel:', userModel);
console.log('Create method:', typeof userModel.create);
console.log('Resolved model path:', require.resolve('../models/user.model'));
console.log('Imported model:', userModel);
console.log('Model type:', typeof userModel);
console.log('Create method:', typeof userModel.create);


async function registerUser(req, res) {
    const { username, email, password } = req.body;

    const newUser =await userModel.create({ 
        username, email, password 

    });

    const token = jwt.sign({
    
        id: newUser._id,},
        process.env.JWT_SECRET,

    );
    
    res.status(201).json({ 
        message: 'User registered successfully',
        user: newUser,
        token
    });
}

module.exports = { registerUser };