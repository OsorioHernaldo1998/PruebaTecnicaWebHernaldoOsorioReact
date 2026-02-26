import React from 'react'

interface BadgeProps {
    children: React.ReactNode
    color?: 'green' | 'red' | 'gray'
}

const colors = {
    green: 'bg-green-100 text-green-800',
    red: 'bg-red-100 text-red-800',
    gray: 'bg-gray-100 text-gray-800',
}

export const Badge: React.FC<BadgeProps> = ({ children, color = 'green' }) => {
    return (
        <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${colors[color]}`}>
            {children}
        </span>
    )
}