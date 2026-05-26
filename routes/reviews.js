const express=require("express");
const router=express.Router({mergeParams: true});
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const {isLoggedIn} = require("../middleware.js");
const {isReviewAuthor} = require("../middleware.js");
const reviewController = require("../controllers/reviews.js");

// Reviews Route

router.post("/",isLoggedIn,reviewController.createReview);

//delete review Route

router.delete("/:reviewId",isLoggedIn,isReviewAuthor,reviewController.deleteReview);

module.exports = router;