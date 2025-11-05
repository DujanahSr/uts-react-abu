import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, Info, AlertCircle, X } from 'lucide-react'

// Versi alternative dengan style yang lebih mirip card Anda
const NotificationCard = ({ message, type = 'success', onClose }) => {
  const icons = {
    success: CheckCircle,
    error: XCircle,
    info: Info,
    warning: AlertCircle
  }
  
  const styles = {
    success: {
      bg: 'bg-gradient-to-br from-gray-900 to-gray-800',
      border: 'border border-green-500/30',
      accent: 'text-green-400',
      gradient: 'from-green-500 to-emerald-500'
    },
    error: {
      bg: 'bg-gradient-to-br from-gray-900 to-gray-800',
      border: 'border border-red-500/30',
      accent: 'text-red-400',
      gradient: 'from-red-500 to-rose-500'
    },
    info: {
      bg: 'bg-gradient-to-br from-gray-900 to-gray-800',
      border: 'border border-amber-500/30',
      accent: 'text-amber-400',
      gradient: 'from-amber-500 to-orange-500'
    },
    warning: {
      bg: 'bg-gradient-to-br from-gray-900 to-gray-800',
      border: 'border border-yellow-500/30',
      accent: 'text-yellow-400',
      gradient: 'from-yellow-500 to-amber-500'
    }
  }
  
  const style = styles[type]
  const Icon = icons[type]

  return (
    <motion.div
      initial={{ opacity: 0, x: 300, y: -20 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, x: 300, y: -20 }}
      className={`${style.bg} ${style.border} p-4 rounded-2xl shadow-2xl shadow-black/50 mb-3 flex items-center space-x-3 min-w-80 max-w-md backdrop-blur-sm`}
    >
      <div className={`bg-gradient-to-r ${style.gradient} p-2 rounded-full shadow-lg`}>
        <Icon className="w-4 h-4 text-white" />
      </div>
      
      <div className="flex-1">
        <p className="text-sm font-semibold text-white">{message}</p>
      </div>
      
      <button
        onClick={onClose}
        className="text-gray-400 hover:text-amber-400 transition-all duration-300 hover:bg-amber-400/10 p-1 rounded-full flex-shrink-0 border border-transparent hover:border-amber-400/20"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  )
}

export const NotificationCardContainer = ({ notifications, removeNotification }) => {
  return (
    <div className="fixed top-4 right-4 z-50">
      <AnimatePresence mode="popLayout">
        {notifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            message={notification.message}
            type={notification.type}
            onClose={() => removeNotification(notification.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}