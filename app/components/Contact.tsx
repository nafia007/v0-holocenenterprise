"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      })

      if (response.status === 429) {
        toast.error("Too many requests. Please try again later.")
      } else if (response.ok) {
        const result = await response.json()
        if (result.success) {
          toast.success("Message sent successfully!")
          e.currentTarget.reset()
        } else {
          toast.error("Failed to send message. Please try again.")
        }
      } else {
        toast.error("An error occurred. Please try again.")
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">Contact Holocene Films</h2>
          <p className="text-xl text-gray-300">
            Get in touch to start your journey with Holocene Films. We're ready to turn your vision into cinematic
            reality.
          </p>
        </motion.div>
        <form onSubmit={handleSubmit}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-gray-900 p-8 rounded-lg shadow-lg mx-auto max-w-2xl"
          >
            <h3 className="text-2xl font-bold mb-4">Contact Information</h3>
            <p className="text-gray-300 mb-2">Email: info@holocenefilms.xyz</p>
            <p className="text-gray-300 mb-4">Phone: (27) 795595128</p>
            <h3 className="text-2xl font-bold mb-4">Send a Message</h3>
            <div className="mb-4">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" type="text" placeholder="Your Name" required />
            </div>
            <div className="mb-4">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="Your Email" required />
            </div>
            <div className="mb-4">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" placeholder="Your Message" rows={4} required />
            </div>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </motion.div>
        </form>
      </div>
    </section>
  )
}
