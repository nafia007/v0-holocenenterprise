"use client"

import { useState, useEffect } from "react"
import { useAccount } from "wagmi"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import type { NFT } from "@/types/nft"
import { toast } from "sonner"
import { Loader2, Info } from "lucide-react"

export default function NFTMarketplace() {
  const { address, isConnected } = useAccount()
  const [films, setFilms] = useState<NFT[]>([])
  const [userNFTs, setUserNFTs] = useState<NFT[]>([])
  const [loading, setLoading] = useState(false)
  const [mintingId, setMintingId] = useState<string | null>(null)

  useEffect(() => {
    fetchFilms()
    if (isConnected && address) {
      loadUserNFTs()
    }
  }, [address, isConnected])

  const fetchFilms = async () => {
    try {
      const response = await fetch("/api/films")
      if (response.ok) {
        const data = await response.json()
        setFilms(data.films)
      } else {
        toast.error("Failed to fetch films")
      }
    } catch (error) {
      console.error("Error fetching films:", error)
      toast.error("An error occurred while fetching films")
    }
  }

  const loadUserNFTs = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/user-nfts?address=${address}`)
      if (!response.ok) {
        throw new Error("Failed to fetch NFTs")
      }
      const nfts = await response.json()
      setUserNFTs(
        nfts.result.map((nft: NFT) => ({
          id: nft.id,
          name: nft.name || "Unnamed",
          description: nft.description || "",
          image: nft.image || "/placeholder.svg",
          price: "0",
          owner: address!,
          metadata: nft.metadata,
        })),
      )
    } catch (error) {
      console.error("Error loading NFTs:", error)
      toast.error("Failed to load NFTs. Please try again later.")
    } finally {
      setLoading(false)
    }
  }

  const handleMint = async (film: NFT) => {
    if (!isConnected) {
      toast.error("Please connect your wallet first")
      return
    }

    try {
      setMintingId(film.id)
      const response = await fetch("/api/mint", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          address,
          tokenId: Number.parseInt(film.id),
        }),
      })

      if (response.status === 429) {
        toast.error("Rate limit exceeded. Please try again later.")
        return
      }

      if (!response.ok) {
        throw new Error("Minting failed")
      }

      const { txHash } = await response.json()
      toast.success("NFT minted successfully!", {
        description: `Transaction: ${txHash.slice(0, 6)}...${txHash.slice(-4)}`,
      })

      await loadUserNFTs()
    } catch (error) {
      console.error("Minting error:", error)
      toast.error("Failed to mint NFT. Please try again later.")
    } finally {
      setMintingId(null)
    }
  }

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">Holocene Films NFT Marketplace</h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            Collect and own unique film NFTs from our collection. Gas-free minting available!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {films.map((film) => (
            <motion.div
              key={film.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="h-full flex flex-col">
                <CardHeader>
                  <CardTitle>{film.name}</CardTitle>
                  <CardDescription>{film.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <img
                    src={film.image || "/placeholder.svg"}
                    alt={film.name}
                    className="w-full h-48 object-cover rounded-md mb-4"
                  />
                  {film.metadata.animation_url && (
                    <video src={film.metadata.animation_url} className="w-full h-48 object-cover rounded-md" controls />
                  )}
                  <div className="mt-4 flex justify-between items-center">
                    <span className="text-lg font-bold">{film.price} ETH</span>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Info className="w-4 h-4 mr-2" />
                          Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>{film.name}</DialogTitle>
                          <DialogDescription>Film Details</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          {film.metadata &&
                            Object.entries(film.metadata).map(([key, value]) => (
                              <div key={key} className="grid grid-cols-2 items-center gap-4">
                                <span className="font-semibold">{key}:</span>
                                <span>{value as string}</span>
                              </div>
                            ))}
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    onClick={() => handleMint(film)}
                    disabled={loading || mintingId === film.id}
                    className="w-full"
                  >
                    {mintingId === film.id ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Minting...
                      </>
                    ) : (
                      "Mint NFT"
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        {isConnected && (
          <div className="mt-16">
            <h3 className="text-2xl font-bold mb-8">Your NFTs</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {userNFTs.map((nft) => (
                <Card key={nft.id} className="h-full flex flex-col">
                  <CardHeader>
                    <CardTitle>{nft.name}</CardTitle>
                    <CardDescription>{nft.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <img
                      src={nft.image || "/placeholder.svg"}
                      alt={nft.name}
                      className="w-full h-48 object-cover rounded-md mb-4"
                    />
                    {nft.metadata.animation_url && (
                      <video
                        src={nft.metadata.animation_url}
                        className="w-full h-48 object-cover rounded-md"
                        controls
                      />
                    )}
                  </CardContent>
                  <CardFooter>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" className="w-full">
                          <Info className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>{nft.name}</DialogTitle>
                          <DialogDescription>NFT Details</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          <div className="grid grid-cols-2 items-center gap-4">
                            <span className="font-semibold">Token ID:</span>
                            <span>{nft.id}</span>
                          </div>
                          <div className="grid grid-cols-2 items-center gap-4">
                            <span className="font-semibold">Owner:</span>
                            <span className="truncate">{nft.owner}</span>
                          </div>
                          {nft.metadata &&
                            Object.entries(nft.metadata).map(([key, value]) => (
                              <div key={key} className="grid grid-cols-2 items-center gap-4">
                                <span className="font-semibold">{key}:</span>
                                <span>{value as string}</span>
                              </div>
                            ))}
                        </div>
                      </DialogContent>
                    </Dialog>
                  </CardFooter>
                </Card>
              ))}
              {userNFTs.length === 0 && (
                <p className="text-gray-500 dark:text-gray-400 col-span-3 text-center">No NFTs found in your wallet</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
