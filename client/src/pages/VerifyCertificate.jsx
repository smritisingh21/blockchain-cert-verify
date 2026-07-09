import { useState } from "react";
import api from "../services/api";

function VerifyCertificate() {

    const [file, setFile] = useState(null);
    const [result, setResult] = useState(null);

    async function handleVerify(event) {

        event.preventDefault();

        const data = new FormData();

        data.append("certificate", file);

        try {

            const response = await api.post(
                "/verify",
                data,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            setResult(response.data);

        } catch (error) {

            console.error(error);

        }

    }

    return (

        <div className="p-10">

            <h1 className="text-4xl font-bold mb-8">
                Verify Certificate
            </h1>

            <form
                onSubmit={handleVerify}
                className="flex flex-col gap-5 max-w-xl"
            >

                <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => setFile(e.target.files[0])}
                />

                <button
                    className="bg-green-600 text-white p-3 rounded"
                >
                    Verify Certificate
                </button>

            </form>

            {result && (

                <div className="mt-10 border p-5 rounded">

                    <h2 className="text-2xl font-bold">

                        {result.status}

                    </h2>

                </div>

            )}

        </div>

    );

}

export default VerifyCertificate;