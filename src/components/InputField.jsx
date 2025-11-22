import React from 'react';

/**
 * InputField - A reusable, styled input component with a focus animation.
 * * @param {object} props - Component props.
 * @param {string} props.label - The label displayed above the input.
 * @param {string} props.type - The HTML input type (e.g., 'text', 'email', 'date').
 * @param {string} props.name - The name attribute for form data handling.
 * @param {string} props.value - The current value of the input.
 * @param {function} props.onChange - Handler for input value changes.
 * @param {string} props.placeholder - Placeholder text.
 */
const InputField = ({ label, type = "text", name, value, onChange, placeholder }) => (
    <div className="flex flex-col gap-1 w-full relative group">
        <label className="text-xs uppercase tracking-widest text-gray-400 font-semibold ml-1">{label}</label>
        <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={`
        bg-gray-900/50 border-b-2 border-gray-700 text-gray-100 px-3 py-2 
        focus:outline-none focus:border-fuchsia-500 transition-colors duration-300 rounded-t-md
        ${type === 'date' ? 'appearance-none' : ''} /* Removes browser default date picker styling */
      `}
        />
        {/* Animated underline effect for focus */}
        <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-fuchsia-500 transition-all duration-300 group-focus-within:w-full"></div>
    </div>
);

export default InputField;