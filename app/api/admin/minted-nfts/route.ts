import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json(
    { error: "NFT functionality has been disabled" },
    { status: 403 }
  )
}