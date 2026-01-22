import { NextResponse } from "next/server"

export async function POST(request: Request) {
  return NextResponse.json(
    { error: "NFT minting functionality has been disabled" },
    { status: 403 }
  )
}