import * as DialogPrimitive from '@radix-ui/react-dialog'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { cn } from '../../utils/cn'
import { useEffect } from 'react'

export function Dialog({ open, onOpenChange, children, ...props }) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [open])

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange} {...props}>
      {children}
    </DialogPrimitive.Root>
  )
}

export function DialogTrigger({ children, ...props }) {
  return <DialogPrimitive.Trigger {...props}>{children}</DialogPrimitive.Trigger>
}

export function DialogContent({ children, className, ...props }) {
  return (
    <DialogPrimitive.Portal>
      <AnimatePresence>
        <DialogPrimitive.Overlay
          asChild
          className="fixed inset-0 bg-black/50 z-50 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-full flex items-center justify-center p-4"
          />
        </DialogPrimitive.Overlay>
        <DialogPrimitive.Content
          asChild
          className={cn(
            'fixed inset-0 z-50 flex items-center justify-center p-4',
            'pointer-events-none'
          )}
          {...props}
        >
          <div className="pointer-events-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className={cn(
                'bg-gray-800 rounded-xl shadow-2xl w-full max-w-lg',
                'max-h-[90vh] flex flex-col',
                'border border-gray-600',
                className
              )}
            >
              {children}
            </motion.div>
          </div>
        </DialogPrimitive.Content>
      </AnimatePresence>
    </DialogPrimitive.Portal>
  )
}

export function DialogHeader({ children, className }) {
  return <div className={cn('p-6 pb-4 flex-shrink-0', className)}>{children}</div>
}

export function DialogTitle({ children, className }) {
  return (
    <DialogPrimitive.Title className={cn('text-2xl font-semibold text-gray-100', className)}>
      {children}
    </DialogPrimitive.Title>
  )
}

export function DialogDescription({ children, className }) {
  return (
    <DialogPrimitive.Description className={cn('text-sm text-gray-600 mt-2', className)}>
      {children}
    </DialogPrimitive.Description>
  )
}

export function DialogClose({ className, ...props }) {
  return (
    <DialogPrimitive.Close
      className={cn(
        'absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100 transition-colors',
        className
      )}
      {...props}
    >
      <X size={20} />
    </DialogPrimitive.Close>
  )
}

export function DialogFooter({ children, className }) {
  return <div className={cn('p-6 pt-4 flex justify-end gap-3 flex-shrink-0 border-t border-gray-600', className)}>{children}</div>
}

