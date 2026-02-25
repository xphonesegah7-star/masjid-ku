import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  BookOpen, 
  Heart, 
  Users, 
  ChevronLeft, 
  ChevronRight,
  Instagram,
  Facebook,
  Youtube
} from 'lucide-react';

// --- DATA PROGRAM ---
const programs = [
  {
    title: "TPA (Taman Pendidikan Al-Qur'an)",
    description: "Program belajar mengaji dan pemahaman dasar Islam untuk anak-anak usia 5-12 tahun.",
    icon: <BookOpen className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Santunan Anak Yatim",
    description: "Penyaluran bantuan rutin dan pembinaan bagi anak-anak yatim di lingkungan sekitar masjid.",
    icon: <Heart className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Kajian Rutin",
    description: "Kajian mingguan bersama ustadz-ustadz kompeten membahas fiqih, aqidah, dan akhlak.",
    icon: <Users className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1590076215667-875d4ef2d7ee?auto=format&fit=crop&q=80&w=800"
  }
];

// --- DATA CAROUSEL ---
const slides = [
  {
    image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&q=80&w=1920",
    title: "Selamat Datang di Masjid Nurul Huda",
    subtitle: "Gunung Sari, Segah, Berau"
  },
  {
    image: "https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&q=80&w=1920",
    title: "Kajian Islam Mingguan",
    subtitle: "Memperdalam Ilmu, Mempererat Ukhuwah"
  },
  {
    image: "https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&q=80&w=1920",
    title: "Program Pemberdayaan Umat",
    subtitle: "Dari Umat, Oleh Umat, Untuk Umat"
  }
];

