"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Code, Cpu, Film, Wallet, Cog } from "lucide-react"
import { Button } from "@/components/ui/button"

const services = [
  {
    title: "Custom Application Development",
    description: "Crafting powerful web and mobile solutions that define the future of digital interaction",
    icon: <Code className="h-8 w-8 text-blue-400" />,
    link: "/services/custom-application-development",
  },
  {
    title: "Blockchain Innovation",
    description: "Building secure, scalable DApps that reshape how businesses operate in the digital economy",
    icon: <Cpu className="h-8 w-8 text-purple-400" />,
    link: "/services/blockchain-innovation",
  },
  {
    title: "AI Integration",
    description: "Harnessing artificial intelligence to unlock unprecedented insights and automation",
    icon: <Cpu className="h-8 w-8 text-green-400" />,
    link: "/services/ai-integration",
  },
  {
    title: "Crypto Financial Services",
    description: "Providing sophisticated solutions for the evolving digital finance landscape",
    icon: <Wallet className="h-8 w-8 text-yellow-400" />,
    link: "/services/crypto-financial-services",
  },
  {
    title: "Full-Service Film Production",
    description: "Delivering cinematic excellence from concept to screen",
    icon: <Film className="h-8 w-8 text-red-400" />,
    link: "/services/full-service-film-production",
  },
  {
    title: "Automation",
    description: "Streamlining processes and enhancing efficiency through cutting-edge automation solutions",
    icon: <Cog className="h-8 w-8 text-orange-400" />,
    link: "/services/automation",
  },
]

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="services" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
              whileHover={{ scale: 1.05 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
            >
              <div className="flex items-center mb-4">
                {service.icon}
                <h3 className="text-xl font-semibold ml-2 text-white">{service.title}</h3>
              </div>
              <p className="text-gray-200 mb-4">{service.description}</p>
              <Link href={service.link} passHref>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Learn More</Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
