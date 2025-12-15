const User = require('../models/user');
const { comparePassword, hashPassword } = require('../services/hashService');
const { generateToken } = require('../services/jwtService');

//register new user
exports.register = async (req,res) => {
try {
    const { name, email, password } = req.body;

    // step 1: check user already exists
    const existingUser = await User.findOne({ email });

    if(existingUser){ return res.status(400).json({ message:"user already exists." }) }

    // step 2: hash password using hashService

    const hashedPassword = await hashPassword(password);

    // step 3: save user to the database
    const user = new User({ name, email, password:hashedPassword });
    await user.save();

    //step 4: send success message
    res.status(201).json({ message: "User Registered Successfully. "});
} catch (error) {
    res.status(500).json({ error : error.message});
}
}

//login user
exports.login = async (req,res) => {
    try {

        const { email,password } = req.body;

        // step 1: find user by email
        const user = await User.findOne({ email });

        if(!user){ return res.status(400).json({ message : "Invalid email or password "})}

        // step 2 : compare password to the hashpassword
        
        const isMatch = await comparePassword(password,user.password);

        if(!isMatch){ return res.status(400).json({ message : "Invalid email or password" })}

        // step 3: generate jwt using jwt token

        const token = generateToken(({id:user._id, email:user.email}));

        // stepm 4: send json token with message

        res.json({ message : "Login Successfully", token})

    } catch (error) {
        res.status(500).json({ error: err.message })
    }
};

// protected profile route
exports.profile = (req,res) => {
  // req.user is set by auth middleware after token verification
  res.json({
    message:"welcome to user profile",
    user:req.user,
  });
};



