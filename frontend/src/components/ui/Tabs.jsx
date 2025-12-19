import * as TabsPrimitive from '@radix-ui/react-tabs'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

export function Tabs({ children, defaultValue, value, onValueChange, className }) {
  return (
    <TabsPrimitive.Root
      defaultValue={defaultValue}
      value={value}
      onValueChange={onValueChange}
      className={cn(className)}
    >
      {children}
    </TabsPrimitive.Root>
  )
}

export function TabsList({ children, className }) {
  return (
    <TabsPrimitive.List
      className={cn(
        'inline-flex items-center justify-center rounded-lg bg-gray-700/50 p-1 border border-gray-600/40',
        className
      )}
    >
      {children}
    </TabsPrimitive.List>
  )
}

export function TabsTrigger({ children, value, className }) {
  return (
    <TabsPrimitive.Trigger
      value={value}
      className={cn(
        'px-4 py-2 rounded-md text-sm font-medium transition-all duration-200',
        'data-[state=active]:bg-orange-500 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-orange-500/30',
        'data-[state=inactive]:text-gray-300 hover:text-gray-100 hover:bg-gray-600/50',
        className
      )}
    >
      {children}
    </TabsPrimitive.Trigger>
  )
}

export function TabsContent({ children, value, className }) {
  return (
    <TabsPrimitive.Content
      value={value}
      className={cn('mt-4', className)}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.div>
    </TabsPrimitive.Content>
  )
}

