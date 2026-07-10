import { useState } from "react";
import toast from "react-hot-toast";

import Input from "../ui/Input";
import Button from "../ui/Button";
import Loader from "../ui/Loader";

import FileUpload from "../layout/FileUpload";
import VerificationCard from "../cards/VerificationCard";

import api from "../../services/api";

function VerifyForm() {

    const [certificateId, setCertificateId] = useState("");

    const [file, setFile] = useState(null);

    const [loading, setLoading] = useState(false);

    const [result, setResult] = useState(null);

    async function handleSubmit(e) {

        e.preventDefault();

        if (!file) {

            return toast.error("Please upload a certificate PDF.");

        }

        try {

            setLoading(true);

            const data = new FormData();

            data.append("certificateId", certificateId);

            data.append("certificate", file);

            const response = await api.post(

                "/certificate/verify",

                data

            );

            setResult(response.data);

            toast.success("Verification Complete");

        }

        catch (error) {

            console.log(error);

            toast.error(

                error.response?.data?.message ||

                "Verification Failed"

            );

        }

        finally {

            setLoading(false);

        }

    }

    if (loading) {

        return <Loader />;

    }

    return (

        <>

            <form

                onSubmit={handleSubmit}

                className="space-y-6"

            >

                <Input

                    label="Certificate ID"

                    value={certificateId}

                    onChange={(e) =>

                        setCertificateId(e.target.value)

                    }

                    required

                />

                <FileUpload

                    file={file}

                    setFile={setFile}

                />

                <Button

                    type="submit"

                    className="w-full"

                >

                    Verify Certificate

                </Button>

            </form>

            {

                result &&

                <VerificationCard

                    result={result}

                />

            }

        </>

    );

}

export default VerifyForm;