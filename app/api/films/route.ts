import { NextResponse } from "next/server"

// In a real application, you would fetch this data from a database
const films = [
  {
    id: "1",
    name: "Two Hues",
    description: "Award-winning feature film exploring social themes through a powerful narrative.",
    image: "/placeholder.svg?height=400&width=600",
    price: "0.1",
    metadata: {
      director: "Weaam Williams",
      releaseYear: "2022",
      duration: "90 minutes",
      genre: "Drama",
    },
  },
  {
    id: "2",
    name: "District Six Rising",
    description: "A powerful documentary about community and resilience.",
    image: "/placeholder.svg?height=400&width=600",
    price: "0.15",
    metadata: {
      director: "Weaam Williams",
      releaseYear: "2021",
      duration: "75 minutes",
      genre: "Documentary",
    },
  },
  {
    id: "3",
    name: "Hip Hop Revolution",
    description: "Exploring the impact of hip hop culture on society.",
    image: "/placeholder.svg?height=400&width=600",
    price: "0.12",
    metadata: {
      director: "Weaam Williams",
      releaseYear: "2023",
      duration: "85 minutes",
      genre: "Music Documentary",
    },
  },
]

export async function GET() {
  return NextResponse.json({ films })
}
