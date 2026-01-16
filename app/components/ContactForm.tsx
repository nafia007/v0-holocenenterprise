"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"

export default function ContactForm() {
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          to: "recipient@example.com",
          subject: "New Contact Form Submission",
          text: `From: ${email}\n\nMessage: ${message}`,
        }),
      })

      if (response.ok) {
        toast.success("Message sent successfully!")
        setEmail("")
        setMessage("")
      } else {
        throw new Error("Failed to send message")
      }
    } catch (error) {
      toast.error("Failed to send message. Please try again later.")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" required />
      <Textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Your message" required />
      <Button type="submit">Send Message</Button>
    </form>
  )
}
