import { type ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  description?: string
  children?: ReactNode
  className?: string
}

const PageHeader = ({ title, description, children, className = "" }: PageHeaderProps) => {
  return (
    <div className={`mb-8 ${className}`}>
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-bold text-secondary-900 mb-2">{title}</h2>
          {description && (
            <p className="text-secondary-600">{description}</p>
          )}
        </div>
        {children && (
          <div className="flex items-center gap-3">
            {children}
          </div>
        )}
      </div>
    </div>
  )
}

export default PageHeader