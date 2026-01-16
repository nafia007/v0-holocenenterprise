'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Card } from "@/components/ui/card"

const faqs = [
  {
    question: "What services does Holocene Films offer?",
    answer: "Holocene Films offers a wide range of services including full-service film production, blockchain integration in filmmaking, AI-powered post-production, automated workflow solutions, crypto-enabled film financing, and Web3 distribution platforms. We combine cutting-edge technology with creative excellence to revolutionize the filmmaking process."
  },
  {
    question: "How does Holocene Films use blockchain in filmmaking?",
    answer: "We integrate blockchain technology to enhance transparency, security, and efficiency in various aspects of filmmaking. This includes secure rights management, transparent profit sharing, decentralized funding models, and creating unique digital assets (NFTs) related to films. Our blockchain solutions help streamline production processes and open up new possibilities for audience engagement and film distribution."
  },
  {
    question: "Can you explain how AI is used in your post-production process?",
    answer: "Our AI-powered post-production tools assist in various tasks such as automated video editing, intelligent color grading, sound design, and visual effects. AI algorithms can analyze footage, suggest edits, enhance image quality, and even generate realistic visual elements. This not only speeds up the post-production process but also opens up new creative possibilities for filmmakers."
  },
  {
    question: "What is Web3 distribution and how does it benefit filmmakers?",
    answer: "Web3 distribution leverages blockchain and decentralized technologies to create new models for film distribution. This can include tokenized ownership of films, direct-to-audience releases, and new revenue streams through NFTs. It offers filmmakers more control over their work, potentially higher returns, and new ways to engage with their audience. Our Web3 distribution platforms aim to democratize the film industry and create more opportunities for independent filmmakers."
  },
  {
    question: "How can I collaborate with Holocene Films on my project?",
    answer: "To collaborate with Holocene Films, you can start by reaching out to us through our contact form or by emailing info@holocenefilms.xyz. We'll set up an initial consultation to discuss your project, your vision, and how our services can help bring your ideas to life. Whether you're an established filmmaker looking to embrace new technologies or a visionary with a groundbreaking idea, we're excited to explore how we can work together to create something extraordinary."
  }
]

export default function FAQ() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Find answers to common questions about our services and approach
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="border border-gray-200 dark:border-gray-700">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-4 text-left bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                aria-expanded={expandedIndex === index}
              >
                <span className="font-medium text-gray-900 dark:text-white">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                    expandedIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {expandedIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="p-4 bg-gray-50 dark:bg-gray-900">
                      <p className="text-gray-600 dark:text-gray-300">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
