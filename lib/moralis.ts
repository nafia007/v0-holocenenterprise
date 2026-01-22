import Moralis from "moralis"
import type { NFT, NFTMetadata } from "@/types/nft"

export const initMoralis = async () => {
  if (!Moralis.Core.isStarted) {
    await Moralis.start({
      apiKey: process.env.NEXT_PUBLIC_MORALIS_API_KEY,
    })
  }
}

export const getNFTs = async (address: string): Promise<{ result: NFT[] }> => {
  await initMoralis()
  const response = await Moralis.EvmApi.nft.getWalletNFTs({
    address,
    chain: "0x1", // Ethereum mainnet
  })

  const nfts: NFT[] = response.result.map((nft) => ({
    id: nft.tokenId,
    name: nft.metadata?.name || "Unnamed",
    description: nft.metadata?.description || "",
    image: nft.metadata?.image || "/placeholder.svg",
    price: "0", // You might want to fetch the actual price from somewhere
    owner: address,
    metadata: (nft.metadata as NFTMetadata) || {},
  }))

  return { result: nfts }
}

export const getWalletBalance = async (address: string) => {
  await initMoralis()
  const balance = await Moralis.EvmApi.balance.getNativeBalance({
    address,
    chain: "0x1",
  })
  return balance
}
