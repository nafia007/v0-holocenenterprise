/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ipfs.io",
      },
      {
        protocol: "https",
        hostname: "gateway.pinata.cloud",
      },
      {
        protocol: "https",
        hostname: "uploadthing.com",
      },
      {
        protocol: "https",
        hostname: "holocenefilms.com",
      },
    ],
  },
  env: {
    IS_PREVIEW: process.env.VERCEL_ENV === "preview" ? "true" : "false",
  },
}

module.exports = nextConfig
