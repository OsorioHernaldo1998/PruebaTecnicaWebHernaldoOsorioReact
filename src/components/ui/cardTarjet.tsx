import React from 'react'

interface CardTarjetaProps {
    numero: string
    nombre: string
    fechaExpiracion: string
    colorClass: string
}

const CardTarjet: React.FC<CardTarjetaProps> = ({ numero, nombre, fechaExpiracion, colorClass }) => {
    return (
        <div className={`rounded-xl shadow-lg p-6 bg-linear-to-br ${colorClass} text-white flex flex-col justify-between`}>
            <div>
                <img src="/logo-card.svg" alt="Banco Lafise" className="w-24 mb-6" />
            </div>
            <div className="text-xl font-mono tracking-widest">
                {numero.replace(/\d{4}(?!$)/g, '**** ')}
            </div>
            <div className="flex justify-between text-sm">
                <span>{nombre}</span>
                <span>Expira {fechaExpiracion}</span>
            </div>
        </div>
    )
}

export default CardTarjet