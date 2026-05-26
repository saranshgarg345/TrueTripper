const User = require("../models/user.js");

module.exports.renderSignupForm = (req,res) => {
    res.render("users/signup.ejs");
};

module.exports.signUp = async (req,res,next) => {
    try {
        let {username,email,password} = req.body;
        const newUser= new User({email,username});
        const registeredUser = await User.register(newUser,password);
        console.log(registeredUser);
        req.logIn(registeredUser,(err) => {
            if(err) {
                return next(err);
            }
            req.flash("success","Welcome to TrueTrippers");
            res.redirect("/listings");
        });
    }
    catch(err) {
        req.flash("error",err.message);
        res.redirect("/signup");
    }
    
};

module.exports.renderLoginForm = (req,res) => {
    res.render("users/login.ejs");
};

module.exports.LogIn = async (req,res) => {
    req.flash("success", "Welcome Back to TrueTrippers!");
    let redirectUrl = res.locals.redirectUrl || "/listings" ;
    res.redirect(redirectUrl);
};

module.exports.logOut = (req,res,next) => {
    req.logOut((err) => {
        if(err) {
            return next(err);
        }
        req.flash("success","You're successfully logged out.");
        res.redirect("/listings");
    });
};