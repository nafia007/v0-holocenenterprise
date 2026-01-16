import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { verify } from "jsonwebtoken"
import { ethers } from "ethers"
import { HOLOCENE_NFT_ABI, HOLOCENE_NFT_ADDRESS } from "@/lib/contracts/HoloceneNFT"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"
const PRIVATE_KEY = process.env.ADMIN_PRIVATE_KEY || "your-admin-private-key"
const RPC_URL = process.env.RPC_URL || "your-rpc-url"

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const token = cookies().get("admin_token")

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    verify(token.value, JWT_SECRET)
  } catch (error) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = params
  const updatedMetadata = await request.json()

  try {
    const provider = new ethers.JsonRpcProvider(RPC_URL)
    const signer = new ethers.Wallet(PRIVATE_KEY, provider)
    const contract = new ethers.Contract(HOLOCENE_NFT_ADDRESS, HOLOCENE_NFT_ABI, signer)

    const tokenURI = await contract.tokenURI(id)
    const currentMetadata = await fetch(tokenURI).then((res) => res.json())

    const newMetadata = {
      ...currentMetadata,
      ...updatedMetadata,
    }

    // Upload new metadata to IPFS (you'll need to implement this)
    const newTokenURI = await uploadToIPFS(newMetadata)

    // Update the token URI on the contract
    const tx = await contract.setTokenURI(id, newTokenURI)
    await tx.wait()

    // If price is updated, update it on the contract
    if (updatedMetadata.price) {
      const tx = await contract.setPrice(id, ethers.parseEther(updatedMetadata.price))
      await tx.wait()
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating NFT metadata:", error)
    return NextResponse.json({ error: "Failed to update NFT metadata" }, { status: 500 })
  }
}

async function uploadToIPFS(metadata: any): Promise<string> {
  // Implement IPFS upload logic here
  // This is a placeholder function
  console.log("Uploading to IPFS:", metadata)
  return "ipfs://newMetadataHash"
}
