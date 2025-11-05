import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Crown, Menu, X, Search, User, Bell, Settings } from 'lucide-react'
import { useState } from 'react'

const Header = ({ cartCount }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isSearchOpen, setIsSearchOpen] = useState(false)
    const [isProfileOpen, setIsProfileOpen] = useState(false)

    const menuItems = ['Home', 'Products', 'Categories', 'Deals', 'About', 'Contact']

    return (
        <motion.header
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.6 }}
            className="bg-black/40 backdrop-blur-xl border-b border-cyan-500/30 sticky top-0 z-50 shadow-2xl shadow-cyan-500/10"
        >
            <div className="container mx-auto px-4 py-3">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center space-x-3 cursor-pointer group"
                    >
                        <motion.div
                            animate={{ rotate: [0, 5, 0] }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="relative"
                        >
                            <Crown className="w-8 h-8 text-amber-400 group-hover:text-amber-300 transition-colors" />
                            <motion.div
                                animate={{ scale: [1, 1.3, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="absolute inset-0 bg-amber-400/20 rounded-full blur-md"
                            />
                        </motion.div>
                        <div className="text-left">
                            <motion.h1
                                className="text-2xl font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent"
                                whileHover={{ scale: 1.02 }}
                            >
                                RegarPhone
                            </motion.h1>
                            <p className="text-xs text-gray-400 group-hover:text-amber-400 transition-colors">Premium Gadgets</p>
                        </div>
                    </motion.div>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex space-x-1">
                        {menuItems.map((item, index) => (
                            <motion.a
                                key={item}
                                href="#"
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 + 0.5 }}
                                whileHover={{
                                    scale: 1.05,
                                    color: "#22d3ee",
                                    y: -1
                                }}
                                whileTap={{ scale: 0.95 }}
                                className="text-gray-300 hover:text-cyan-400 font-medium transition-all duration-300 relative px-4 py-2 rounded-lg hover:bg-cyan-500/10"
                            >
                                {item}
                                <motion.div
                                    whileHover={{ width: "80%" }}
                                    className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-cyan-400 rounded-full"
                                />
                            </motion.a>
                        ))}
                    </nav>

                    {/* Search Bar */}
                    <AnimatePresence>
                        {isSearchOpen && (
                            <motion.div
                                initial={{ opacity: 0, width: 0 }}
                                animate={{ opacity: 1, width: "300px" }}
                                exit={{ opacity: 0, width: 0 }}
                                className="hidden md:block absolute left-1/2 transform -translate-x-1/2"
                            >
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Search products..."
                                        className="w-full bg-black/30 border border-cyan-500/50 rounded-full py-2 px-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent backdrop-blur-sm"
                                    />
                                    <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-cyan-400 w-4 h-4" />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Actions */}
                    <div className="flex items-center space-x-3">
                        {/* Search Button */}
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setIsSearchOpen(!isSearchOpen)}
                            className="p-2 text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-full transition-all duration-300 relative group"
                        >
                            <Search className="w-5 h-5" />
                            <div className="absolute inset-0 bg-cyan-400/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
                        </motion.button>

                        {/* Notifications */}
                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="relative p-2 text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-full transition-all duration-300 cursor-pointer group"
                        >
                            <Bell className="w-5 h-5" />
                            <motion.span
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-black"
                            />
                            <div className="absolute inset-0 bg-cyan-400/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
                        </motion.div>

                        {/* Shopping Cart */}
                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="relative p-2 text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-full transition-all duration-300 cursor-pointer group"
                        >
                            <ShoppingCart className="w-5 h-5" />
                            {cartCount > 0 && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="absolute -top-1 -right-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center font-bold shadow-lg border-2 border-black"
                                >
                                    {cartCount}
                                </motion.span>
                            )}
                            <div className="absolute inset-0 bg-cyan-400/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
                        </motion.div>

                        {/* Profile */}
                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="relative"
                        >
                            <motion.button
                                onClick={() => setIsProfileOpen(!isProfileOpen)}
                                className="p-2 text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-full transition-all duration-300 group"
                            >
                                <User className="w-5 h-5" />
                                <div className="absolute inset-0 bg-cyan-400/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
                            </motion.button>

                            {/* Profile Dropdown */}
                            <AnimatePresence>
                                {isProfileOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="absolute right-0 top-12 w-48 bg-black/90 backdrop-blur-xl border border-cyan-500/30 rounded-xl shadow-2xl shadow-cyan-500/20 p-2"
                                    >
                                        <div className="space-y-1">
                                            <motion.button
                                                whileHover={{ backgroundColor: 'rgba(6, 182, 212, 0.1)' }}
                                                className="w-full text-left px-3 py-2 text-gray-300 hover:text-cyan-400 rounded-lg transition-all duration-200 flex items-center space-x-2"
                                            >
                                                <User className="w-4 h-4" />
                                                <span>My Profile</span>
                                            </motion.button>
                                            <motion.button
                                                whileHover={{ backgroundColor: 'rgba(6, 182, 212, 0.1)' }}
                                                className="w-full text-left px-3 py-2 text-gray-300 hover:text-cyan-400 rounded-lg transition-all duration-200 flex items-center space-x-2"
                                            >
                                                <Settings className="w-4 h-4" />
                                                <span>Settings</span>
                                            </motion.button>
                                            <div className="border-t border-cyan-500/20 my-1"></div>
                                            <motion.button
                                                whileHover={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}
                                                className="w-full text-left px-3 py-2 text-gray-300 hover:text-red-400 rounded-lg transition-all duration-200"
                                            >
                                                Sign Out
                                            </motion.button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>

                        {/* Mobile Menu Button */}
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="lg:hidden p-2 text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-full transition-all duration-300"
                        >
                            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                        </motion.button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="lg:hidden overflow-hidden border-t border-cyan-500/20 mt-3"
                        >
                            {/* Mobile Search */}
                            <div className="py-3 border-b border-cyan-500/10">
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Search products..."
                                        className="w-full bg-black/30 border border-cyan-500/50 rounded-full py-2 px-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent backdrop-blur-sm"
                                    />
                                    <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-cyan-400 w-4 h-4" />
                                </div>
                            </div>

                            {/* Mobile Navigation */}
                            <nav className="py-3 space-y-2">
                                {menuItems.map((item, index) => (
                                    <motion.a
                                        key={item}
                                        href="#"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        whileHover={{ x: 5, color: "#22d3ee" }}
                                        className="block text-gray-300 hover:text-cyan-400 transition-all duration-300 font-medium py-2 px-3 rounded-lg hover:bg-cyan-500/10"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        {item}
                                    </motion.a>
                                ))}
                            </nav>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.header>
    )
}

export default Header