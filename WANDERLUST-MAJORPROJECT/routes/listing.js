const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const ListingController = require("../controllers/listings.js");
const multer = require("multer");
const {storage}=require("../cloudConfig.js");
const upload = multer({storage});


router
  .route("/")
  // Index Route
  .get(wrapAsync(ListingController.index))
  // Create Route
  .post(
    isLoggedIn,
    
    upload.single("listing[image]"),validateListing,
    wrapAsync(ListingController.createListing)
 );
  

// New Route
router
  .route("/new")
  .get(isLoggedIn, ListingController.renderNewForm);

router
  .route("/:id")
  // Show Route
  .get(wrapAsync(ListingController.showListing))
  // Update Route
  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(ListingController.updateListing)
  )
  // Delete Route
  .delete(
    isLoggedIn,
    isOwner,
    wrapAsync(ListingController.destroyListing)
  );

// Edit Route
router
  .route("/:id/edit")
  .get(
    isLoggedIn,
    isOwner,
    wrapAsync(ListingController.renderEditForm)
  );

module.exports = router;