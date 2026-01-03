const foodpartnerModel = require("../models/foodpartner.model");
const jwt = require("jsonwebtoken");

async function authFoodPartnerMiddleware(req, res, next){

    // const token = req.cookies.token;
    try{
    let token = null;
    
    if(req.cookies?.token){
        token = req.cookies.token;
    }else if (req.headers.authorization?.startsWith("Bearer ")){
        token = req.headers.authorization.split(" ")[1];
    }
    
    if(!token){
       return res.status(401).json({
            message: "Invalid Token"
        })
    }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const foodPartner = await foodpartnerModel.findById(decoded.id);
        if(!foodPartner){
            return res.status(401).json({
                message: "Invalid Token"
            })
        }
        req.foodPartner = foodPartner;
        next();

    }catch(err){
        return res.status(401).json({
            message: "Invalid Token"
        })
    }
}

module.exports = {
    authFoodPartnerMiddleware
}