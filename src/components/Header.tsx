'use client'

import { useState } from 'react'
import { Bell, Menu } from 'lucide-react'
import { useBank } from '@/context/BankContext'

const Header: React.FC<{ toggleSidebar: () => void }> = ({ toggleSidebar }) => {
    const [searchText, setSearchText] = useState('')
    const { userPhoto } = useBank()

    return (
        <header className="bg-white border-b border-gray-200 h-15 px-6 flex items-center">
            <button
                aria-label="Toggle sidebar"
                onClick={toggleSidebar}
                className="text-black cursor-pointer flex items-center h-full"
            >
                <Menu size={26} />
            </button>

            <div className="ml-auto flex items-center gap-4 h-full">
                <button
                    aria-label="Notificaciones"
                    className="text-gray-600 hover:text-green-600 cursor-pointer flex items-center h-full"
                >
                    <Bell size={26} />
                </button>

                <input
                    type="search"
                    placeholder="Buscar"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    className="hidden md:block w-72 h-10 px-3 rounded-md border border-gray-300 text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                />

                <div className="flex items-center h-full">
                    <img
                        src={userPhoto}
                        alt="Avatar usuario"
                        className="w-10 h-10 rounded-full object-cover"
                    />
                </div>
            </div>
        </header>
    )
}

export default Header