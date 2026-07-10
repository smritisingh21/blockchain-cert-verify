

function StatCard({value, title}){

    return(

        <div className="bg-slate-900 rounded-2xl p-6 text-center">

            <h2 className="text-4xl font-bold text-blue-500">

                {value}

            </h2>

            <p className="text-slate-400 mt-2">

                {title}

            </p>

        </div>

    );

}

export default StatCard;