import logoSvg from '../assets/logo.svg'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function Logo({ size = 'md', className = '' }: LogoProps) {
  const sizes = {
    sm: 'h-6',
    md: 'h-8',
    lg: 'h-10',
  }

  return (
    <img
      src={logoSvg}
      alt="Financy"
      className={`${sizes[size]} ${className}`}
    />
  )
}
