const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload.middleware");
const verifyController = require("../controllers/verify.controller");
router.post(

    "/verify",

    upload.single("certificate"),

    verifyController.verifyCertificate

);

module.exports = router;