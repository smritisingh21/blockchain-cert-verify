import {

    CircleCheck,

    CircleX

} from "lucide-react";

function VerificationCard({

    result

}){

    const success=result.valid;

    return(

        <div className="mt-10 bg-slate-900 rounded-3xl border border-slate-800 p-8">

            <div className="flex items-center gap-4">

                {

                    success ?

                    <CircleCheck

                        size={35}

                        className="text-green-500"

                    />

                    :

                    <CircleX

                        size={35}

                        className="text-red-500"

                    />

                }

                <h2 className="text-3xl font-bold">

                    {

                        success ?

                        "Certificate Verified"

                        :

                        "Certificate Invalid"

                    }

                </h2>

            </div>

            <div className="space-y-6 mt-8">

                <Row

                    title="Uploaded Hash"

                    value={result.uploadedHash}

                />

                <Row

                    title="Blockchain Hash"

                    value={result.blockchainHash}

                />

            </div>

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

            <p className="break-all font-mono text-sm">

                {value}

            </p>

        </div>

    );

}

export default VerificationCard;