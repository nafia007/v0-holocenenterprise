import { NextResponse } from "next/server"

const allowedOrigins = [process.env.NEXT_PUBLIC_APP_URL, "https://holocenefilms.com"]

export async function cors(request: Request) {
  const origin = request.headers.get("origin") ?? ""

  if (allowedOrigins.includes(origin)) {
    const response = new NextResponse(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": origin,
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      },
    })
    return response
  }

  return null
}
