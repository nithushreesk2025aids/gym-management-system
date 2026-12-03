
const express = require("express")
const router = express.Router();

const {getuserbyId} = require("../controller/userController")
const authmiddleware = require("../middleware/authmiddleware");

router.get("/getuserbyid",
    authmiddleware,
    getuserbyId
);

module.exports = router;
