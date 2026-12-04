const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');

async function registerUser(req, res) {

    const { username, email, password } = req.body;

    const isuserExist = await userModel.findOne({ 
        email 
    });

    if (isuserExist) {
        return res.status(409).json({ 
            message: 'User already exists'
        });
    }

    const newUser =await userModel.create({ 
        username, email, password 
    });



    const token = jwt.sign({
    
        id: newUser._id,},
        process.env.JWT_SECRET,

    );
    
    res.cookie('Token', token);

    res.status(201).json({ 
        message: 'User registered successfully',
        user: newUser,
        
    });


}

module.exports = { registerUser };