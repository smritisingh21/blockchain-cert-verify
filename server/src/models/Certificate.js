const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema(

    {

        studentName: {
            type: String,
            required: true
        },

        certificateId: {
            type: String,
            required: true,
            unique: true
        },

        course: {
            type: String,
            required: true
        },

        issueDate: {
            type: Date,
            required: true
        },

        filePath: {
            type: String,
            required: true
        },

        hash: {
            type: String,
            required: true
        },

        blockchainTransactionHash: {
            type: String,
            default: null
        }

    },

    {
        timestamps: true
    }

);

module.exports = mongoose.model(
    "Certificate",
    certificateSchema
);