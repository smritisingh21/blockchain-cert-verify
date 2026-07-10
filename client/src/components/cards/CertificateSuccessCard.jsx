import {

    CircleCheck,

    ExternalLink

} from "lucide-react";

function CertificateSuccessCard({

    certificate

}){

    return(

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

            <div className="flex items-center gap-3">

                <CircleCheck

                    className="text-green-500"

                    size={35}

                />

                <h2 className="text-2xl font-bold">

                    Certificate Issued Successfully

                </h2>

            </div>

            <div className="mt-8 space-y-5">

                <Row

                    title="Student"

                    value={certificate.studentName}

                />

                <Row

                    title="Certificate ID"

                    value={certificate.certificateId}

                />

                <Row

                    title="Course"

                    value={certificate.course}

                />

                <Row

                    title="Blockchain Transaction"

                    value={certificate.blockchainTransactionHash}

                />

            </div>

            <a

                target="_blank"

                href={`https://sepolia.etherscan.io/tx/${certificate.blockchainTransactionHash}`}

                className="mt-8 inline-flex items-center gap-2 text-blue-400"

            >

                View on Sepolia Explorer

                <ExternalLink size={18}/>

            </a>

        </div>

    );

}

function Row({

    title,

    value

}){

    return(

        <div>

            <p className="text-slate-400">

                {title}

            </p>

            <p className="break-all">

                {value}

            </p>

        </div>

    );

}

export default CertificateSuccessCard;