import { useLocation, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'

interface SidebarProps {
  isMobile: boolean
  isMobileMenuOpen: boolean
  setIsMobileMenuOpen: (open: boolean) => void
  isCollapsed: boolean
  setIsCollapsed: (collapsed: boolean) => void
}

const Sidebar = ({ isMobile, isMobileMenuOpen, setIsMobileMenuOpen, isCollapsed, setIsCollapsed }: SidebarProps) => {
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
      <aside className={`${isMobile ? (isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full') : 'translate-x-0'} ${isCollapsed && !isMobile ? 'w-16' : 'w-64'} bg-white border-r-2 border-gray-200 flex flex-col py-6 ${isMobile ? 'fixed top-16 left-0' : 'relative'} h-full z-50 transition-all duration-300 ease-in-out shadow-lg`}>
        {/* Collapse Toggle Button - Only show on desktop */}
        {!isMobile && (
          <div className={`flex ${isCollapsed ? 'justify-center' : 'justify-end'} mb-4 ${isCollapsed ? 'px-2' : 'px-4'}`}>
            <button onClick={() => setIsCollapsed(!isCollapsed)} className="p-1.5 text-secondary-400 hover:text-secondary-600 hover:bg-secondary-50 rounded-md transition-colors" aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isCollapsed ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />}
              </svg>
            </button>
          </div>
        )}
        {/* Navigation */}
        <nav className={`flex-1 flex flex-col gap-1 ${isCollapsed && !isMobile ? 'px-2' : 'px-4'}`}>
          {navItems.map(item => {
            const isActive = location.pathname === item.path
            return (
              <motion.div 
                key={item.path} 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <NavLink to={item.path} onClick={() => isMobile && setIsMobileMenuOpen(false)} className={`group relative flex items-center ${isCollapsed && !isMobile ? 'justify-center px-3 py-3' : 'gap-3 px-3 py-3'} rounded-md transition-all duration-300 ${isActive ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg' : 'text-secondary-600 hover:bg-secondary-50 hover:text-primary-600'}`}>
                  <motion.div
                    whileHover={{ rotate: isActive ? 0 : 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {item.icon}
                  </motion.div>
                  {(!isCollapsed || isMobile) && (
                    <motion.span 
                      className="text-sm font-medium"
                      initial={{ opacity: isCollapsed ? 0 : 1 }}
                      animate={{ opacity: isCollapsed ? 0 : 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      {item.label}
                    </motion.span>
                  )}

                  {/* Tooltip for collapsed state */}
                  {isCollapsed && !isMobile && (
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      whileHover={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-full ml-3 px-2 py-1 bg-secondary-900 text-white text-sm rounded-md whitespace-nowrap z-50"
                    >
                      {item.label}
                      <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-secondary-900"></div>
                    </motion.div>
                  )}
                </NavLink>
              </motion.div>
            )
          })}
        </nav>
      </aside>
    </>
  )
}

export default Sidebar
