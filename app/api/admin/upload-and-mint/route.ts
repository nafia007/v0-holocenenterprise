import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { verify } from "jsonwebtoken"
import { ethers } from "ethers"
import { NFTStorage, File } from "nft.storage"
import { HOLOCENE_NFT_ABI, HOLOCENE_NFT_ADDRESS } from "@/lib/contracts/HoloceneNFT"
import { UTApi } from "uploadthing/server"
import { rateLimit } from "@/lib/rate-limit"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"
const NFT_STORAGE_KEY = process.env.NFT_STORAGE_KEY || "your-nft-storage-key"
const PRIVATE_KEY = process.env.ADMIN_PRIVATE_KEY || "your-admin-private-key"
const RPC_URL = process.env.RPC_URL || "your-rpc-url"

const nftStorage = new NFTStorage({ token: NFT_STORAGE_KEY })
const utapi = new UTApi()

const limiter = rateLimit({
  interval: 60 * 1000, // 1 minute
  uniqueTokenPerInterval: 500, // Max 500 users per minute
})

export async function POST(request: Request) {
  try {
    await limiter.check(5, "ADMIN_UPLOAD_AND_MINT") // Base limit is 5, will be adjusted in the rateLimit function

    const token = cookies().get("admin_token")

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
    const image = formData.get("image") as File
    const videoUrl = formData.get("videoUrl") as string

    // Upload image to IPFS using NFT.Storage
    const imageFile = new File([image], image.name, { type: image.type })
    const imageCid = await nftStorage.storeBlob(imageFile)
    const imageUrl = `https://ipfs.io/ipfs/${imageCid}`

    // Create metadata
    const metadata = {
      name,
      description,
      image: imageUrl,
      animation_url: videoUrl,
      attributes: [{ trait_type: "Price", value: price }],
    }

    // Upload metadata to IPFS
    const metadataFile = new File([JSON.stringify(metadata)], "metadata.json", { type: "application/json" })
    const metadataCid = await nftStorage.storeBlob(metadataFile)
    const tokenUri = `https://ipfs.io/ipfs/${metadataCid}`

    // Mint NFT
    const provider = new ethers.JsonRpcProvider(RPC_URL)
    const signer = new ethers.Wallet(PRIVATE_KEY, provider)
    const contract = new ethers.Contract(HOLOCENE_NFT_ADDRESS, HOLOCENE_NFT_ABI, signer)

    const tx = await contract.mintNFT(signer.address, tokenUri, ethers.parseEther(price))
    const receipt = await tx.wait()

    // Delete the temporary video file from UploadThing
    if (videoUrl) {
      const fileKey = videoUrl.split("/").pop()
      if (fileKey) {
        await utapi.deleteFiles(fileKey)
      }
    }

    return NextResponse.json({ success: true, txHash: receipt.hash })
  } catch (error) {
    if (error.message.includes("Rate limit exceeded")) {
      return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 })
    }
    console.error("Error minting NFT:", error)
    return NextResponse.json({ error: "Failed to mint NFT" }, { status: 500 })
  }
}
