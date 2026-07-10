import { useNavigate } from "react-router-dom";
import {
    FileUp,
    ShieldCheck,
    Database,
    Lock
} from "lucide-react";

import { motion } from "framer-motion";
import Hero from "../components/Hero";
import ActionCard from "../components/cards/ActionCard";
import FeatureCard from "../components/cards/FeatureCard";
import StatCard from "../components/cards/StatCard";

function Home() {

    const navigate = useNavigate();

    return (

        <motion.div

            initial={{ opacity: 0 }}

            animate={{ opacity: 1 }}

            transition={{ duration: 0.5 }}

            className="space-y-24"

        >

            <Hero />

            {/* Action Cards */}

            <section className="grid md:grid-cols-2 gap-8">

                <ActionCard

                    icon={<FileUp size={55} />}

                    color="text-blue-500"

                    title="Issue Certificate"

                    description="Upload a student's certificate and securely register its SHA-256 hash on the Ethereum blockchain."

                    buttonText="Issue Certificate"

                    onClick={() => navigate("/issue")}

                />

                <ActionCard

                    icon={<ShieldCheck size={55} />}

                    color="text-green-500"

                    title="Verify Certificate"

                    description="Verify certificate authenticity by comparing the uploaded certificate hash with the blockchain."

                    buttonText="Verify Certificate"

                    onClick={() => navigate("/verify")}

                />

            </section>

            {/* Features */}

            <section>

                <h2 className="text-4xl font-bold text-center">

                    Why Blockchain?

                </h2>

                <p className="text-slate-400 text-center mt-4">

                    Blockchain ensures every certificate remains secure,
                    tamper-proof and easily verifiable.

                </p>

                <div className="grid md:grid-cols-4 gap-6 mt-12">

                    <FeatureCard

                        icon={<Lock size={35} />}

                        title="Immutable"

                        description="Certificate hashes cannot be altered once stored on Ethereum."

                    />

                    <FeatureCard

                        icon={<Database size={35} />}

                        title="SHA-256"

                        description="Every certificate receives a unique cryptographic fingerprint."

                    />

                    <FeatureCard

                        icon={<ShieldCheck size={35} />}

                        title="Secure"

                        description="Only blockchain hashes are stored, protecting certificate privacy."

                    />

                    <FeatureCard

                        icon={<FileUp size={35} />}

                        title="Fast Verification"

                        description="Detect tampering instantly by comparing hashes."

                    />

                </div>

            </section>

            {/* Stats */}

            <section>

                <h2 className="text-4xl font-bold text-center">

                    Project Technologies

                </h2>

                <div className="grid md:grid-cols-3 gap-6 mt-12">

                    <StatCard

                        value="SHA-256"

                        title="Hash Algorithm"

                    />

                    <StatCard

                        value="Ethereum"

                        title="Blockchain"

                    />

                    <StatCard

                        value="Sepolia"

                        title="Test Network"

                    />

                </div>

            </section>

        </motion.div>

    );

}

export default Home;