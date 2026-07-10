require("dotenv").config();

const contract = require("./blockchain/blockchain");

async function main() {

    try {

        // const tx = await contract.issueCertificate(
        //     "CERT100",
        //     "HASH100"
        // );

        // console.log("Transaction:", tx.hash);

        // await tx.wait();

        // console.log("Stored successfully!");

        const hash = await contract.getCertificateHash("CERT100");

        console.log("Retrieved:", hash);

    } catch (err) {

        console.error(err);

    }

}

main();