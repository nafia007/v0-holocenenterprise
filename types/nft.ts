export interface NFTMetadata {
  director?: string
  releaseYear?: string
  duration?: string
  genre?: string
  [key: string]: string | undefined
}

export interface NFT {
  id: string
  name: string
  description: string
  image: string
  price: string
  owner: string
  metadata: NFTMetadata
}

export interface WalletInfo {
  address: string
  balance: string
  nfts: NFT[]
}
