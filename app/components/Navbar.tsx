"use client"

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Menu, X, Film } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "./ThemeToggle"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const handleLinkClick = () => {
    setIsOpen(false)
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    handleLinkClick()
  }

  const navLinks = [
    { href: "services", label: "Services" },
    { href: "projects", label: "Projects" },
    { href: "/team", label: "Team" },
    { href: "ai-consultation", label: "AI Consultations" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About" },
    { href: "https://www.muse.place/tribal-alchemy1", label: "Metaverse", external: true },
    { href: "/showreel", label: "AI Showreel", icon: <Film className="w-4 h-4 mr-2" /> },
    { href: "https://haccfilm.crd.co/", label: "HACC", external: true },
    { href: "https://holocenefilmscontact.uwu.ai/", label: "Contact", external: true },
  ]

  useEffect(() => {
    setIsOpen(false)
  }, [])

  return (
    <nav className="fixed w-full z-50 bg-white/50 dark:bg-black/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link
              href="/"
              className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"
            >
              Holocene Films
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              {navLinks.map((link) => (
                <div key={link.href} className="flex items-center">
                  <Button
                    variant={link.href === "/showreel" ? "default" : "ghost"}
                    onClick={() => {
                      if (link.external) {
                        window.open(link.href, "_blank")
                      } else if (pathname === "/" && !link.href.startsWith("/")) {
                        scrollToSection(link.href)
                      } else {
                        window.location.href = link.href.startsWith("/") ? link.href : `/${link.href}`
                      }
                    }}
                    className={`text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white ${
                      link.href === "/showreel" ? "bg-blue-600 hover:bg-blue-700 text-white" : ""
                    }`}
                  >
                    {link.icon && link.icon}
                    {link.label}
                  </Button>
                </div>
              ))}
              <ThemeToggle />
            </div>
          </div>
          <div className="md:hidden flex items-center">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 ml-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <div key={link.href} className="flex flex-col items-start">
                <Button
                  variant={link.href === "/showreel" ? "default" : "ghost"}
                  onClick={() => {
                    if (link.external) {
                      window.open(link.href, "_blank")
                    } else if (pathname === "/" && !link.href.startsWith("/")) {
                      scrollToSection(link.href)
                    } else {
                      window.location.href = link.href.startsWith("/") ? link.href : `/${link.href}`
                    }
                  }}
                  className={`text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left ${
                    link.href === "/showreel" ? "bg-blue-600 hover:bg-blue-700 text-white" : ""
                  }`}
                >
                  <span className="flex items-center">
                    {link.icon && link.icon}
                    {link.label}
                  </span>
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
