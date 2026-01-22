import { Button } from "@/components/ui/button"
import Link from 'next/link'

export default function CryptoFinancialServices() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl font-bold mb-8">Crypto Financial Services</h1>
        <p className="text-xl mb-8">
          Navigate the digital finance landscape with confidence. Our comprehensive crypto financial solutions provide secure, efficient, and innovative ways to participate in the digital economy. From trading platforms to payment systems, we build robust financial technology solutions.
        </p>
        <h2 className="text-2xl font-semibold mb-4">Our Crypto Financial Services</h2>
        <ul className="list-disc list-inside mb-8 space-y-2">
          <li>Cryptocurrency exchange platform development</li>
          <li>Secure crypto wallet creation</li>
          <li>Blockchain-based payment gateways</li>
          <li>Decentralized finance (DeFi) application development</li>
          <li>Crypto lending and borrowing platforms</li>
        </ul>
        <h2 className="text-2xl font-semibold mb-4">Technologies We Leverage</h2>
        <ul className="list-disc list-inside mb-8 space-y-2">
          <li>Bitcoin and Ethereum protocols</li>
          <li>ERC-20 and other token standards</li>
          <li>Multi-signature security systems</li>
          <li>Cold storage solutions</li>
          <li>Decentralized identity verification</li>
        </ul>
        <div className="bg-yellow-100 dark:bg-yellow-900 p-6 rounded-lg mb-8">
          <h2 className="text-2xl font-semibold mb-4">Ready to enter the world of crypto finance?</h2>
          <p className="mb-4">Contact us to explore how our crypto financial services can help you navigate and thrive in the digital economy.</p>
          <a href="https://holocenefilmscontact.uwu.ai/" target="_blank" rel="noopener noreferrer">
            <Button className="bg-yellow-600 hover:bg-yellow-700 text-white">Get Started</Button>
          </a>
        </div>
      </main>
    </div>
  )
}
