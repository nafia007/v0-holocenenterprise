import { NextResponse } from "next/server"
import { rateLimit } from "@/lib/rate-limit"

const limiter = rateLimit({
  interval: 60 * 1000, // 1 minute
  uniqueTokenPerInterval: 500, // Max 500 users per minute
})

export async function POST(request: Request) {
  try {
    const { address, tokenId } = await request.json()

    if (!address || tokenId === undefined) {
      return NextResponse.json({ error: "Missing required parameters" }, { status: 400 })
    }

    // Apply rate limiting
    await limiter.check(5, `MINT_${address}`) // Base limit is 5, will be adjusted in the rateLimit function

    // Simulate minting process for preview
    if (process.env.IS_PREVIEW === "true") {
      await new Promise((resolve) => setTimeout(resolve, 2000)) // Simulate blockchain delay
      return NextResponse.json({ success: true, txHash: `preview_${Date.now()}` })
    }

    // In production, you would use the actual MintService here
    // const mintService = MintService.getInstance()
    // const txHash = await mintService.mintNFT(address, tokenId)

    // For now, we'll simulate a successful mint
    const txHash = `simulated_${Date.now()}`

    return NextResponse.json({ success: true, txHash })
  } catch (error) {
    console.error("Minting error:", error)
    if (error instanceof Error && error.message.includes("Rate limit exceeded")) {
      return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 })
    }
    return NextResponse.json({ error: "Failed to mint NFT" }, { status: 500 })
  }
}

export const runtime = "nodejs"
