import type React from "react"
import { generateReactHelpers } from "@uploadthing/react"
import type { OurFileRouter } from "@/app/api/uploadthing/core"

// Removed line: export const { UploadButton, UploadDropzone, Uploader } = generateComponents<OurFileRouter>()

export const { useUploadThing, uploadFiles } = generateReactHelpers<OurFileRouter>()

export const UploadThingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <>{children}</>
}
