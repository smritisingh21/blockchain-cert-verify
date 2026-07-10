const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload.middleware");
const certificateController = require("../controllers/certificate.controller");

router.post( "/issue", upload.single("certificate"), certificateController.issueCertificate);

module.exports = router;