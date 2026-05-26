const express=require("express");
const router=express.Router();
const User = require("../models/user.js");
const passport = require("passport");
const passportLocalMongoose = require("passport-local-mongoose");
const {saveRedirectUrl} = require("../middleware.js");
const userController = require("../controllers/user.js");

router
    .route("/signup")
    .get(userController.renderSignupForm)
    .post(userController.signUp);

router
    .route("/login")
    .get(userController.renderLoginForm)
    .post(saveRedirectUrl, passport.authenticate("local",{failureRedirect :"/login",failureFlash:true}) ,userController.LogIn);

router.get("/logout",userController.logOut);

module.exports = router;
