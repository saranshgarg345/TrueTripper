const Listing = require("../models/listing.js");
const axios = require("axios");

module.exports.index = async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
};

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id).populate({path:"reviews",populate:{path:"author"},}).populate("owner");
  if(!listing) {
    req.flash("error", "Listing you requested for does not exist");
    res.redirect("/listings");
  }
  res.render("listings/show.ejs", { listing });
};

module.exports.renderCreateForm = async (req, res) => {
  const newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;

  // Handle image upload
  if (req.file) {
    let url = req.file.path;
    let filename = req.file.filename;
    newListing.image = { url, filename };
  }

  // Geocode location
  try {
    const apiKey = process.env.MAP_API_KEY;
    const locationText = req.body.listing.location;
    const geocodeUrl = `https://api.maptiler.com/geocoding/${encodeURIComponent(locationText)}.json?key=${apiKey}`;
    
    const geoRes = await axios.get(geocodeUrl);
    const geoData = geoRes.data;

    if (geoData.features && geoData.features.length > 0) {
      const [lng, lat] = geoData.features[0].geometry.coordinates;
      newListing.geometry = { type: "Point", coordinates: [lng, lat] };
    } else {
      console.warn("Geocoding failed, using default coordinates.");
      newListing.geometry = { type: "Point", coordinates: [77.2090, 28.6139] }; // Default: New Delhi
    }
  } catch (err) {
    console.error("Error fetching geocoding data:", err.message);
    newListing.geometry = { type: "Point", coordinates: [77.2090, 28.6139] };
  }

  await newListing.save();
  req.flash("success", "New Listing Created!");
  res.redirect("/listings");
};

module.exports.editListing = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  if(!listing) {
    req.flash("error", "Listing you requested for does not exist");
    res.redirect("/listings");
  }
  let originalImageUrl = listing.image.url;
  originalImageUrl = originalImageUrl.replace("/upload","/upload/w_256");
  res.render("listings/edit.ejs", { listing, originalImageUrl });
};

module.exports.updateListing = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
  if(typeof req.file !== "undefined" ) {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = {url,filename};
    await listing.save();
  }
  
  req.flash("success", "Listing Updates Successfully!");
  res.redirect('/listings');
};

module.exports.deleteListing = async (req, res) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  console.log(deletedListing);
  req.flash("success", "Listing Deleted Successfully!");
  res.redirect("/listings");
};

