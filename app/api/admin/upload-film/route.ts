import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { verify } from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"

export async function POST(request: Request) {
  const cookieStore = await cookies()
  const token = cookieStore.get("admin_token")

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    verify(token.value, JWT_SECRET)
  } catch (error) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const formData = await request.formData()
  const name = formData.get("name") as string
  const description = formData.get("description") as string
  const price = formData.get("price") as string
  const videoUrl = formData.get("videoUrl") as string

  // Here you would typically:
  // 1. Save the film details to your database
  // 2. Mint a new NFT for the film

  // For this example, we'll just log the data
  console.log("Uploading new film:", { name, description, price, videoUrl })

  // Simulate a successful upload
  return NextResponse.json({ success: true })
}

export const runtime = "nodejs"
