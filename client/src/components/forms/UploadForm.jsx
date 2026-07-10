import { useState } from "react";
import toast from "react-hot-toast";

import Input from "../ui/Input";
import Button from "../ui/Button";
import Loader from "../ui/Loader";

import FileUpload from "../layout/FileUpload";
import CertificateSuccessCard from "../cards/CertificateSuccessCard";

import api from "../../services/api";

function UploadForm() {

    const [loading, setLoading] = useState(false);

    const [certificate, setCertificate] = useState(null);

    const [file, setFile] = useState(null);

    const [formData, setFormData] = useState({

        studentName: "",

        certificateId: "",

        course: "",

        issueDate: ""

    });

    function handleChange(e) {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    }

    async function handleSubmit(e) {

        e.preventDefault();

        if (!file) {

            return toast.error("Please upload a certificate PDF.");

        }

        try {

            setLoading(true);

            const data = new FormData();

            Object.entries(formData).forEach(([key, value]) => {

                data.append(key, value);

            });

            data.append("certificate", file);

            const response = await api.post(

                "/certificate/issue",

                data

            );

            toast.success(response.data.message);

            setCertificate(response.data.certificate);

        }

        catch (error) {

            console.log(error);

            toast.error(

                error.response?.data?.message ||

                "Certificate Upload Failed"

            );

        }

        finally {

            setLoading(false);

        }

    }

    if (loading) {

        return <Loader />;

    }

    if (certificate) {

        return (

            <CertificateSuccessCard

                certificate={certificate}

            />

        );

    }

    return (

        <form

            onSubmit={handleSubmit}

            className="space-y-6"

        >

            <Input

                label="Student Name"

                name="studentName"

                value={formData.studentName}

                onChange={handleChange}

                required

            />

            <Input

                label="Certificate ID"

                name="certificateId"

                value={formData.certificateId}

                onChange={handleChange}

                required

            />

            <Input

                label="Course"

                name="course"

                value={formData.course}

                onChange={handleChange}

                required

            />

            <Input

                label="Issue Date"

                type="date"

                name="issueDate"

                value={formData.issueDate}

                onChange={handleChange}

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

                Issue Certificate

            </Button>

        </form>

    );

}

export default UploadForm;