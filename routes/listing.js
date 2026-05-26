const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const {isLoggedIn} = require("../middleware.js");
const {isOwner} = require("../middleware.js");
const listingController = require("../controllers/listing.js");
const multer  = require('multer');
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });


router
    .route("/")
    .get(listingController.index) // index route
    .post(isLoggedIn, upload.single("listing[image]"),listingController.renderCreateForm); // create route

//New Route
router.get("/new", isLoggedIn,listingController.renderNewForm);

router
    .route("/:id")
    .get(listingController.showListing) // show route
    .put(isLoggedIn,isOwner,upload.single("listing[image]"), listingController.updateListing) // update route
    .delete(isLoggedIn,isOwner,listingController.deleteListing); // delete route

//Edit Route
router.get("/:id/edit",isLoggedIn,isOwner, listingController.editListing);

module.exports= router;