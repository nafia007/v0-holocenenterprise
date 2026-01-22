// MintService functionality has been disabled
export class MintService {
  private static instance: MintService

  private constructor() {
    console.log("MintService functionality has been disabled")
  }

  public static getInstance(): MintService {
    if (!MintService.instance) {
      MintService.instance = new MintService()
    }
    return MintService.instance
  }

  public async mintNFT(to: string, tokenId: number): Promise<string> {
    console.log("MintService functionality has been disabled")
    throw new Error("Minting functionality has been disabled")
  }
}