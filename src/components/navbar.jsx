import logo from '/sager_log.svg'
import capture from '/icon/capture-svgrepo-com.svg'
import globe from '/icon/language-svgrepo-com.svg'
import bell from '/icon/bell.svg'

// Constants for better maintainability
const NOTIFICATION_COUNT = 8
const USER_INFO = {
  name: "Mohammad Omar",
  role: "Technical Support"
}

// Notification Badge Component
const NotificationBadge = ({ count }) => {
  if (!count || count === 0) return null
  
  return (
    <div className="absolute left-2.5 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center -top-1.5">
      {count > 99 ? '99+' : count}
    </div>
  )
}

// Notification Bell Component
const NotificationBell = ({ notificationCount = 0 }) => (
  <div className="flex items-center gap-2 relative">
    <img src={bell} alt="notifications" className="h-5" />
    <NotificationBadge count={notificationCount} />
  </div>
)

// Action Icons Component
const ActionIcons = ({ notificationCount }) => (
  <div className="flex items-center gap-3">
    <button 
      type="button" 
      className="hover:opacity-80 transition-opacity cursor-pointer"
      aria-label="Capture"
    >
      <img src={capture} alt="capture" className="h-5" />
    </button>
    
    <button 
      type="button" 
      className="hover:opacity-80 transition-opacity cursor-pointer"
      aria-label="Language settings"
    >
      <img src={globe} alt="language" className="h-5" />
    </button>
    
    <button 
      type="button" 
      className="hover:opacity-80 transition-opacity cursor-pointer"
      aria-label="Notifications"
    >
      <NotificationBell notificationCount={notificationCount} />
    </button>
  </div>
)

// User Profile Component
const UserProfile = ({ user }) => (
  <div className="flex flex-col">
    <h4 className="text-sm text-[#F9F9F9]">
      Hello, <span className="font-bold">{user.name}</span>
    </h4>
    <h5 className="text-sm text-[#748AA1]">{user.role}</h5>
  </div>
)

// Vertical Divider Component
const VerticalDivider = () => (
  <div className="w-px h-10 bg-[#3C4248]" aria-hidden="true" />
)

// Main Navbar Component
export default function Navbar() {
  return (
    <nav className="bg-[#0B0B0B] text-white p-4 flex justify-between items-center">
      {/* Logo Section */}
      <div className="flex-shrink-0">
        <img src={logo} alt="Sager logo" className="h-5" />
      </div>
      
      {/* Right Section */}
      <div className="flex items-center gap-3">
        <ActionIcons notificationCount={NOTIFICATION_COUNT} />
        <VerticalDivider />
        <UserProfile user={USER_INFO} />
      </div>
    </nav>
  )
}