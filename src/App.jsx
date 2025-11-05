import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import Footer from './components/Footer'
import MainContent from './components/MainContent'
import Loading from './components/Loading'

function App() {
  const [cartCount, setCartCount] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  // const [showAllPhones, setShowAllPhones] = useState(false)

  const [currentPage, setCurrentPage] = useState(1)
  const phonesPerPage = 3  // 8 HP per halaman

  const phones = [
    { 
      id: 1, 
      name: 'iPhone 15 Pro Max', 
      category: 'Smartphone', 
      brand: 'Apple', 
      price: 24999000, 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbhXvCzvsxxL4_NUW69ab-o4-Ffvr9HF8l1w&s', 
      description: 'Smartphone flagship Apple dengan chip A17 Pro, layar Super Retina XDR 6.7 inci, dan kamera 48MP dengan computational photography terdepan.',
      features: [
        "Chip A17 Pro 3nm",
        "Kamera 48MP dengan sensor besar",
        "Dynamic Island",
        "Titanium design",
        "Action button",
        "USB-C dengan speeds hingga 10Gbps"
      ],
      specifications: {
        display: "6.7-inch Super Retina XDR",
        chipset: "A17 Pro",
        ram: "8GB",
        storage: "256GB/512GB/1TB",
        camera: "48MP Main + 12MP Ultra Wide + 12MP Telephoto",
        battery: "4422mAh",
        charging: "27W wired, 15W MagSafe",
        os: "iOS 17"
      }
    },
    { 
      id: 2, 
      name: 'Samsung Galaxy S24 Ultra', 
      category: 'Smartphone', 
      brand: 'Samsung', 
      price: 21999000, 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTckFq8XMMT2MBpcvKEhVNx2g5WHmL0m1nPFA&s', 
      description: 'Smartphone premium dengan S Pen, layar Dynamic AMOLED 2X, dan kamera 200MP dengan AI photography yang canggih.',
      features: [
        "S Pen terintegrasi",
        "Kamera 200MP dengan Nightography",
        "Galaxy AI",
        "Titanium frame",
        "Layar Adaptive 120Hz",
        "Snapdragon 8 Gen 3"
      ],
      specifications: {
        display: "6.8-inch Dynamic AMOLED 2X",
        chipset: "Snapdragon 8 Gen 3",
        ram: "12GB",
        storage: "256GB/512GB/1TB",
        camera: "200MP Main + 50MP Telephoto + 12MP Ultra Wide + 10MP Telephoto",
        battery: "5000mAh",
        charging: "45W wired, 15W wireless",
        os: "Android 14 with One UI 6.1"
      }
    },
    { 
      id: 3, 
      name: 'Asus ROG Phone 8', 
      category: 'Smartphone Gaming', 
      brand: 'Asus', 
      price: 16999000, 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf8GrG2U_4dtBMqyB3iYksv8SJAqQshbaoxQ&s', 
      description: 'HP gaming dengan Snapdragon 8 Gen 3, sistem pendingin khusus, dan layar 165Hz untuk pengalaman gaming terbaik.',
      features: [
        "Snapdragon 8 Gen 3 for Galaxy",
        "AirTrigger 6",
        "Cooling system AeroActive Cooler X",
        "Layar AMOLED 165Hz",
        "Battery 6000mAh",
        "GameFX audio system"
      ],
      specifications: {
        display: "6.78-inch AMOLED 165Hz",
        chipset: "Snapdragon 8 Gen 3",
        ram: "16GB/24GB",
        storage: "512GB/1TB",
        camera: "50MP Main + 13MP Ultra Wide + 8MP Macro",
        battery: "6000mAh",
        charging: "65W wired, 15W wireless",
        os: "Android 14 with ROG UI"
      }
    },
    { 
      id: 4, 
      name: 'Xiaomi 14 Ultra', 
      category: 'Smartphone', 
      brand: 'Xiaomi', 
      price: 15999000, 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeCCyBF50o5qyeTK7Ao1Wba0fTIou5vBIjqQ&s', 
      description: 'Kolaborasi Leica, performa tinggi, dan kamera kelas flagship dengan teknologi imaging terdepan.',
      features: [
        "Leica Summilux lens",
        "Snapdragon 8 Gen 3",
        "Layar LTPO AMOLED 120Hz",
        "HyperOS",
        "Dual-way satellite communication",
        "120W HyperCharge"
      ],
      specifications: {
        display: "6.73-inch LTPO AMOLED 120Hz",
        chipset: "Snapdragon 8 Gen 3",
        ram: "12GB/16GB",
        storage: "512GB/1TB",
        camera: "50MP Leica Main + 50MP Ultra Wide + 50MP Telephoto + 50MP Periscope",
        battery: "5300mAh",
        charging: "90W wired, 80W wireless",
        os: "Android 14 with HyperOS"
      }
    },
    { 
      id: 5, 
      name: 'Google Pixel 8 Pro', 
      category: 'Smartphone', 
      brand: 'Google', 
      price: 18999000, 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqdRGOfnNFBSiW5nEYeY3a-4NL0ZX48-6lSA&s', 
      description: 'Kamera computational photography terbaik dengan Tensor G3 dan fitur AI yang revolusioner.',
      features: [
        "Google Tensor G3",
        "Magic Editor",
        "Best Take",
        "Audio Magic Eraser",
        "Face Unblur",
        "7 years of OS updates"
      ],
      specifications: {
        display: "6.7-inch LTPO OLED 120Hz",
        chipset: "Google Tensor G3",
        ram: "12GB",
        storage: "128GB/256GB/512GB/1TB",
        camera: "50MP Main + 48MP Ultra Wide + 48MP Telephoto",
        battery: "5050mAh",
        charging: "30W wired, 23W wireless",
        os: "Android 14"
      }
    },
    { 
      id: 6, 
      name: 'OPPO Find X7 Ultra', 
      category: 'Smartphone', 
      brand: 'OPPO', 
      price: 14999000, 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGWeQy2ASGlzTiGv3YZEFVma4w0M7SX4Tm_Q&s', 
      description: 'Kamera ganda periskop dan desain premium dengan teknologi Hasselblad untuk fotografi profesional.',
      features: [
        "Dual periscope telephoto",
        "Hasselblad camera system",
        "Snapdragon 8 Gen 3",
        "Layar ProXDR",
        "100W SuperVOOC",
        "Waterproof design"
      ],
      specifications: {
        display: "6.82-inch LTPO AMOLED 120Hz",
        chipset: "Snapdragon 8 Gen 3",
        ram: "12GB/16GB",
        storage: "256GB/512GB",
        camera: "50MP Main + 50MP Ultra Wide + 50MP Telephoto + 50MP Periscope",
        battery: "5000mAh",
        charging: "100W wired, 50W wireless",
        os: "Android 14 with ColorOS 14"
      }
    },
    { 
      id: 7, 
      name: 'vivo X100 Pro', 
      category: 'Smartphone', 
      brand: 'vivo', 
      price: 14999000, 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTusPpwYTMjxdka_-BLGAfPeryYRNzDzNqmzA&s', 
      description: 'Zeiss optics, performa fotografi malam yang unggul dengan chip MediaTek Dimensity terbaru.',
      features: [
        "Zeiss Vario-Tessar lens",
        "MediaTek Dimensity 9300",
        "Layar AMOLED 120Hz",
        "100W FlashCharge",
        "IP68 water resistance",
        "Professional portrait mode"
      ],
      specifications: {
        display: "6.78-inch AMOLED 120Hz",
        chipset: "MediaTek Dimensity 9300",
        ram: "12GB/16GB",
        storage: "256GB/512GB",
        camera: "50MP Main + 50MP Ultra Wide + 50MP Telephoto",
        battery: "5400mAh",
        charging: "100W wired, 50W wireless",
        os: "Android 14 with Funtouch OS 14"
      }
    },
    { 
      id: 8, 
      name: 'realme GT 6', 
      category: 'Smartphone', 
      brand: 'realme', 
      price: 7999000, 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK8uPMw4qmNbhFdvR-kk6I0V65If4mUTebpg&s', 
      description: 'Performa kencang dengan harga kompetitif dan layar cerah untuk pengalaman multimedia terbaik.',
      features: [
        "Snapdragon 8s Gen 3",
        "Layar 6000 nits peak brightness",
        "120W SuperDart Charge",
        "Dual stereo speakers",
        "VC cooling system",
        "AI photography"
      ],
      specifications: {
        display: "6.78-inch AMOLED 120Hz",
        chipset: "Snapdragon 8s Gen 3",
        ram: "12GB/16GB",
        storage: "256GB/512GB",
        camera: "50MP Main + 8MP Ultra Wide + 2MP Macro",
        battery: "5500mAh",
        charging: "120W wired",
        os: "Android 14 with realme UI 5.0"
      }
    },
    { 
      id: 9, 
      name: 'POCO F6 Pro', 
      category: 'Smartphone', 
      brand: 'POCO', 
      price: 7499000, 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3VH5dw39I0qkUb0uykNVKcs7f_tJkcW1IJg&s', 
      description: 'Snapdragon kelas flagship dengan fast charging super cepat dan performa gaming yang mumpuni.',
      features: [
        "Snapdragon 8 Gen 2",
        "120W HyperCharge",
        "Layar CrystalRes AMOLED",
        "LiquidCool technology",
        "Dolby Atmos speakers",
        "X-axis linear motor"
      ],
      specifications: {
        display: "6.67-inch AMOLED 120Hz",
        chipset: "Snapdragon 8 Gen 2",
        ram: "12GB/16GB",
        storage: "256GB/512GB",
        camera: "64MP Main + 8MP Ultra Wide + 2MP Macro",
        battery: "5000mAh",
        charging: "120W wired",
        os: "Android 14 with MIUI 14 for POCO"
      }
    },
    { 
      id: 10, 
      name: 'Sony Xperia 1 V', 
      category: 'Smartphone', 
      brand: 'Sony', 
      price: 17999000, 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9x44OqB7KhKTCuG4Gu1DowK52kQMsbYpxsA&s', 
      description: 'Layar 4K OLED dan kontrol kamera profesional dengan teknologi Exmor RS untuk kreator konten.',
      features: [
        "4K HDR OLED 120Hz",
        "Exmor RS sensor",
        "CinemaWide 21:9",
        "3.5mm audio jack",
        "Creator mode",
        "Videography pro"
      ],
      specifications: {
        display: "6.5-inch 4K HDR OLED 120Hz",
        chipset: "Snapdragon 8 Gen 2",
        ram: "12GB",
        storage: "256GB/512GB",
        camera: "48MP Main + 12MP Ultra Wide + 12MP Telephoto",
        battery: "5000mAh",
        charging: "30W wired, 15W wireless",
        os: "Android 14"
      }
    },
    { 
      id: 11, 
      name: 'Infinix Zero 30', 
      category: 'Smartphone', 
      brand: 'Infinix', 
      price: 4499000, 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNI6SasswyFVNqJtpEU8ul1OBQT-s47Cf_5g&s', 
      description: 'Value terbaik untuk vlogging dengan kamera depan 50MP dan performa yang handal untuk sehari-hari.',
      features: [
        "50MP front camera",
        "MediaTek Dimensity 8020",
        "Curved AMOLED display",
        "68W fast charging",
        "5G connectivity",
        "Vlogging features"
      ],
      specifications: {
        display: "6.78-inch AMOLED 144Hz",
        chipset: "MediaTek Dimensity 8020",
        ram: "8GB/12GB",
        storage: "256GB",
        camera: "108MP Main + 13MP Ultra Wide + 2MP Depth",
        battery: "5000mAh",
        charging: "68W wired",
        os: "Android 13 with XOS 13"
      }
    },
    { 
      id: 12, 
      name: 'Tecno Phantom X2 Pro', 
      category: 'Smartphone', 
      brand: 'Tecno', 
      price: 7999000, 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8WQMwPU-qomxAZIElO6V5gtM1MVwhNht2Pw&s', 
      description: 'Lensa potret retractable unik dan desain menarik dengan performa MediaTek Dimensity terbaru.',
      features: [
        "Retractable portrait lens",
        "MediaTek Dimensity 9000",
        "Layar AMOLED 120Hz",
        "45W fast charging",
        "Moonlight echo design",
        "AI scene detection"
      ],
      specifications: {
        display: "6.8-inch AMOLED 120Hz",
        chipset: "MediaTek Dimensity 9000",
        ram: "12GB",
        storage: "256GB",
        camera: "50MP Main + 50MP Retractable Portrait + 13MP Ultra Wide",
        battery: "5160mAh",
        charging: "45W wired",
        os: "Android 12 with HIOS 12"
      }
    },
    { 
      id: 13, 
      name: 'Nubia RedMagic 9 Pro', 
      category: 'Smartphone Gaming', 
      brand: 'ZTE', 
      price: 13999000, 
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQs2_oghUIxT0f_AKsp13T3Hz9WTHKo0berA&s', 
      description: 'HP gaming dengan kipas internal dan trigger bahu, performa stabil untuk gaming marathon.',
      features: [
        "Internal cooling fan",
        "Shoulder triggers",
        "Snapdragon 8 Gen 3",
        "Layar Under-display camera",
        "Game Space 5.0",
        "520Hz touch sampling"
      ],
      specifications: {
        display: "6.8-inch AMOLED 120Hz",
        chipset: "Snapdragon 8 Gen 3",
        ram: "12GB/16GB/24GB",
        storage: "256GB/512GB/1TB",
        camera: "50MP Main + 50MP Ultra Wide + 2MP Macro",
        battery: "6500mAh",
        charging: "80W wired",
        os: "Android 14 with Redmagic OS 9"
      }
    },
    { 
      id: 14, 
      name: 'Nothing Phone (2)', 
      category: 'Smartphone', 
      brand: 'Nothing', 
      price: 8999000,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtH3G6Wh6YK5vXQjI2kvUMrdDeza0Bn1OT_Q&s', 
      description: 'Desain transparan ikonik dengan Glyph Interface dan performa flagship yang elegan.',
      features: [
        "Glyph Interface",
        "Snapdragon 8+ Gen 1",
        "Transparent design",
        "LTPO OLED display",
        "Nothing OS 2.0",
        "45W fast charging"
      ],
      specifications: {
        display: "6.7-inch LTPO OLED 120Hz",
        chipset: "Snapdragon 8+ Gen 1",
        ram: "8GB/12GB",
        storage: "128GB/256GB/512GB",
        camera: "50MP Main + 50MP Ultra Wide",
        battery: "4700mAh",
        charging: "45W wired, 15W wireless",
        os: "Android 13 with Nothing OS 2.0"
      }
    },
  ]

  // Hitung total halaman
  const totalPages = Math.ceil(phones.length / phonesPerPage)
  // Ambil data untuk halaman saat ini
  const indexOfLastPhone = currentPage * phonesPerPage
  const indexOfFirstPhone = indexOfLastPhone - phonesPerPage
  const currentPhones = phones.slice(indexOfFirstPhone, indexOfLastPhone)

  // Handler
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handlePageClick = (page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1)
  }

  if (isLoading) {
    return <Loading />
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-black">
      <Header cartCount={cartCount} />
      <MainContent 
        phones={currentPhones}  // ← PAKAI currentPhones, BUKAN displayedPhones
        onAddToCart={handleAddToCart}
        currentPage={currentPage}
        totalPages={totalPages}
        onNextPage={handleNextPage}
        onPrevPage={handlePrevPage}
        onPageClick={handlePageClick}
        totalPhones={phones.length}
      />
      <Footer />
    </div>
  )

  // return (
  //   <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-black">
  //     <Header cartCount={cartCount} />
  //     <MainContent 
  //       phones={displayedPhones} 
  //       onAddToCart={handleAddToCart}
  //       showAllPhones={showAllPhones}
  //       onShowMore={() => setShowAllPhones(!showAllPhones)}
  //       totalPhones={phones.length}
  //     />
  //     <Footer />
  //   </div>
  // )
}

export default App