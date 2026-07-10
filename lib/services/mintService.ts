import { ethers } from "ethers"
import { HOLOCENE_NFT_ABI, HOLOCENE_NFT_ADDRESS } from "../contracts/HoloceneNFT"

export class MintService {
  private static instance: MintService
  private contract: ethers.Contract
  private wallet: ethers.Wallet

  private constructor() {
    const provider = new ethers.JsonRpcProvider(process.env.RPC_URL)
    this.wallet = new ethers.Wallet(process.env.PRIVATE_KEY!, provider)

    this.contract = new ethers.Contract(HOLOCENE_NFT_ADDRESS, HOLOCENE_NFT_ABI, this.wallet)
  }

  public static getInstance(): MintService {
    if (!MintService.instance) {
      MintService.instance = new MintService()
    }
    return MintService.instance
  }

  public async mintNFT(to: string, tokenId: number): Promise<string> {
    try {
      const tx = await this.contract.mint(to, tokenId)
      const receipt = await tx.wait()
      return receipt.transactionHash
    } catch (error) {
      console.error("Minting error:", error)
      throw new Error("Failed to mint NFT")
    }
  }
}
