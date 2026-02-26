import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'danger'
    size?: 'sm' | 'md' | 'lg'
    isLoading?: boolean
}

const variants = {
    primary: 'bg-green-600 text-white hover:bg-green-700',
    secondary: 'bg-gray-100 text-gray-800 hover:bg-gray-200',
    outline: 'border border-green-600 text-green-600 hover:bg-green-50',
    danger: 'bg-red-600 text-white hover:bg-red-700',
}

const sizes = {
    sm: 'py-1 px-3 text-sm',
    md: 'py-2 px-4 text-base',
    lg: 'py-3 px-6 text-lg',
}

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    size = 'md',
    isLoading = false,
    disabled,
    className = '',
    children,
    ...props
}) => {
    return (
        <button
            disabled={disabled || isLoading}
            className={`${variants[variant]} ${sizes[size]} rounded-md font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50 ${className}`}
            {...props}
        >
            {isLoading ? 'Cargando...' : children}
        </button>
    )
}