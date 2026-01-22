import { NextResponse } from "next/server"
import { rateLimit } from "@/lib/rate-limit"

const limiter = rateLimit({
  interval: 60 * 1000, // 1 minute
  uniqueTokenPerInterval: 500, // Max 500 users per minute
})

export async function POST(request: Request) {
  try {
    // Apply rate limiting
    await limiter.check(5, "CONTACT_FORM") // Base limit is 5, will be adjusted in the rateLimit function

    // Process the form submission here
    const formData = await request.formData()
    const name = formData.get("name")
    const email = formData.get("email")
    const message = formData.get("message")

    // In a real application, you would send an email or save to a database here
    console.log("Form submission:", { name, email, message })

    return NextResponse.json({ success: true })
  } catch (error) {
    if (error instanceof Error && error.message.includes("Rate limit exceeded")) {
      return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 })
    }
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

export const runtime = "nodejs"
