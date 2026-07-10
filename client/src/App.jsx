import { Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import UploadCertificate from "./pages/UploadCertificate";
import VerifyCertificate from "./pages/VerifyCertificate";
import NotFound from "./pages/NotFound";

function App() {

    return (

        <div className="min-h-screen bg-slate-950 text-white">

            <Navbar />

            <main className="max-w-7xl mx-auto px-6 py-10">

                <Routes>

                    <Route
                        path="/"
                        element={<Home />}
                    />

                    <Route
                        path="/issue"
                        element={<UploadCertificate />}
                    />

                    <Route
                        path="/verify"
                        element={<VerifyCertificate />}
                    />

                    <Route
                        path="*"
                        element={<NotFound />}
                    />

                </Routes>
                <Footer/>

            </main>

        </div>

    );

}

export default App;