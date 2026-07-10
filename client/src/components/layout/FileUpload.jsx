import { UploadCloud } from "lucide-react";

function FileUpload({ file, setFile }) {

    return (

        <label
            className="border-2 border-dashed border-slate-700 rounded-2xl p-10 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 transition"
        >

            <UploadCloud
                size={45}
                className="text-blue-500"
            />

            <h3 className="mt-5 font-semibold">

                Upload Certificate PDF

            </h3>

            <p className="text-slate-400 text-sm mt-2">

                Click here to browse your files

            </p>

            {

                file &&

                <p className="mt-4 text-green-500">

                    {file.name}

                </p>

            }

            <input

                type="file"

                hidden

                accept=".pdf"

                onChange={(e)=>setFile(e.target.files[0])}

            />

        </label>

    );

}

export default FileUpload;