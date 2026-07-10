const Certificate = require("../models/Certificate");
const { generateHash } = require("../services/hash.service");
const contract = require("../blockchain/blockchain");

exports.issueCertificate = async (req, res) => {

    try {

        if (!req.file) {

            return res.status(400).json({

                success: false,
                message: "Certificate PDF is required."

            });

        }

        const {

            studentName,
            certificateId,
            course,
            issueDate

        } = req.body;

        // Generate SHA-256 hash of uploaded PDF
        const hash = generateHash(req.file.path);

        // Store hash on Ethereum
        const tx = await contract.issueCertificate(

            certificateId,
            hash

        );

        console.log("Blockchain Transaction:", tx.hash);

        // Wait for the transaction to be mined
        const receipt = await tx.wait();

        // Save certificate metadata in MongoDB
        const certificate = await Certificate.create({

            studentName,

            certificateId,

            course,

            issueDate,

            filePath: req.file.path,

            hash,

            blockchainTransactionHash: receipt.hash

        });

        return res.status(201).json({

            success: true,

            message: "Certificate Issued Successfully",

            certificate

        });

    }

    catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};