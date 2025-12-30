import { useLocation, NavLink } from 'react-router-dom'

interface SidebarProps {
  isMobile: boolean
  isMobileMenuOpen: boolean
  setIsMobileMenuOpen: (open: boolean) => void
  isCollapsed: boolean
}

const Sidebar = ({ isMobile, isMobileMenuOpen, setIsMobileMenuOpen, isCollapsed }: SidebarProps) => {
  const location = useLocation()

  const navItems = [
    {
      path: '/dashboard',
      label: 'Dashboard',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    },
    {
      path: '/products',
      label: 'Products',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      )
    },
    {
      path: '/orders',
      label: 'Orders',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      )
    }
  ]

  return (
    <>
      {/* Mobile Overlay */}
      {isMobile && isMobileMenuOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsMobileMenuOpen(false)} />}

      {/* Sidebar */}
      <aside className={`${isMobile ? (isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full') : 'translate-x-0'} ${isCollapsed && !isMobile ? 'w-16' : 'w-64'} bg-white border-r border-secondary-100 flex flex-col py-6 ${isMobile ? 'fixed top-16 left-0' : 'relative'} h-full z-50 transition-all duration-300 ease-in-out`}>
        {/* Navigation */}
        <nav className="flex-1 flex flex-col gap-1 px-4">
          {navItems.map(item => {
            const isActive = location.pathname === item.path
            return (
              <NavLink key={item.path} to={item.path} onClick={() => isMobile && setIsMobileMenuOpen(false)} className={`group relative flex items-center gap-3 px-3 py-3 rounded-md transition-all ${isActive ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg' : 'text-secondary-600 hover:bg-secondary-50 hover:text-primary-600'}`}>
                {item.icon}
                <span className="text-sm font-medium">{item.label}</span>
              </NavLink>
            )
          })}
        </nav>
      </aside>
    </>
  )
}

export default Sidebar
