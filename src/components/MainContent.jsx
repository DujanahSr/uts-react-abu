import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Info, Heart, MessageCircle, ShoppingCart, X, Send, Clock,
  Crown, Star, Cpu, Battery, Camera, Monitor, ChevronDown, ChevronUp,
  Smartphone, Zap
} from 'lucide-react'

const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(price)
}
const PhoneCard = ({ phone, index, onAddToCart }) => {
  const [isLiked, setIsLiked] = useState(false)
  const [showInfoModal, setShowInfoModal] = useState(false)
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [showCommentSection, setShowCommentSection] = useState(false)


  const handleAddComment = (e) => {
    e.preventDefault()
    if (newComment.trim()) {
      const comment = {
        id: Date.now(),
        text: newComment,
        timestamp: new Date().toLocaleString('id-ID', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        date: new Date(),
        time: new Date().toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit'
        })
      }
      setComments(prev => [comment, ...prev])
      setNewComment('')
    }
  }

  const getLatestComment = () => {
    return comments.length > 0 ? comments[0] : null
  }

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
        type: "spring",
        bounce: 0.4
      }
    },
    hover: {
      scale: 1.02,
      y: -5,
      transition: {
        duration: 0.3,
      }
    }
  }

  const modalVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        type: "spring",
        bounce: 0.5
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: { duration: 0.3 }
    }
  }

  return (
    <>
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        whileHover="hover"
        className="group bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-amber-500/20 overflow-hidden shadow-xl hover:shadow-amber-500/20 transition-all duration-300 w-full"
      >
        {/* Image Container */}
        <div className="relative overflow-hidden">
          <motion.img
            src={phone.image}
            alt={phone.name}
            className="w-full h-48 sm:h-56 object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          {/* Price Badge */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="absolute top-3 right-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg"
          >
            {formatPrice(phone.price)}
          </motion.div>

          {/* Like Button */}
          <motion.button
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsLiked(!isLiked)}
            className={`absolute top-3 left-3 p-2 rounded-full backdrop-blur-md ${isLiked
              ? 'bg-red-500/20 text-red-400 border border-red-400/50'
              : 'bg-white/10 text-white border border-white/20'
              }`}
          >
            <Heart size={16} fill={isLiked ? 'currentColor' : 'none'} />
          </motion.button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2 flex-1 mr-2">
              {phone.name}
            </h3>
            <div className="flex items-center space-x-1 text-amber-400 flex-shrink-0">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-semibold">4.8</span>
            </div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-300 text-sm">{phone.brand}</span>
            <span className="text-amber-400 text-xs font-semibold bg-amber-400/10 px-2 py-1 rounded-full">
              {phone.category}
            </span>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-2 mb-4 p-3 bg-gradient-to-r from-amber-500/5 to-orange-500/5 rounded-lg border border-amber-500/10">
            <div className="text-center">
              <Cpu className="w-4 h-4 text-amber-400 mx-auto mb-1" />
              <div className="text-xs text-amber-400 font-semibold">{phone.specifications.chipset.split(' ')[0]}</div>
              <div className="text-xs text-gray-400">Chipset</div>
            </div>
            <div className="text-center border-x border-amber-500/20">
              <Camera className="w-4 h-4 text-amber-400 mx-auto mb-1" />
              <div className="text-xs text-amber-400 font-semibold">{phone.specifications.camera.split(' ')[0]}</div>
              <div className="text-xs text-gray-400">Camera</div>
            </div>
            <div className="text-center">
              <Battery className="w-4 h-4 text-amber-400 mx-auto mb-1" />
              <div className="text-xs text-amber-400 font-semibold">{phone.specifications.battery}</div>
              <div className="text-xs text-gray-400">Battery</div>
            </div>
          </div>

          <p className="text-gray-300 text-sm mb-4 line-clamp-2">
            {phone.description}
          </p>

          {/* Latest Comment Preview */}
          {getLatestComment() && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-4 p-3 bg-white/5 rounded-lg border border-white/10 cursor-pointer hover:border-amber-400/30 transition-all duration-300"
              onClick={() => setShowCommentSection(true)}
            >
              <div className="flex items-start space-x-2">
                <MessageCircle className="w-4 h-4 text-amber-400 mt-1 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-300 truncate">
                    {getLatestComment().text}
                  </p>
                  <div className="flex items-center space-x-2 mt-1">
                    <Clock className="w-3 h-3 text-gray-500" />
                    <p className="text-xs text-gray-500">
                      {getLatestComment().timestamp}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Comment Section */}
          <AnimatePresence>
            {showCommentSection && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mb-4 p-3 bg-white/5 rounded-xl border border-amber-500/20"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-semibold text-amber-400 flex items-center space-x-2">
                    <MessageCircle className="w-4 h-4" />
                    <span>Komentar ({comments.length})</span>
                  </h4>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setShowCommentSection(false)}
                    className="text-gray-400 hover:text-amber-400 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </motion.button>
                </div>

                {/* Comment Input */}
                <form onSubmit={handleAddComment} className="mb-3">
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                      <MessageCircle className="w-4 h-4 text-amber-400" />
                    </div>
                    <input
                      type="text"
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Tulis komentar Anda..."
                      className="w-full p-3 pl-10 pr-12 bg-white/5 border border-amber-500/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 text-white placeholder-gray-400 transition-all duration-300 text-sm"
                      maxLength={100}
                    />
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white p-2 rounded-lg transition-all duration-300"
                    >
                      <Send className="w-4 h-4" />
                    </motion.button>
                  </div>
                </form>

                {/* Comments List */}
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {comments.length > 0 ? (
                    comments.map((comment) => (
                      <motion.div
                        key={comment.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="p-2 bg-black/20 rounded-lg border border-amber-500/10"
                      >
                        <p className="text-sm text-gray-200 mb-1">{comment.text}</p>
                        <div className="flex items-center space-x-2 text-xs text-gray-400">
                          <Clock className="w-3 h-3" />
                          <span>{comment.timestamp}</span>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <div className="text-center py-2">
                      <MessageCircle className="w-6 h-6 text-gray-500 mx-auto mb-1" />
                      <p className="text-sm text-gray-400 italic">
                        Belum ada komentar. Jadilah yang pertama!
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Buttons */}
          <div className="flex justify-between items-center pt-4 border-t border-amber-500/20">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowInfoModal(true)}
              className="p-2 text-amber-400 hover:bg-amber-400/10 rounded-xl transition-all duration-300"
              title="View Details"
            >
              <Info size={20} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowCommentSection(!showCommentSection)}
              className="p-2 text-blue-400 hover:bg-blue-400/10 rounded-xl transition-all duration-300 relative"
              title={showCommentSection ? "Tutup Komentar" : "Buka Komentar"}
            >
              <MessageCircle size={20} />
              {comments.length > 0 && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full" />
              )}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onAddToCart}
              className="p-2 text-green-400 hover:bg-green-400/10 rounded-xl transition-all duration-300"
              title="Add to Cart"
            >
              <ShoppingCart size={20} />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Info Modal */}
      <AnimatePresence>
        {showInfoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 z-50"
            onClick={() => setShowInfoModal(false)}
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-amber-500/30 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                {/* Close Button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowInfoModal(false)}
                  className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 bg-black/50 backdrop-blur-md text-white p-2 rounded-full border border-white/20 hover:border-red-400 hover:text-red-400 transition-colors"
                >
                  <X size={20} />
                </motion.button>

                <img
                  src={phone.image}
                  alt={phone.name}
                  className="w-full h-48 sm:h-64 md:h-80 object-cover"
                />
              </div>

              <div className="p-4 sm:p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                  <div className="flex-1">
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">{phone.name}</h2>
                    <div className="flex items-center space-x-4 text-gray-300 flex-wrap gap-2">
                      <div className="flex items-center space-x-1">
                        <Crown className="w-4 h-4 text-amber-400" />
                        <span className="text-amber-400">{phone.brand}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-amber-400 fill-current" />
                        <span>4.8 Rating</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                      {formatPrice(phone.price)}
                    </div>
                  </div>
                </div>

                {/* Specifications Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-white/5 rounded-xl p-3 sm:p-4 text-center border border-amber-500/20"
                  >
                    <Monitor className="w-6 h-6 sm:w-8 sm:h-8 text-amber-400 mx-auto mb-2" />
                    <div className="text-base sm:text-lg font-bold text-white">{phone.specifications.display.split(' ')[0]}</div>
                    <div className="text-xs sm:text-sm text-gray-400">Layar</div>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-white/5 rounded-xl p-3 sm:p-4 text-center border border-amber-500/20"
                  >
                    <Cpu className="w-6 h-6 sm:w-8 sm:h-8 text-green-400 mx-auto mb-2" />
                    <div className="text-base sm:text-lg font-bold text-white">{phone.specifications.chipset.split(' ')[0]}</div>
                    <div className="text-xs sm:text-sm text-gray-400">Chipset</div>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-white/5 rounded-xl p-3 sm:p-4 text-center border border-amber-500/20"
                  >
                    <Camera className="w-6 h-6 sm:w-8 sm:h-8 text-blue-400 mx-auto mb-2" />
                    <div className="text-base sm:text-lg font-bold text-white">{phone.specifications.camera.split(' ')[0]}</div>
                    <div className="text-xs sm:text-sm text-gray-400">Kamera</div>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-white/5 rounded-xl p-3 sm:p-4 text-center border border-amber-500/20"
                  >
                    <Battery className="w-6 h-6 sm:w-8 sm:h-8 text-purple-400 mx-auto mb-2" />
                    <div className="text-base sm:text-lg font-bold text-white">{phone.specifications.battery}</div>
                    <div className="text-xs sm:text-sm text-gray-400">Baterai</div>
                  </motion.div>
                </div>

                {/* Description & Features */}
                <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
                  <div>
                    <h3 className="text-xl font-semibold text-amber-400 mb-3 sm:mb-4">Deskripsi</h3>
                    <p className="text-gray-300 leading-relaxed text-sm sm:text-base">{phone.description}</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-amber-400 mb-3 sm:mb-4">Fitur Utama</h3>
                    <ul className="space-y-2">
                      {phone.features.map((feature, index) => (
                        <motion.li
                          key={feature}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center space-x-3 text-gray-300 text-sm sm:text-base"
                        >
                          <div className="w-2 h-2 bg-amber-400 rounded-full flex-shrink-0" />
                          <span>{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Comments Section in Modal */}
                <div className="border-t border-amber-500/20 pt-4 sm:pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-amber-400">Ulasan Pelanggan</h3>
                    <span className="text-amber-400 text-sm">{comments.length} komentar</span>
                  </div>

                  {/* Comment Input in Modal */}
                  <form onSubmit={handleAddComment} className="mb-4 sm:mb-6">
                    <div className="relative">
                      <div className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2">
                        <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
                      </div>
                      <input
                        type="text"
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Bagikan pendapat Anda tentang produk ini..."
                        className="w-full p-3 sm:p-4 pl-10 sm:pl-12 pr-14 sm:pr-16 bg-white/5 border border-amber-500/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 text-white placeholder-gray-400 transition-all duration-300 text-sm sm:text-base"
                        maxLength={120}
                      />
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white p-2 rounded-lg transition-all duration-300 flex items-center space-x-1 px-3 sm:px-4"
                      >
                        <Send className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="text-xs sm:text-sm">Post</span>
                      </motion.button>
                    </div>
                  </form>

                  {/* Comments List in Modal */}
                  <div className="space-y-3 max-h-60 sm:max-h-80 overflow-y-auto">
                    {comments.length > 0 ? (
                      comments.map((comment) => (
                        <motion.div
                          key={comment.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-white/5 rounded-xl p-3 sm:p-4 border border-amber-500/20 hover:border-amber-400/30 transition-all duration-300"
                        >
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                              <MessageCircle className="w-4 h-4 text-white" />
                            </div>
                            <div className="flex-1">
                              <p className="text-gray-200 mb-2 text-sm sm:text-base">{comment.text}</p>
                              <div className="flex items-center space-x-4 text-xs text-gray-400">
                                <div className="flex items-center space-x-1">
                                  <Clock className="w-3 h-3" />
                                  <span>{comment.timestamp}</span>
                                </div>
                                <span>{comment.time}</span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))
                    ) : (
                      <div className="text-center py-6 sm:py-8">
                        <MessageCircle className="w-10 h-10 sm:w-12 sm:h-12 text-gray-600 mx-auto mb-3" />
                        <p className="text-gray-400 text-sm sm:text-base">Belum ada ulasan. Jadilah yang pertama berbagi pengalaman!</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-amber-500/20">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onAddToCart}
                    className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white py-3 sm:py-4 px-4 sm:px-6 rounded-xl font-semibold text-base sm:text-lg transition-all duration-300 shadow-lg shadow-amber-500/25"
                  >
                    Tambah ke Keranjang
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowInfoModal(false)}
                    className="flex-1 bg-white/10 text-white py-3 sm:py-4 px-4 sm:px-6 rounded-xl font-semibold text-base sm:text-lg border border-amber-500/20 hover:bg-white/20 transition-all"
                  >
                    Tutup
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

const MainContent = ({ 
  phones, 
  onAddToCart, 
  currentPage, 
  totalPages, 
  onNextPage, 
  onPrevPage, 
  onPageClick, 
  totalPhones 
}) => {
  return (
    <main className="container mx-auto px-3 sm:px-4 py-6 sm:py-8">
      <motion.div
        className="text-center mb-8 sm:mb-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex items-center justify-center space-x-2 sm:space-x-3 mb-3 sm:mb-4">
          <motion.div
            animate={{ rotate: [0, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Crown className="w-6 h-6 sm:w-8 sm:h-8 text-amber-400" />
          </motion.div>
          <motion.h1
            className="text-2xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            Premium Smartphone Collection
          </motion.h1>
          <motion.div
            animate={{ rotate: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
          >
            <Crown className="w-6 h-6 sm:w-8 sm:h-8 text-amber-400" />
          </motion.div>
        </div>
        <motion.p
          className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-lg px-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Temukan smartphone terbaru dari brand ternama dengan kualitas terbaik dan harga kompetitif
        </motion.p>
      </motion.div>

      {/* Carousel Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mb-8 sm:mb-12"
      >
        <div className="relative bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl border border-cyan-500/20 p-4 sm:p-6">
          <h3 className="text-xl sm:text-2xl font-bold text-cyan-400 text-center mb-4 sm:mb-6">
            Featured Collection
          </h3>

          <div className="relative overflow-hidden rounded-xl">
            <motion.div
              className="flex space-x-6"
              animate={{
                x: [0, -1024, -2048, -3072, 0]
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              {/* Gambar 1 - iPhone */}
              <div className="flex-shrink-0 w-80 sm:w-96 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border border-cyan-500/30 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop"
                  alt="iPhone 15 Pro"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4 text-center">
                  <h4 className="text-white font-bold text-lg mb-2">iPhone 15 Pro</h4>
                  <p className="text-cyan-400 text-sm">Titanium Design</p>
                  <p className="text-cyan-400 font-bold text-lg mt-2">Rp 18.999.000</p>
                </div>
              </div>

              {/* Gambar 2 - Samsung */}
              <div className="flex-shrink-0 w-80 sm:w-96 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border border-cyan-500/30 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=300&fit=crop"
                  alt="Samsung Galaxy S24"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4 text-center">
                  <h4 className="text-white font-bold text-lg mb-2">Samsung Galaxy S24</h4>
                  <p className="text-cyan-400 text-sm">AI Powered</p>
                  <p className="text-cyan-400 font-bold text-lg mt-2">Rp 14.999.000</p>
                </div>
              </div>

              {/* Gambar 3 - Google Pixel */}
              <div className="flex-shrink-0 w-80 sm:w-96 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border border-cyan-500/30 overflow-hidden">
                <img
                  src="data:image/jpeg;base64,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"
                  alt="Google Pixel 8"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4 text-center">
                  <h4 className="text-white font-bold text-lg mb-2">Google Pixel 8 Pro</h4>
                  <p className="text-cyan-400 text-sm">Best Camera</p>
                  <p className="text-cyan-400 font-bold text-lg mt-2">Rp 12.999.000</p>
                </div>
              </div>

              {/* Duplicate untuk infinite loop */}
              {/* Gambar 1 - iPhone */}
              <div className="flex-shrink-0 w-80 sm:w-96 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border border-cyan-500/30 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop"
                  alt="iPhone 15 Pro"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4 text-center">
                  <h4 className="text-white font-bold text-lg mb-2">iPhone 15 Pro</h4>
                  <p className="text-cyan-400 text-sm">Titanium Design</p>
                  <p className="text-cyan-400 font-bold text-lg mt-2">Rp 18.999.000</p>
                </div>
              </div>

              {/* Gambar 2 - Samsung */}
              <div className="flex-shrink-0 w-80 sm:w-96 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border border-cyan-500/30 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=300&fit=crop"
                  alt="Samsung Galaxy S24"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4 text-center">
                  <h4 className="text-white font-bold text-lg mb-2">Samsung Galaxy S24</h4>
                  <p className="text-cyan-400 text-sm">AI Powered</p>
                  <p className="text-cyan-400 font-bold text-lg mt-2">Rp 14.999.000</p>
                </div>
              </div>
            </motion.div>

            {/* Gradient Overlay untuk efek fade */}
            <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-gray-900 to-transparent"></div>
            <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-gray-900 to-transparent"></div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-6">
            {[0, 1, 2].map((dot) => (
              <motion.div
                key={dot}
                className="w-3 h-3 rounded-full bg-cyan-500/30 cursor-pointer"
                whileHover={{ scale: 1.2 }}
                animate={{
                  scale: dot === 0 ? 1.2 : 1,
                  backgroundColor: dot === 0 ? '#06b6d4' : 'rgba(6, 182, 212, 0.3)'
                }}
              />
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8"
        layout
      >
        {phones.map((phone, index) => (
          <PhoneCard
            key={phone.id}
            phone={phone}
            index={index}
            onAddToCart={onAddToCart}
          />
        ))}
      </motion.div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <motion.div
          className="flex justify-center items-center space-x-2 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {/* Previous */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onPrevPage}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              currentPage === 1
                ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                : 'bg-amber-500 text-white hover:bg-amber-600'
            }`}
          >
            Previous
          </motion.button>

          {/* Page Numbers */}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <motion.button
              key={page}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onPageClick(page)}
              className={`w-10 h-10 rounded-full font-semibold transition-all ${
                currentPage === page
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              {page}
            </motion.button>
          ))}

          {/* Next */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNextPage}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              currentPage === totalPages
                ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                : 'bg-amber-500 text-white hover:bg-amber-600'
            }`}
          >
            Next
          </motion.button>
        </motion.div>
      )}

      {/* Info */}
      <motion.p
        className="text-center text-gray-400 mt-4 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Menampilkan {phones.length} dari {totalPhones} produk • Halaman {currentPage} dari {totalPages}
      </motion.p>
    </main>
  )
}

export default MainContent