import { createUploadthing, type FileRouter } from "uploadthing/next"
import { getToken } from "next-auth/jwt"

const f = createUploadthing()

export const ourFileRouter = {
  filmUploader: f({ video: { maxFileSize: "512MB" } })
    .middleware(async ({ req }) => {
      const token = await getToken({ req })

      if (!token) throw new Error("Unauthorized")

      return { userId: token.sub }
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("Upload complete for userId:", metadata.userId)
      console.log("file url", file.url)

      // Here you can update your database with the new file information
      // For example:
      // await db.insert({ userId: metadata.userId, fileUrl: file.url });
    }),
} satisfies FileRouter

export type OurFileRouter = typeof ourFileRouter
