import { NavLink } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

function Navbar() {

    const linkClass = ({ isActive }) =>
        `transition font-medium ${
            isActive
                ? "text-blue-500"
                : "text-slate-300 hover:text-white"
        }`;

    return (

        <header className="sticky top-0 z-50 backdrop-blur bg-slate-950/80 border-b border-slate-800">

            <div className="max-w-7xl mx-auto h-16 flex justify-between items-center px-6">

                <NavLink
                    to="/"
                    className="flex items-center gap-3"
                >

                    <ShieldCheck
                        className="text-blue-500"
                        size={32}
                    />

                    <div>

                        <h1 className="font-bold">

                            CertVerify

                        </h1>

                        <p className="text-xs text-slate-500">

                            Ethereum Powered

                        </p>

                    </div>

                </NavLink>

                <nav className="flex gap-8">

                    <NavLink
                        className={linkClass}
                        to="/"
                    >

                        Home

                    </NavLink>

                    <NavLink
                        className={linkClass}
                        to="/issue"
                    >

                        Issue

                    </NavLink>

                    <NavLink
                        className={linkClass}
                        to="/verify"
                    >

                        Verify

                    </NavLink>

                </nav>

            </div>

        </header>

    );

}

export default Navbar;