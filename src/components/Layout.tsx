import React, { useState } from 'react'
import Sidebar from './SideBar'
import Header from './Header'

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true)

    return (
        <div className="flex h-screen overflow-hidden relative">
            <Sidebar className={isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} />
            <div className={`flex flex-col flex-1 bg-white transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-0'}`}>
                <Header toggleSidebar={() => setIsSidebarOpen(prev => !prev)} />
                <main className="overflow-y-auto flex-1 p-6">{children}</main>
            </div>
        </div>
    )
}

export default Layout