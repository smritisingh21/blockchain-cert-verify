function Button({

    children,

    className = "",

    ...props

}){

    return(

        <button

            {...props}

            className={`
                w-full
                rounded-xl
                bg-blue-600
                hover:bg-blue-700
                transition
                py-3
                font-semibold
                shadow-lg
                hover:shadow-blue-600/30
                disabled:opacity-50
                ${className}
            `}

        >

            {children}

        </button>

    );

}

export default Button;