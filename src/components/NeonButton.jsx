import React from 'react';

/**
 * NeonButton - A reusable button component with a neon/gradient style.
 * * @param {object} props - Component props.
 * @param {React.ReactNode} props.children - The content inside the button.
 * @param {function} props.onClick - Click handler function.
 * @param {string} props.className - Additional Tailwind CSS classes.
 * @param {'pink' | 'teal' | 'outline'} props.variant - The button color variant.
 */
const NeonButton = ({ children, onClick, className = "", variant = "pink" }) => {
    const baseStyles = "px-6 py-2 rounded-md font-bold transform transition-all duration-300 hover:scale-105 uppercase tracking-wider shadow-lg focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-fuchsia-500 focus:ring-offset-black";

    const variants = {
        pink: "bg-gradient-to-r from-fuchsia-600 to-pink-500 text-white shadow-fuchsia-500/50 hover:shadow-fuchsia-500/80",
        teal: "bg-gradient-to-r from-cyan-500 to-teal-400 text-gray-900 shadow-cyan-500/50 hover:shadow-cyan-500/80",
        outline: "border-2 border-fuchsia-500 text-fuchsia-400 hover:bg-fuchsia-500/20"
    };

    return (
        <button
            onClick={onClick}
            className={`${baseStyles} ${variants[variant]} ${className}`}
        >
            {children}
        </button>
    );
};

export default NeonButton;