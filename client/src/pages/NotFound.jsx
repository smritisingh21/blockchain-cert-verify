import { Link } from "react-router-dom";

function NotFound() {

    return (

        <div className="text-center py-32">

            <h1 className="text-6xl font-bold">

                404

            </h1>

            <p className="mt-4 text-slate-400">

                Page not found.

            </p>

            <Link

                to="/"

                className="inline-block mt-8 bg-blue-600 px-6 py-3 rounded-xl"

            >

                Go Home

            </Link>

        </div>

    );

}

export default NotFound;