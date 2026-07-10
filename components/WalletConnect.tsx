"use client"

import { useState, useEffect } from "react"
import { useAccount, useConnect, useDisconnect } from "wagmi"
import { injected } from "wagmi/connectors"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export default function WalletConnect() {
  const { address, isConnected } = useAccount()
  const { connect } = useConnect()
  const { disconnect } = useDisconnect()

  const handleConnect = async () => {
    try {
      await connect({ connector: injected() })
      toast.success("Wallet connected successfully!")
    } catch (error) {
      toast.error("Failed to connect wallet")
    }
  }

  return (
    <div className="flex justify-end p-4">
      {isConnected ? (
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500">
            {address?.slice(0, 6)}...{address?.slice(-4)}
          </span>
          <Button variant="outline" onClick={() => disconnect()}>
            Disconnect
          </Button>
        </div>
      ) : (
        <Button onClick={handleConnect}>Connect Wallet</Button>
      )}
    </div>
  )
}
