const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../../models/User');

//register
const registerUser = async (req, res) => {
  const { userName, email, password } = req.body;

  try {
    const checkUser = await User.findOne({ email });
    if (checkUser)
      return res.json({
        success: false,
        message: "User Already exists with the same email! Please try again",
      });

    const hashPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      userName,
      email,
      password: hashPassword,
    });

    await newUser.save();
    res.status(200).json({
      success: true,
      message: "Registration successful",
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occured",
    });
  }
};

//register route
/*const register = (req, res) => {
    const { username, email, password } = req.body;
    try {

        const hashedPassword = await bcrypt.hash(password, 12);        
        const newUser = new User({
            username,
            email,
            password: hashedPassword
        });
        await newUser.save();
        return res.status(201).json({ message: 'User registered successfully', user: { username, email } });

        if (!username || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }
    } catch (error) {    
        return res.status(500).json({ message: 'Server error', error: error.message });
    }
    // Here you would typically add code to save the user to your database
    // For demonstration, we'll just return a success message

    //res.status(201).json({ message: 'User registered successfully', user: { username, email      } });
};*/


//register route
const loginUser = (req, res) => {
    const { username, email, password } = req.body;
    try {
        if (!username || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }
    }catch (error) {    
        return res.status(500).json({ message: 'Server error', error: error.message });
    }
    // Here you would typically add code to save the user to your database
    // For demonstration, we'll just return a success message

    res.status(201).json({ message: 'User registered successfully', user: { username, email      } });
}   

module.exports = { registerUser, loginUser};