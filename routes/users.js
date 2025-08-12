const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl} = require("../middleware.js");

const userController = require("../controller/users.js");

router
    .route("/signup")
    .get(userController.renderSignup)
    .post(wrapAsync(userController.signup));

router
    // Login Logic
    .route("/login")
    .get(userController.renderLogin)
    .post(
    saveRedirectUrl, 
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true,
    }),
    userController.login
);

//LogOut logic
router.get("/logout",userController.logout);

module.exports = router;