import React from 'react'

interface CardProps {
    children: React.ReactNode
    className?: string
    onClick?: () => void
}

export const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => {
    return (
        <div
            onClick={onClick}
            className={`bg-white rounded-lg shadow hover:shadow-lg transition cursor-pointer ${className}`}
        >
            {children}
        </div>
    )
}