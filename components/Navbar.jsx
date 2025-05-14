"use client"

import Link from 'next/link'
import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { TypeAnimation } from 'react-type-animation';

const ThemeToggleButton = () => {
  const { setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  return (
    <Button variant="outline" size="icon" onClick={toggleTheme}>
      <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div
      className={`h-16 fixed top-0 left-0 right-0 z-10 border-b duration-300 ${
        scrolled
          ? "bg-gray-300 dark:bg-[#1f194a] border-b-gray-200 dark:border-b-gray-800 backdrop-blur-sm"
          : "bg-transparent border-b-transparent"
      }`}
    >
      <div className="mx-auto h-16 flex justify-between items-center px-10">
        <div className='logo flex gap-1'>
          <span className='text-[#ad34ff] text-2xl font-extrabold'>&lt;</span>
          <span className='text-2xl font-extrabold'>virpages.com</span>
          <span className='text-[#ad34ff] text-2xl font-extrabold'>/&gt;</span>
        </div>

        <div className='content flex gap-4 items-center'>
          {["Home", "About", "Projects", "Contact"].map((text) => (
            <div
              key={text}
              className="relative text-black dark:text-white cursor-pointer transition-all ease-in-out before:transition-[width] before:ease-in-out before:duration-700 before:absolute before:bg-[#ad34ff] before:origin-center before:h-[1px] before:w-0 hover:before:w-[50%] before:bottom-0 before:left-[50%] after:transition-[width] after:ease-in-out after:duration-700 after:absolute after:bg-[#ad34ff] after:origin-center after:h-[1px] after:w-0 hover:after:w-[50%] after:bottom-0 after:right-[50%]"
            >
              <Link href={`#${text}`} className='hover:text-[#ad34ff]'>{text}</Link>
            </div>
          ))}
          <ThemeToggleButton />
        </div>
      </div>
    </div>
  )
}

export default Navbar
