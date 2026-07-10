import UploadForm from "../components/forms/UploadForm";

function UploadCertificate() {

    return (

        <div className="max-w-3xl mx-auto">

            <h1 className="text-4xl font-bold">

                Issue Certificate

            </h1>

            <p className="text-slate-400 mt-3">

                Upload a certificate and permanently
                register its SHA-256 hash on Ethereum.

            </p>

            <div className="mt-10">

                <UploadForm />

            </div>

        </div>

    );

}

export default UploadCertificate;