import { ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

function Hero() {

    return (

        <motion.section

            initial={{opacity:0,y:20}}

            animate={{opacity:1,y:0}}

            transition={{duration:0.6}}

            className="text-center py-16"

        >

            <div className="flex justify-center">

                <ShieldCheck

                    size={70}

                    className="text-blue-500"

                />

            </div>

            <h1 className="text-6xl font-black mt-6">

                Blockchain Certificate Verification

            </h1>

            <p className="text-slate-400 text-xl mt-6 max-w-3xl mx-auto">

                Secure issuance and instant verification of academic
                certificates using Ethereum Blockchain and SHA-256 hashing.

            </p>

        </motion.section>

    );

}

export default Hero;