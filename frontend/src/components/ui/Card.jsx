import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

export function Card({ children, className, hover = false, dark = true, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { 
        y: -6, 
        scale: 1.02,
        boxShadow: dark 
          ? '0 20px 40px rgba(249, 115, 22, 0.2), 0 0 20px rgba(249, 115, 22, 0.1)'
          : '0 20px 40px rgba(249, 115, 22, 0.15)',
        transition: { duration: 0.3, ease: 'easeOut' } 
      } : {}}
      className={cn(
        dark 
          ? 'card-dark-hover'
          : 'bg-white rounded-xl shadow-lg p-6 border border-orange-100/50',
        hover && 'cursor-pointer transition-all duration-300',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function CardHeader({ children, className }) {
  return <div className={cn('mb-4', className)}>{children}</div>
}

export function CardTitle({ children, className, gradient = false, dark = true }) {
  return (
    <h3 className={cn(
      'text-xl font-semibold',
      gradient 
        ? 'bg-gradient-to-r from-orange-400 to-orange-500 bg-clip-text text-transparent' 
        : dark ? 'text-gray-100' : 'text-gray-900',
      className
    )}>
      {children}
    </h3>
  )
}

export function CardDescription({ children, className, dark = true }) {
  return <p className={cn('text-sm mt-1', dark ? 'text-gray-300' : 'text-gray-600', className)}>{children}</p>
}

export function CardContent({ children, className }) {
  return <div className={cn(className)}>{children}</div>
}

export function CardFooter({ children, className, dark = true }) {
  return <div className={cn('mt-4 pt-4 border-t', dark ? 'border-gray-600' : 'border-gray-200', className)}>{children}</div>
}

