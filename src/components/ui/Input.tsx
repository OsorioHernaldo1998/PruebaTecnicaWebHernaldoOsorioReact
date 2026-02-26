import React from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string
    error?: string
}

export const Input: React.FC<InputProps> = ({ label, error, ...props }) => {
    return (
        <div className="mb-4">
            {label && <label className="block mb-1 font-semibold text-gray-700">{label}</label>}
            <input
                {...props}
                className={`w-full border rounded px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 ${error ? 'border-red-500' : 'border-gray-300'
                    }`}
            />
            {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
        </div>
    )
}