function FeatureCard({

    icon,

    title,

    description

}) {

    return (

        <div className="bg-slate-900 rounded-2xl p-6">

            <div className="text-blue-500">

                {icon}

            </div>

            <h3 className="font-bold text-xl mt-5">

                {title}

            </h3>

            <p className="text-slate-400 mt-3">

                {description}

            </p>

        </div>

    );

}

export default FeatureCard;