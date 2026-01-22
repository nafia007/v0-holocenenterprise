import Link from "next/link"
import { Facebook, Instagram, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 text-lg relative z-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 backdrop-filter-none">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors duration-200 text-base">
                  About
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-base">
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="https://holocenefilmscontact.uwu.ai/"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-base"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold uppercase tracking-wider mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/services/custom-application-development"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-base"
                >
                  Application Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/blockchain-innovation"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-base"
                >
                  Blockchain
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ai-integration"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-base"
                >
                  AI Integration
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold uppercase tracking-wider mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-base">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-base">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold uppercase tracking-wider mb-4">Connect</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-base">
                  Twitter
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-base">
                  LinkedIn
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-base">
                  GitHub
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 md:flex md:items-center md:justify-between">
          <div className="flex space-x-6 md:order-2">
            <Link href="#" className="text-gray-400 hover:text-gray-300 transition-colors duration-200">
              <span className="sr-only">Facebook</span>
              <Facebook className="h-6 w-6" />
            </Link>
            <Link href="#" className="text-gray-400 hover:text-gray-300 transition-colors duration-200">
              <span className="sr-only">Instagram</span>
              <Instagram className="h-6 w-6" />
            </Link>
            <Link href="#" className="text-gray-400 hover:text-gray-300 transition-colors duration-200">
              <span className="sr-only">Twitter</span>
              <Twitter className="h-6 w-6" />
            </Link>
          </div>
          <p className="mt-8 text-base text-gray-300 md:mt-0 md:order-1">
            &copy; {new Date().getFullYear()} Holocene Films. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
