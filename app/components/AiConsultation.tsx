'use client'

import { motion } from 'framer-motion'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"

export default function AiConsultation() {
  return (
    <section id="ai-consultation" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:flex lg:items-center lg:justify-between">
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">AI Consultations</h2>
            <p className="text-xl text-gray-300 mb-6">
              Book a 30-minute AI consultation for just $50. Unlock the potential of AI for your business.
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Personalized AI strategy</li>
              <li>Expert insights on implementation</li>
              <li>Tailored recommendations for your industry</li>
            </ul>
          </motion.div>
          <motion.div
            className="mt-10 lg:mt-0 lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="bg-gray-900 p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-4">How to Book</h3>
              <p className="text-gray-300 mb-4">
                To book an AI consultation, please contact us using the information below:
              </p>
              <p className="text-gray-300 mb-2">Email: info@holocenefilms.xyz</p>
              <p className="text-gray-300 mb-4">Phone: (27) 795595128</p>
              <p className="text-gray-300">
                We'll get back to you promptly to schedule your consultation and provide payment details.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
