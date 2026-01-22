"use client"

import { motion } from "framer-motion"
import { ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"

const projects = [
  {
    title: "African Film DAO Submissions",
    description:
      "Revolutionizing the film industry through tokenization of intellectual property, enabling fractional ownership and transparent royalty distribution",
    url: "https://afd-submissions.uwu.ai/",
    tags: ["Tokenization", "IP", "Film Industry"],
  },
  {
    title: "Carbon vs Cortex",
    description: "AI Game that challenges players to navigate a virtual world filled with environmental hazards and opportunities",
    url: "https://cognitive-league-cmxtc42.public.builtwithrocket.new/#balance",
    tags: ["AI GameShow", "Film Industry", "Media"],
  },
  {
    title: "African Traditional Herbs AI Chatbot",
    description: "Next-generation digital solutions and technological advancement",
    url: "https://khwa-ai-research.uwu.ai/",
    tags: ["Traditional Herbs", "AI", "Chatbot Agents"],
  },
  {
    title: "African Film DAO",
    description: "Advanced financial and digital networking platform for the African film industry",
    url: "https://afdtoken.uwu.ai/",
    tags: ["Finance", "Blockchain", "Film"],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Featured Projects</h2>
          <p className="text-xl text-gray-700 dark:text-gray-300">
            Explore our innovative solutions across various industries
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-gray-900/90 border-gray-800 hover:border-blue-500/50 transition-colors">
                <CardHeader>
                  <CardTitle className="text-white dark:text-white">{project.title}</CardTitle>
                  <CardDescription className="text-gray-200 dark:text-gray-300">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-2 py-1 text-sm rounded-full bg-blue-500/20 text-blue-200 dark:text-blue-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Button
                    asChild
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                  >
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      View Project
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
