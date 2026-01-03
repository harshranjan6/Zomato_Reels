const express = require("express");
const authController = require("../controllers/auth.controllers");

const router = express.Router();

// USER AUTH APIs
router.post("/user/register", authController.registerUser);
router.post("/user/login", authController.LoginUser);
router.post("/user/logout", authController.LogoutUser);

// FOOD PARTNER AUTH APIs
router.post("/food-partner/register", authController.registerFoodPartner);
router.post("/food-partner/login", authController.LoginfoodPartner);
router.post("/food-partner/logout", authController.LogoutFoodPartner);

module.exports = router;
