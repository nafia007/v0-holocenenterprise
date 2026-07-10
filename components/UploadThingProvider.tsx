"use client"

import { UploadThingProvider as UTProvider } from "@/lib/uploadthing"

export function UploadThingProvider({ children }: { children: React.ReactNode }) {
  return <UTProvider>{children}</UTProvider>
}
