import VerifyForm from "../components/forms/VerifyForm";

function VerifyCertificate() {

    return (

        <div className="max-w-3xl mx-auto">

            <h1 className="text-4xl font-bold">

                Verify Certificate

            </h1>

            <p className="text-slate-400 mt-3">

                Upload a certificate to verify its
                authenticity using blockchain.

            </p>

            <div className="mt-10">

                <VerifyForm />

            </div>

        </div>

    );

}

export default VerifyCertificate;