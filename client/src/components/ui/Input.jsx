function Input({

    label,

    type = "text",

    ...props

}) {

    return (

        <div className="space-y-2">

            <label className="text-sm font-medium">

                {label}

            </label>

            <input

                type={type}

                {...props}

                className="

                    w-full

                    rounded-xl

                    border

                    border-slate-700

                    bg-slate-900

                    px-4

                    py-3

                    outline-none

                    focus:border-blue-500

                "

            />

        </div>

    );

}

export default Input;