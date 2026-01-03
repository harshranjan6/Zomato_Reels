const userModel = require("../models/user.model");
const foodpartnerModel = require("../models/foodpartner.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// REGISTER USER
async function registerUser(req, res){
 
    const{fullName, email, password} = req.body;

    const isUserAlreadyExists = await userModel.findOne({email});

    if(isUserAlreadyExists){
        return res.status(400).json({
            message: "User already exists"
        })
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        fullName,
        email,
        password: hashedPassword
    })

    const token = jwt.sign({
        id: user._id,
    }, process.env.JWT_SECRET)

    res.cookie ("token", token)

    res.status(201).json({
        message: "User registered succesffully",
        user:{
            _id: user._id,
            email: user.email,
            fullName: user.fullName
        }
    })
}

// LOGIN USER
async function LoginUser(req, res){

    const{email, password} = req.body;
    const user = await userModel.findOne({email});

    if(!user){
        return res.status(400).json({
            message: "Invalid credentials"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if(!isPasswordValid){
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }
    const token = jwt.sign({
        id: user._id,
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(200).json({
        message: "User logged in successfully",
        user:{
            _id: user._id,
            email: user.email,
            fullName: user.fullName
        }
    })

}

// LOGOUT USER
async function LogoutUser(req, res){
    res.clearCookie("token");
    res.status(200).json({
        message: "User logged out successfully"
    });
}

//REGISTER FOOD PARTNER
async function registerFoodPartner(req, res){
    
    const {name, email, password} = req.body;
    const isFoodPartnerAlreadyExists = await foodpartnerModel.findOne({email});
    if(isFoodPartnerAlreadyExists){
        return res.status(400).json({
            message: "Food Partner already exists"
        })
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const foodpartner = await foodpartnerModel.create({
        name,
        email,
        password: hashedPassword
    })

    const token = jwt.sign({
        id: foodpartner._id,
    }, process.env.JWT_SECRET)

    res.cookie("token", token)
    res.status(201).json({
        message: "Food Partner registered successfully",
        foodpartner:{
            _id: foodpartner._id,
            email: foodpartner.email,
            name: foodpartner.name
        }
    })

}

//LOGIN FOOD PARTNER
async function LoginfoodPartner(req, res){
    const {email, password} = req.body;
    const foodpartner = await foodpartnerModel.findOne({email});

    if(!foodpartner){
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }
    const isPasswordValid = await bcrypt.compare(password, foodpartner.password);
    if(!isPasswordValid){
        res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const token = jwt.sign({
        id: foodpartner._id, 
    }, process.env.JWT_SECRET);
    res.cookie("token", token);

    res.status(200).json({
        message: "Food Partner logged in successfully",
        foodpartner:{
            _id: foodpartner._id,
            email: foodpartner.email,
            name: foodpartner.name
        }
    })
   
}

// LOGOUT FOOD PARTNER
function LogoutFoodPartner(req, res){
    res.clearCookie("token");
    res.status(200).json({
        message: "Food Partner logged out successfully"
    })
}


module.exports = {
    registerUser,
    LoginUser,
    LogoutUser,
    registerFoodPartner,
    LoginfoodPartner,
    LogoutFoodPartner
}