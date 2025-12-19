import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  onClick,
  disabled,
  ...props
}) {
  const variants = {
    primary: 'bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:from-orange-600 hover:to-orange-700 shadow-lg hover:shadow-orange-500/30 hover:shadow-xl',
    secondary: 'bg-gray-700 text-orange-300 border border-orange-400/50 hover:bg-gray-600 hover:border-orange-400 hover:text-orange-200',
    outline: 'border-2 border-orange-500 text-orange-400 hover:bg-orange-500/10 hover:text-orange-300',
    ghost: 'text-gray-300 hover:bg-orange-500/20 hover:text-orange-300',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  }

  return (
    <motion.button
      whileHover={{ 
        scale: disabled ? 1 : 1.05,
        boxShadow: variant === 'primary' && !disabled ? '0 0 20px rgba(249, 115, 22, 0.4)' : undefined
      }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'rounded-lg font-medium transition-all duration-200',
        'focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2',
        variants[variant],
        sizes[size],
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  )
}

