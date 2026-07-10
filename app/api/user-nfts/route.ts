import { type NextRequest, NextResponse } from "next/server"
import { getNFTs } from "@/lib/moralis"

export const runtime = "nodejs"

export async function GET(request: NextRequest) {
  const address = request.nextUrl.searchParams.get("address")

  if (!address) {
    return NextResponse.json({ error: "Address is required" }, { status: 400 })
  }

  try {
    const nfts = await getNFTs(address)
    return NextResponse.json(nfts)
  } catch (error) {
    console.error("Error fetching user NFTs:", error)
    return NextResponse.json({ error: "Failed to fetch NFTs" }, { status: 500 })
  }
}
