import {

    CircleCheck,

    CircleX

} from "lucide-react";

function CertificateCard({

    result

}){

    const success=result.valid;

    return(

        <div

            className="mt-10 rounded-2xl bg-slate-900 border border-slate-700 p-8"

        >

            <div className="flex items-center gap-3">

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

                <h2 className="text-2xl font-bold">

                    {

                        success ?

                        "Certificate Verified"

                        :

                        "Certificate Invalid"

                    }

                </h2>

            </div>

            <div className="mt-8 space-y-4">

                <Info

                    title="Uploaded Hash"

                    value={result.uploadedHash}

                />

                <Info

                    title="Blockchain Hash"

                    value={result.blockchainHash}

                />

            </div>

        </div>

    );

}

function Info({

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

export default CertificateCard;