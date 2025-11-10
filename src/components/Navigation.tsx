import { useState, useEffect } from 'react'

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/65 backdrop-blur-sm ' : 'bg-transparent'
    }`}>
      <div className="flex justify-between items-center px-4 md:px-12 py-4 md:py-3 max-w-[1920px] mx-auto">
        <a href="#home" className="text-xl md:text-2xl font-bold text-black">Ruthiksha Reddy</a>
        <div className="hidden md:flex gap-8 text-sm">
          <a href="#home" className="text-gray-800 transition">Home</a>
          <a href="#about" className="text-gray-800 transition">About</a>
          <a href="#experience" className="text-gray-800 transition">Experience</a>
          <a href="#skills" className="text-gray-800 transition">Skills</a>
        </div>
        <a href="mailto:ruthikshareddyyenugu@gmail.com" className="bg-black text-white px-4 md:px-6 py-2 md:py-2.5 rounded-full text-xs md:text-sm transition">
          Let's Talk
        </a>
      </div>
    </nav>
  )
}
