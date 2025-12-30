import { type ReactNode } from 'react'

interface HeaderProps {
  title?: string
  subtitle?: string
  isMobile: boolean
  isMobileMenuOpen: boolean
  setIsMobileMenuOpen: (open: boolean) => void
  children?: ReactNode
}

const Header = ({ 
  title = "Stocka", 
  subtitle = "Wholesaler Portal", 
  isMobile, 
  isMobileMenuOpen, 
  setIsMobileMenuOpen, 
  children 
}: HeaderProps) => {
  return (
    <header className="bg-white border-b border-secondary-100 sticky top-0 z-30 backdrop-blur-sm bg-white/95">
      <div className="px-4 md:px-8 h-16 flex items-center justify-between">
        {/* Mobile Menu Button */}
        {isMobile && (
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-secondary-600 hover:text-secondary-900 hover:bg-secondary-100 rounded-lg transition-colors md:hidden"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        )}

        {/* App Title */}
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-secondary-900">{title}</h1>
            <p className="text-xs text-secondary-500 -mt-0.5">{subtitle}</p>
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-2">
          {/* Custom children (additional actions) */}
          {children}
          
          {/* Notifications */}
          <button 
            className="relative p-2 text-secondary-500 hover:text-secondary-700 hover:bg-secondary-50 rounded-lg transition-colors"
            aria-label="View notifications"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header