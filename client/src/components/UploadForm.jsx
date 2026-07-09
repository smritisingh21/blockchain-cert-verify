import { useState } from "react";

function UploadForm() {

    const [formData, setFormData] = useState({
        studentName: "",
        certificateId: "",
        course: "",
        issueDate: "",
        file: null
    });

    function handleChange(event) {

        const { name, value } = event.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

    }

    function handleFileChange(event) {

        setFormData(prev => ({
            ...prev,
            file: event.target.files[0]
        }));

    }

   async function handleSubmit(event) {

    event.preventDefault();

    try {

        const data = new FormData();

        data.append("studentName", formData.studentName);
        data.append("certificateId", formData.certificateId);
        data.append("course", formData.course);
        data.append("issueDate", formData.issueDate);
        data.append("certificate", formData.file);

        const response = await api.post(
            "/certificate",
            data,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            }
        );

        console.log(response.data);

        alert("Certificate Issued Successfully!");

    } catch (error) {

        console.error(error);

        alert("Something went wrong!");

    }
}

    return (
        <div className="p-40 ml-60">
             <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 max-w-xl"
        >

            <input
                type="text"
                name="studentName"
                placeholder="Student Name"
                value={formData.studentName}
                onChange={handleChange}
                className="border p-3 rounded"
                required
            />

            <input
                type="text"
                name="certificateId"
                placeholder="Certificate ID"
                value={formData.certificateId}
                onChange={handleChange}
                className="border p-3 rounded"
                required
            />

            <input
                type="text"
                name="course"
                placeholder="Course Name"
                value={formData.course}
                onChange={handleChange}
                className="border p-3 rounded"
                required
            />

            <input
                type="date"
                name="issueDate"
                value={formData.issueDate}
                onChange={handleChange}
                className="border p-3 rounded"
                required
            />

            <input
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="border p-3 rounded"
                required
            />

            <button
                type="submit"
                className="bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
            >
                Issue Certificate
            </button>

        </form>
        </div>

       

    );

}

export default UploadForm;