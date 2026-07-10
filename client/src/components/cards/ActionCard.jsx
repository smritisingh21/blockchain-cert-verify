import { ArrowRight } from "lucide-react";

function ActionCard({

    icon,

    title,

    description,

    buttonText,

    onClick,

    color

}) {

    return (

        <div

            onClick={onClick}

            className="

            cursor-pointer

            rounded-3xl

            border

            border-slate-800

            bg-slate-900

            p-8

            hover:scale-105

            transition

            "

        >

            <div className={color}>

                {icon}

            </div>

            <h2 className="text-2xl font-bold mt-8">

                {title}

            </h2>

            <p className="text-slate-400 mt-4">

                {description}

            </p>

            <button

                className="mt-8 flex items-center gap-2 text-blue-400"

            >

                {buttonText}

                <ArrowRight size={18}/>

            </button>

        </div>

    );

}

export default ActionCard;