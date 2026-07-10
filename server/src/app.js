const express = require("express");
const cors = require("cors");

const certificateRoutes = require("./routes/certificate.routes");
const verifyRoutes = require("./routes/verify.routes");

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/v1/certificate", certificateRoutes);
app.use("/api/v1/certificate", verifyRoutes);

app.get("/", (req, res) => {

    res.json({
        message: "Certificate Verification API Running"
    });

});

module.exports = app;