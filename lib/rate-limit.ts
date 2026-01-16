import { LRUCache } from "lru-cache"

type Options = {
  uniqueTokenPerInterval?: number
  interval?: number
}

export const rateLimit = (options?: Options) => {
  const tokenCache = new LRUCache({
    max: options?.uniqueTokenPerInterval || 500,
    ttl: options?.interval || 60000,
  })

  return {
    check: (limit: number, token: string) =>
      new Promise<void>((resolve, reject) => {
        const tokenCount = (tokenCache.get(token) as number[]) || [0]
        if (tokenCount[0] === 0) {
          tokenCache.set(token, tokenCount)
        }
        tokenCount[0] += 1

        const currentUsage = tokenCount[0]
        const isPreview = process.env.IS_PREVIEW === "true"
        const adjustedLimit = isPreview ? limit * 10 : limit // Increase limit by 10x for preview

        const isRateLimited = currentUsage > adjustedLimit
        tokenCache.set(token, tokenCount)

        isRateLimited ? reject(new Error(`Rate limit exceeded for ${token}`)) : resolve()
      }),
  }
}
