import { LoaderCircle } from "lucide-react";

function Loader(){

    return(

        <div className="fixed inset-0 bg-black/50 backdrop-blur flex justify-center items-center">

            <LoaderCircle

                size={60}

                className="animate-spin text-blue-500"

            />

        </div>

    );

}

export default Loader;