const fs = require("fs");
const crypto = require("crypto");

function generateHash(filePath) {

    const fileBuffer = fs.readFileSync(filePath);

    const hash = crypto
        .createHash("sha256")
        .update(fileBuffer)
        .digest("hex");

    return hash;

}

module.exports = {
    generateHash
};