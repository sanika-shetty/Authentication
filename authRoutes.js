const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const role = require("../middleware/roleMiddleware");


// PROFILE ROUTE
router.get("/profile", auth, (req, res) => {

    res.json({
        message: "Protected Profile",
        user: req.user
    });

});


// ADMIN ROUTE
router.get(
    "/all-users",
    auth,
    role("admin"),

    (req, res) => {

        res.json({
            message: "Admin Access"
        });

});

module.exports = router;