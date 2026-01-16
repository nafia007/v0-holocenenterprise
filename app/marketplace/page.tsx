"use client"

import { WagmiProvider, createConfig, http } from "wagmi"
import { mainnet } from "wagmi/chains"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import WalletConnect from "@/components/WalletConnect"
import NFTMarketplace from "@/components/NFTMarketplace"

const config = createConfig({
  chains: [mainnet],
  transports: {
    [mainnet.id]: http(),
  },
})

const queryClient = new QueryClient()

export default function MarketplacePage() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
          <WalletConnect />
          <NFTMarketplace />
        </div>
      </QueryClientProvider>
    </WagmiProvider>
  )
}
