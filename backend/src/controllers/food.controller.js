const FoodItemModel = require("../models/food_item.model");

async function createFoodItem(req, res){ 

    console.log(req.foodPartner); // to verify food partner is coming from middleware
    console.log(req.file); // to verify video file is coming from multer
    res.send("food item created")
}

module.exports = {
    createFoodItem

}
