// Moralis functionality has been disabled
export const initMoralis = async () => {
  console.log("Moralis functionality has been disabled")
}

export const getNFTs = async (address: string): Promise<{ result: any[] }> => {
  console.log("Moralis functionality has been disabled")
  return { result: [] }
}

export const getWalletBalance = async (address: string) => {
  console.log("Moralis functionality has been disabled")
  return { balance: "0" }
}