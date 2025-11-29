interface SectionProps {
  children: React.ReactNode
  className?: string
  id?: string
  dark?: boolean
  withGrid?: boolean
}

export default function Section({ 
  children, 
  className = '', 
  id,
  dark = false,
  withGrid = false 
}: SectionProps) {
  return (
    <section
      id={id}
      className={`
        relative py-20 lg:py-28 overflow-hidden
        ${dark ? 'bg-dark-800' : 'bg-dark-900'}
        ${withGrid ? 'grid-bg' : ''}
        ${className}
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {children}
      </div>
    </section>
  )
}

interface SectionHeaderProps {
  title: string
  subtitle?: string
  centered?: boolean
  className?: string
}

export function SectionHeader({ 
  title, 
  subtitle, 
  centered = true,
  className = '' 
}: SectionHeaderProps) {
  return (
    <div className={`mb-16 ${centered ? 'text-center' : ''} ${className}`}>
      <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
        <span className="gradient-text">{title}</span>
      </h2>
      {subtitle && (
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  )
}
