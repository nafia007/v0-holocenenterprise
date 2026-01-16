/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ["ipfs.io", "gateway.pinata.cloud", "uploadthing.com", "holocenefilms.com"],
  },
  experimental: {
    appDir: true,
  },
  env: {
    IS_PREVIEW: process.env.VERCEL_ENV === "preview" ? "true" : "false",
  },
}

module.exports = nextConfig
