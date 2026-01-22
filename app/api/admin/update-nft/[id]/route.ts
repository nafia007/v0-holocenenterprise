import { NextResponse } from "next/server"

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  return NextResponse.json(
    { error: "NFT update functionality has been disabled" },
    { status: 403 }
  )
}