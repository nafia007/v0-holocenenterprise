import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { sign } from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"

export async function POST(request: Request) {
  const { username, password } = await request.json()

  // In a real application, you would validate against a database
  // This is a simple example and should be replaced with proper authentication
  if (username === "admin" && password === "password") {
    const token = sign({ username }, JWT_SECRET, { expiresIn: "1h" })

    const cookieStore = await cookies()
    cookieStore.set("admin_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 3600, // 1 hour
      path: "/",
    })

    return NextResponse.json({ success: true })
  }

  return NextResponse.json({ success: false }, { status: 401 })
}

export const runtime = "nodejs"
