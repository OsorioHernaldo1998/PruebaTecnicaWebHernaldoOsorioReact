import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'

const menuItems = [
    { name: 'Tablero', href: '/', icon: '/table.svg' },
    { name: 'Transferir', href: '/transfer', icon: '/transfer.svg' },
    { name: 'Pagar', href: '/pagar', icon: '/pay.svg' },
    { name: 'Mis transacciones', href: '/transactions', icon: '/transactions.svg' },
    { name: 'Gestionar', href: '/gestionar', icon: '/handle.svg' },
    { name: 'Cheques', href: '/cheques', icon: '/check.svg' },
    { name: 'Paganet', href: '/paganet', icon: '/paynet.svg' },
    { name: 'Administrar', href: '/administrar', icon: '/admin.svg' },
    { name: 'Ahorro automático', href: '/ahorro-automatico', icon: '/automatic-saving.svg' },
    { name: 'Configuración', href: '/configuracion', icon: '/config.svg' },
]

interface SidebarProps {
    className?: string
}

const Sidebar: React.FC<SidebarProps> = ({ className = '' }) => {
    const router = useRouter()
    const [monedaOrigen, setMonedaOrigen] = useState('Córdoba')
    const [monedaDestino, setMonedaDestino] = useState('USD')

    const tasaMap: Record<string, number> = { Córdoba: 35.1, USD: 1 }
    const ipServidor = '190.432.574.23'
    const ultimoAcceso = '2021/11/21 13:32:11'

    const handleMonedaOrigenChange = (value: string) => {
        if (value === monedaDestino) {
            setMonedaDestino(monedaOrigen)
        }
        setMonedaOrigen(value)
    }

    const handleMonedaDestinoChange = (value: string) => {
        if (value === monedaOrigen) {
            setMonedaOrigen(monedaDestino)
        }
        setMonedaDestino(value)
    }

    // Coin exchange function
    const intercambiarMonedas = () => {
        setMonedaOrigen(monedaDestino)
        setMonedaDestino(monedaOrigen)
    }

    return (
        <aside className={`fixed top-0 left-0 h-full w-[85%] md:w-64 bg-[#F9FAF9] border-r border-gray-200 shadow-lg transform transition-transform duration-300 ease-in-out ${className}`}>
            <div>
                <div className="flex items-center mb-5">
                    <img src="/logo-bank-lafise.svg" alt="Banco Lafise" className=" p-1 h-14 w-auto" />
                </div>

                <nav className="space-y-2 m-6">
                    {menuItems.map(({ name, href, icon }) => {
                        const isActive = router.pathname === href
                        return (
                            <Link
                                href={href}
                                key={href}
                                className={`flex items-center justify-between px-4 py-2 rounded-md cursor-pointer text-gray-700 ${isActive ? 'bg-green-100 font-semibold text-green-700' : 'hover:bg-green-50'
                                    }`}
                            >
                                <div className="flex h-4 items-center space-x-3">
                                    <img src={icon} className="w-4 h-4 rounded-sm flex items-center justify-center text-xs text-white">

                                    </img>
                                    <span className='text-[15px]'>{name}</span>
                                </div>
                                <span>{'>'}</span>
                            </Link>
                        )
                    })}
                </nav>
            </div>

            <div className="pt-4 border-t border-gray-200 text-gray-700 text-sm font-medium gap">
                <h3 className="mb-2 text-base font-semibold ml-2">Tasa de cambio</h3>

                <div className="flex space-x-3 mb-3 items-center justify-center">

                    <select
                        value={monedaOrigen}
                        onChange={e => handleMonedaOrigenChange(e.target.value)}
                        className=" border border-gray-300 rounded px-3 py-1"
                    >
                        <option value="Córdoba">Córdoba</option>
                        <option value="USD">USD</option>
                    </select>

                    <select
                        value={monedaDestino}
                        onChange={e => handleMonedaDestinoChange(e.target.value)}
                        className=" border border-gray-300 rounded px-3 py-1"
                    >
                        <option value="USD">USD</option>
                        <option value="Córdoba">Córdoba</option>
                    </select>
                </div>

                <div className="flex items-center space-x-4 mb-3 justify-center">
                    <div className="flex items-center space-x-1">
                        <span>{monedaOrigen === 'Córdoba' ? 'NIO' : 'USD'}:</span>
                        <span className="font-semibold">{tasaMap[monedaOrigen]}</span>
                    </div>

                    <div
                        onClick={intercambiarMonedas}
                        className="cursor-pointer bg-green-100 rounded-full w-6 h-6 flex justify-center items-center">
                        <img src="/arrows.svg" alt="" className="w-4 h-4" />
                    </div>

                    <div className="flex items-center space-x-1">
                        <span>{monedaDestino === 'Córdoba' ? 'NIO' : 'USD'}:</span>
                        <span className="font-semibold">{tasaMap[monedaDestino]}</span>
                    </div>
                </div>

                <div className="text-xs space-y-0.5 text-center">
                    <p>IP del Servidor: {ipServidor}</p>
                    <p>Último acceso: {ultimoAcceso}</p>
                </div>
            </div>
        </aside>
    )
}

export default Sidebar