// --- CUSTOM LOGO COMPONENT ---
const MosqueLogo = ({ className = "w-10 h-10" }) => (
  <div className={`${className} flex items-center justify-center`}>
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Hill/Base */}
      <path d="M10 90 Q50 70 90 90" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      
      {/* Main Building */}
      <path d="M25 80 V65 H75 V80" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* Dome */}
      <path d="M35 65 C35 45 65 45 65 65" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M50 45 V40" stroke="currentColor" strokeWidth="2" />
      <path d="M48 38 A3 3 0 1 1 52 38" stroke="currentColor" strokeWidth="1.5" fill="none" />
      
      {/* Minaret */}
      <path d="M75 80 V35 H85 V80" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M75 35 C75 25 85 25 85 35" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M80 25 V20" stroke="currentColor" strokeWidth="2" />
      <path d="M78 18 A2 2 0 1 1 82 18" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [currentSlide, setCurrentSlide] = React.useState(0);

  // Auto-slide carousel
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="min-h-screen flex flex-col">
      {/* 1. NAVBAR (Sticky) */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-masjid-green/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-3">
              <div className="text-masjid-green">
                <MosqueLogo className="w-12 h-12" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-masjid-green leading-none">NURUL HUDA</h1>
                <p className="text-[10px] uppercase tracking-widest text-masjid-gold font-semibold">Gunung Sari - Segah</p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#beranda" className="text-sm font-medium hover:text-masjid-green transition-colors">Beranda</a>
              <a href="#program" className="text-sm font-medium hover:text-masjid-green transition-colors">Program</a>
              <a href="#jadwal" className="text-sm font-medium hover:text-masjid-green transition-colors">Jadwal</a>
              <a href="#kontak" className="text-sm font-medium hover:text-masjid-green transition-colors">Kontak</a>
              <button className="bg-masjid-green text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-opacity-90 transition-all shadow-md">
                Donasi
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-masjid-green">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-masjid-green/10 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                <a href="#beranda" className="block text-lg font-serif" onClick={() => setIsMenuOpen(false)}>Beranda</a>
                <a href="#program" className="block text-lg font-serif" onClick={() => setIsMenuOpen(false)}>Program</a>
                <a href="#jadwal" className="block text-lg font-serif" onClick={() => setIsMenuOpen(false)}>Jadwal</a>
                <a href="#kontak" className="block text-lg font-serif" onClick={() => setIsMenuOpen(false)}>Kontak</a>
                <button className="w-full bg-masjid-green text-white py-3 rounded-xl font-medium">Donasi Sekarang</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* 2. CAROUSEL / HERO SECTION */}
      <section id="beranda" className="relative h-[60vh] md:h-[80vh] overflow-hidden bg-black">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-black/40 z-10" />
            <img 
              src={slides[currentSlide].image} 
              alt={slides[currentSlide].title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white text-center px-4">
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-masjid-gold font-medium tracking-[0.3em] uppercase text-xs md:text-sm mb-4"
              >
                {slides[currentSlide].subtitle}
              </motion.p>
              <motion.h2 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-4xl md:text-7xl font-serif mb-8 max-w-4xl"
              >
                {slides[currentSlide].title}
              </motion.h2>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <button className="border border-white/50 hover:bg-white hover:text-black px-8 py-3 rounded-full transition-all text-sm font-medium">
                  Pelajari Lebih Lanjut
                </button>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Controls */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-all"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-all"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {slides.map((_, idx) => (
            <button 
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1 transition-all rounded-full ${idx === currentSlide ? 'w-8 bg-masjid-gold' : 'w-4 bg-white/30'}`}
            />
          ))}
        </div>
      </section>

      {/* JADWAL SHALAT (Quick Info) */}
      <section id="jadwal" className="bg-masjid-green text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-center">
            {[
              { name: 'Subuh', time: '04:32' },
              { name: 'Terbit', time: '05:48' },
              { name: 'Dzuhur', time: '12:01' },
              { name: 'Ashar', time: '15:12' },
              { name: 'Maghrib', time: '18:05' },
              { name: 'Isya', time: '19:15' },
            ].map((sholat) => (
              <div key={sholat.name} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <p className="text-[10px] uppercase tracking-widest opacity-60 mb-1">{sholat.name}</p>
                <p className="text-xl font-serif font-bold">{sholat.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROGRAM UNGGULAN (Cards) */}
      <section id="program" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-masjid-gold font-medium tracking-[0.2em] uppercase text-sm mb-2">Layanan Kami</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-masjid-green">Program Unggulan Masjid</h3>
            <div className="w-24 h-1 bg-masjid-gold mx-auto mt-6 rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((program, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl overflow-hidden shadow-xl shadow-masjid-green/5 border border-masjid-green/5 group"
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={program.image} 
                    alt={program.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-2xl text-masjid-green shadow-lg">
                    {program.icon}
                  </div>
                </div>
                <div className="p-8">
                  <h4 className="text-2xl font-serif text-masjid-green mb-4">{program.title}</h4>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    {program.description}
                  </p>
                  <button className="text-masjid-green font-semibold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                    Selengkapnya <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TENTANG KAMI */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1590076215667-875d4ef2d7ee?auto=format&fit=crop&q=80&w=1000" 
              alt="Masjid Interior"
              className="rounded-[40px] shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-masjid-gold/10 rounded-full -z-0" />
            <div className="absolute -top-8 -left-8 w-32 h-32 bg-masjid-green/10 rounded-full -z-0" />
          </div>
          <div>
            <h2 className="text-masjid-gold font-medium tracking-[0.2em] uppercase text-sm mb-2">Tentang Kami</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-masjid-green mb-6">Membangun Peradaban dari Masjid</h3>
            <p className="text-slate-600 leading-relaxed mb-8 text-lg">
              Masjid Al-Ikhlas bukan sekadar tempat sujud, melainkan pusat pembinaan umat yang inklusif. Kami berkomitmen untuk menyediakan lingkungan yang nyaman bagi jamaah untuk beribadah dan belajar.
            </p>
            <div className="space-y-4">
              {[
                { label: 'Kapasitas Jamaah', value: '1.500+' },
                { label: 'Program Aktif', value: '12+' },
                { label: 'Tahun Berdiri', value: '1995' },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <span className="text-slate-500">{stat.label}</span>
                  <span className="text-xl font-serif font-bold text-masjid-green">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. GOOGLE MAPS (Iframe Placeholder) */}
      <section id="kontak" className="py-24 bg-masjid-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-1 space-y-8">
              <div>
                <h3 className="text-3xl font-serif text-masjid-green mb-6">Hubungi Kami</h3>
                <p className="text-slate-600 mb-8">
                  Silakan datang berkunjung atau hubungi kami melalui saluran komunikasi di bawah ini.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-masjid-green shadow-md shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-masjid-green">Alamat</p>
                    <p className="text-sm text-slate-500">Jl. Utama Gunung Sari RT 03 Kampung Gunung Sari Kecamatan Segah Kabupaten Berau 77361</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-masjid-green shadow-md shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-masjid-green">Telepon / WhatsApp</p>
                    <p className="text-sm text-slate-500">085751597774</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-masjid-green shadow-md shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-masjid-green">Email</p>
                    <p className="text-sm text-slate-500">mnurulhuda276@gmail.com</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <a href="#" className="w-10 h-10 bg-masjid-green text-white rounded-full flex items-center justify-center hover:bg-masjid-gold transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-masjid-green text-white rounded-full flex items-center justify-center hover:bg-masjid-gold transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-masjid-green text-white rounded-full flex items-center justify-center hover:bg-masjid-gold transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="md:col-span-2 space-y-4">
              <div className="w-full h-[450px] rounded-[40px] overflow-hidden shadow-2xl border-8 border-white relative group">
                {/* Google Maps Iframe */}
                <iframe 
                  src="https://maps.google.com/maps?q=Masjid%20Nurul%20Huda%20Gunung%20Sari%20Segah%20Berau%20Kaltim&t=&z=16&ie=UTF8&iwloc=&output=embed" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy"
                  title="Lokasi Masjid Nurul Huda"
                ></iframe>
                
                {/* Overlay Button for Mobile/Desktop to open real link */}
                <div className="absolute bottom-6 right-6 z-20">
                  <a 
                    href="https://maps.app.goo.gl/n6eVxf6UTxv2Rhpi9" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-white text-masjid-green px-6 py-3 rounded-2xl shadow-2xl font-bold flex items-center gap-2 hover:bg-masjid-green hover:text-white transition-all transform hover:scale-105"
                  >
                    <MapPin className="w-5 h-5" />
                    Petunjuk Arah (Google Maps)
                  </a>
                </div>
              </div>
              <p className="text-xs text-slate-400 text-center italic">
                Klik tombol "Petunjuk Arah" untuk membuka rute di aplikasi Google Maps Anda.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-masjid-green text-white py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="text-white">
              <MosqueLogo className="w-10 h-10" />
            </div>
            <h2 className="text-xl font-serif font-bold tracking-wider">MASJID NURUL HUDA</h2>
          </div>
          <p className="text-white/60 text-sm mb-8 max-w-md mx-auto italic">
            "Menebar Cahaya Petunjuk, Membangun Umat yang Bertaqwa."
          </p>
          <div className="w-full h-px bg-white/10 mb-8" />
          <p className="text-white/40 text-[10px] tracking-[0.2em] uppercase">
            &copy; {new Date().getFullYear()} Masjid Nurul Huda Gunung Sari
          </p>
        </div>
      </footer>
    </div>
  );
}
