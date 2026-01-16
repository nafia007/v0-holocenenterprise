import { Button } from "@/components/ui/button"
import Link from 'next/link'

export default function BlockchainInnovation() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl font-bold mb-8">Blockchain Innovation</h1>
        <p className="text-xl mb-8">
          Step into the future of digital business with our advanced blockchain solutions. We specialize in developing secure, scalable DApps that revolutionize business operations. Our blockchain expertise ensures your business stays ahead in the rapidly evolving digital economy.
        </p>
        <h2 className="text-2xl font-semibold mb-4">Our Blockchain Services</h2>
        <ul className="list-disc list-inside mb-8 space-y-2">
          <li>Smart contract development and auditing</li>
          <li>Decentralized application (DApp) creation</li>
          <li>Tokenization of assets</li>
          <li>Blockchain-based supply chain solutions</li>
          <li>Cryptocurrency wallet development</li>
        </ul>
        <h2 className="text-2xl font-semibold mb-4">Blockchain Platforms We Work With</h2>
        <ul className="list-disc list-inside mb-8 space-y-2">
          <li>Ethereum</li>
          <li>Binance Smart Chain</li>
          <li>Polkadot</li>
          <li>Hyperledger Fabric</li>
          <li>Solana</li>
        </ul>
        <div className="bg-purple-100 dark:bg-purple-900 p-6 rounded-lg mb-8">
          <h2 className="text-2xl font-semibold mb-4">Ready to revolutionize your business with blockchain?</h2>
          <p className="mb-4">Contact us to explore how our blockchain innovation services can transform your operations and create new opportunities.</p>
          <a href="https://holocenefilmscontact.uwu.ai/" target="_blank" rel="noopener noreferrer">
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">Get Started</Button>
          </a>
        </div>
      </main>
    </div>
  )
}
