import { motion } from 'framer-motion'
import { Crown, Mail, Phone, MapPin, Facebook, Twitter, Instagram, MessageCircle } from 'lucide-react'

const Footer = () => {
    const socialIcons = [Facebook, Twitter, Instagram, MessageCircle]
    const quickLinks = ['Home', 'Products', 'About Us', 'Contact', 'Support', 'Blog']
    const categories = ['Smartphones', 'Tablets', 'Accessories', 'Smart Watches', 'Gaming Phones']
    const customerService = ['Shipping Info', 'Returns', 'Size Guide', 'FAQ', 'Privacy Policy']

    return (
        <motion.footer
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-b from-gray-900 to-black border-t border-cyan-500/30 mt-16"
        >
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                    {/* Brand */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-2"
                    >
                        <div className="flex items-center space-x-3 mb-4">
                            <motion.div
                                whileHover={{ rotate: 15, scale: 1.1 }}
                                transition={{ type: "spring", bounce: 0.6 }}
                                className="relative"
                            >
                                <Crown className="w-8 h-8 text-amber-400" />
                                <motion.div
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    className="absolute inset-0 bg-amber-400/20 rounded-full blur-sm"
                                />
                            </motion.div>
                            <motion.span
                                className="text-2xl font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent"
                                whileHover={{ scale: 1.02 }}
                            >
                                RegarStore
                            </motion.span>
                        </div>
                        {/* ... */}
                    </motion.div>

                    {/* Quick Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <h3 className="font-semibold text-cyan-400 mb-4 text-lg">Quick Links</h3>
                        <ul className="space-y-3">
                            {quickLinks.map((link, index) => (
                                <motion.li
                                    key={link}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 + 0.5 }}
                                >
                                    <motion.a
                                        href="#"
                                        whileHover={{ x: 5, color: "#22d3ee" }}
                                        className="text-gray-400 hover:text-cyan-400 transition-all duration-300 flex items-center space-x-2 group"
                                    >
                                        <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <span>{link}</span>
                                    </motion.a>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Categories */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                    >
                        <h3 className="font-semibold text-cyan-400 mb-4 text-lg">Categories</h3>
                        <ul className="space-y-3">
                            {categories.map((category, index) => (
                                <motion.li
                                    key={category}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 + 0.7 }}
                                >
                                    <motion.a
                                        href="#"
                                        whileHover={{ x: 5, color: "#22d3ee" }}
                                        className="text-gray-400 hover:text-cyan-400 transition-all duration-300 flex items-center space-x-2 group"
                                    >
                                        <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <span>{category}</span>
                                    </motion.a>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                    >
                        <h3 className="font-semibold text-cyan-400 mb-4 text-lg">Contact Us</h3>
                        <div className="space-y-3">
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.9 }}
                                className="flex items-center space-x-3 text-gray-400 hover:text-cyan-400 transition-colors group"
                            >
                                <Mail className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                                <span className="text-sm">support@regarstore.com</span>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 1.0 }}
                                className="flex items-center space-x-3 text-gray-400 hover:text-cyan-400 transition-colors group"
                            >
                                <Phone className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                                <span className="text-sm">+1 (555) 123-4567</span>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 1.1 }}
                                className="flex items-center space-x-3 text-gray-400 hover:text-cyan-400 transition-colors group"
                            >
                                <MapPin className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                                <span className="text-sm">123 Bandung Street, Digital City</span>
                            </motion.div>
                        </div>

                        {/* Customer Service */}
                        <h3 className="font-semibold text-cyan-400 mb-4 mt-6 text-lg">Support</h3>
                        <ul className="space-y-2">
                            {customerService.map((service, index) => (
                                <motion.li
                                    key={service}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ delay: index * 0.1 + 1.2 }}
                                >
                                    <motion.a
                                        href="#"
                                        whileHover={{ x: 3, color: "#22d3ee" }}
                                        className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm"
                                    >
                                        {service}
                                    </motion.a>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                {/* Bottom */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 1.4 }}
                    className="border-t border-cyan-500/20 mt-8 pt-8 text-center"
                >
                    <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
                        <p className="text-gray-400 text-sm">
                            &copy; 2025 RegarStore. All rights reserved. | UTS React - Premium Regar Store
                        </p>
                        <div className="flex space-x-6 text-sm text-gray-400">
                            <motion.a
                                href="#"
                                whileHover={{ color: "#22d3ee" }}
                                className="hover:text-cyan-400 transition-colors"
                            >
                                Privacy Policy
                            </motion.a>
                            <motion.a
                                href="#"
                                whileHover={{ color: "#22d3ee" }}
                                className="hover:text-cyan-400 transition-colors"
                            >
                                Terms of Service
                            </motion.a>
                            <motion.a
                                href="#"
                                whileHover={{ color: "#22d3ee" }}
                                className="hover:text-cyan-400 transition-colors"
                            >
                                Cookie Policy
                            </motion.a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.footer>
    )
}

export default Footer