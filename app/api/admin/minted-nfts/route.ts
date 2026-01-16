import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { verify } from "jsonwebtoken"
import { ethers } from "ethers"
import { HOLOCENE_NFT_ABI, HOLOCENE_NFT_ADDRESS } from "@/lib/contracts/HoloceneNFT"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"
const RPC_URL = process.env.RPC_URL || "your-rpc-url"

export async function GET() {
  const token = cookies().get("admin_token")

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    verify(token.value, JWT_SECRET)
  } catch (error) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const provider = new ethers.JsonRpcProvider(RPC_URL)
    const contract = new ethers.Contract(HOLOCENE_NFT_ADDRESS, HOLOCENE_NFT_ABI, provider)

    const totalSupply = await contract.totalSupply()
    const nfts = []

    for (let i = 1; i <= totalSupply; i++) {
      const tokenURI = await contract.tokenURI(i)
      const metadata = await fetch(tokenURI).then((res) => res.json())
      const price = await contract.getPrice(i)

      nfts.push({
        id: i.toString(),
        name: metadata.name,
        description: metadata.description,
        image: metadata.image,
        price: ethers.formatEther(price),
      })
    }

    return NextResponse.json({ nfts })
  } catch (error) {
    console.error("Error fetching minted NFTs:", error)
    return NextResponse.json({ error: "Failed to fetch minted NFTs" }, { status: 500 })
  }
}
