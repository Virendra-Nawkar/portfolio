"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid"
import { useTheme } from "next-themes"
import logo from "../public/logofinal.svg"

const navLinks = [
  { title: "Home", path: "#home" },
  { title: "About", path: "#about" },
  { title: "Projects", path: "#projects" },
  { title: "Contact", path: "#contact" },
]

const Navbar = () => {
  const [navbarOpen, setNavbarOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { setTheme, resolvedTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  if (!mounted) return null

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-10 border-b duration-300 ${scrolled
          ? "bg-white dark:bg-[#1f194a] border-gray-200 dark:border-gray-800 backdrop-blur-sm"
          : "bg-transparent border-transparent"
        }`}>
          
      <div className="flex justify-between items-center px-6 py-3">
        {/* Logo */}
        <Link href="/" className="text-xl md:text-2xl font-bold flex items-center gap-2">
          {/* <Image src={logo} alt="Logo" className="w-8 h-8" /> */}
          <span className="text-black dark:text-white">
            <span className='text-[#ad34ff] text-2xl font-extrabold'>&lt;</span>
            <span className='text-2xl font-extrabold'>virpages.com</span>
            <span className='text-[#ad34ff] text-2xl font-extrabold'>/&gt;</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link, index) => (
            <Link
              key={index}
              href={link.path}
              className="text-black dark:text-white hover:text-[#ad34ff] transition-colors duration-300"
            >
              {link.title}
            </Link>
          ))}
          <button onClick={toggleTheme} className="text-black dark:text-white">
            {resolvedTheme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex gap-4 items-center">
          <button onClick={toggleTheme} className="text-black dark:text-white">
            {resolvedTheme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            onClick={() => setNavbarOpen(!navbarOpen)}
            className="text-black dark:text-white"
          >
            {navbarOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Overlay Menu */}
      {navbarOpen && (
        <div className="md:hidden bg-white dark:bg-[#1f194a] px-6 py-4 space-y-4">
          {navLinks.map((link, index) => (
            <Link
              key={index}
              href={link.path}
              onClick={() => setNavbarOpen(false)}
              className="block text-black dark:text-white hover:text-[#ad34ff] transition-colors duration-300 text-center"
            >
              {link.title}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}

export default Navbar
