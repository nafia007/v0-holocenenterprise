"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Github, Linkedin, Twitter } from "lucide-react"
import Image from "next/image"

const teamMembers = [
  {
    name: "Weaam Williams",
    role: "CEO",
    bio: 'Weaam Williams is an award-winning screen-writer, director, actor and poet. She has found her voice as a woman and activist using cinema, and launched her "Two Hues" feature film as Africa\'s first Web3 film project. She is passionate about transformation in the film and arts sector, and is hence embracing Web3 technology and advocating for its growth on the continent. She has won numerous international awards for her works and expertise in the industry, such as "Two Hues", "District Six Rising from the Dust" and "Hip hop Revolution".',
    image: "https://bxnciccn46.ufs.sh/f/dKn48BjP1hLo5xwWPqEDJAhtVy41guOW7RajPQ8IdGpSqN2v",
    social: {
      twitter: "#",
      linkedin: "#",
      github: "#",
    },
  },
  {
    name: "Nafia Kocks",
    role: "CTO",
    bio: 'Nafia is certified in blockchain, cryptography, Rust and Solidity. He is an avid developer and creative in the Web3 space. He has worked as a cinematographer and editor in the film industry for the past 16 years. He is the cinematographer and finishing editor for the award-winning films, "Hip hop Revolution", "District Six Rising from the Dust" and "Two Hues". He works as a finishing editor on feature films and TV magazine shows.',
    image: "https://bxnciccn46.ufs.sh/f/dKn48BjP1hLo883qCWF9Aje7kglEX0s18SpowVbHnFUZrCmd",
    social: {
      twitter: "#",
      linkedin: "#",
      github: "#",
    },
  },
]

export default function Team() {
  return (
    <section id="team" className="py-24 bg-gray-50 dark:bg-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Founders</h2>
          <p className="text-2xl text-gray-700 dark:text-gray-300">Meet the visionaries behind Holocene Films</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {teamMembers.map((member) => (
            <Card key={member.name} className="overflow-hidden bg-[#1a1a1a] border-gray-800">
              <div className="aspect-[4/3] w-full relative">
                <Image
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  layout="fill"
                  objectFit="cover"
                  objectPosition="center"
                  quality={100}
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-3xl font-bold mb-2 text-white">{member.name}</h3>
                <p className="text-xl font-semibold text-gray-200 mb-4">{member.role}</p>
                <p className="text-base text-gray-300 mb-6 leading-relaxed">{member.bio}</p>
                <div className="flex justify-center space-x-4">
                  <a
                    href={member.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
                  >
                    <Twitter className="h-6 w-6" />
                    <span className="sr-only">Twitter</span>
                  </a>
                  <a
                    href={member.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-blue-700 transition-colors duration-200"
                  >
                    <Linkedin className="h-6 w-6" />
                    <span className="sr-only">LinkedIn</span>
                  </a>
                  <a
                    href={member.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    <Github className="h-6 w-6" />
                    <span className="sr-only">GitHub</span>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
