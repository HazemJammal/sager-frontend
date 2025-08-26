import dashboard from '/icon/dashboard-svgrepo-com-2.svg'
import map from '/icon/location-svgrepo-com-2.svg'
 import { useState } from 'react'

export default function Sidebar({ onMapClick, onDashboardClick }) {
    const [activeItem, setActiveItem] = useState('Dashboard')

    const menuItems = [
        { name: 'Dashboard', icon: dashboard, id: 'dashboard' },
        { name: 'Map', icon: map, id: 'map' },
    ]
    const handleItemClick = (itemName) => {
        setActiveItem(itemName)
        if (itemName === 'Map' && onMapClick) onMapClick()
        if (itemName === 'Dashboard' && onDashboardClick) onDashboardClick()
    }
    return (
        <div className="w-32 bg-[#111111] flex flex-col items-center py-8 gap-6 border-r border-[#333333]">
            {menuItems.map((item) => (
                <div 
                    key={item.id}
                    className={`flex flex-col items-center gap-2 w-full cursor-pointer p-2  transition-all duration-200 hover:bg-[#222222] ${
                        activeItem === item.name ? 'bg-[#272727] border-l-4 border-[#FF0000]  ' : ''
                    }`}
                    onClick={() => handleItemClick(item.name)}
                >
                    <div className={`w-8 h-8 flex items-center justify-center ${
                        activeItem === item.name ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                    }`}>
                        <img src={item.icon} alt={item.name} className="w-6 h-6" />
                    </div>
                    <h1 className={`text-xs font-medium transition-colors duration-200 ${
                        activeItem === item.name 
                            ? 'text-white' 
                            : 'text-[#65717C] hover:text-[#8A9BA8]'
                    }`}>
                        {item.name}
                    </h1>
                </div>
            ))}
        </div>
    )
}