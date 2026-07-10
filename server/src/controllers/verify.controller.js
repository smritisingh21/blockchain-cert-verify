const { generateHash } = require("../services/hash.service");
const contract = require("../blockchain/blockchain");

exports.verifyCertificate = async (req, res) => {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file?.originalname);

    try {

        if (!req.file) {
              return res.status(400).json({
                success: false,
                message: "Certificate PDF is required."

            });

        }

        const { certificateId } = req.body;

        // Generate uploaded certificate hash
        const uploadedHash = generateHash(req.file.path);

        // Fetch stored hash from blockchain
        const blockchainHash = await contract.getCertificateHash(
            certificateId
        );

        const valid = uploadedHash === blockchainHash;

        return res.status(200).json({

            success: true,
            valid,
            uploadedHash,
            blockchainHash

        });

    }

    catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};