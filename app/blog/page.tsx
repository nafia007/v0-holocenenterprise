import Link from "next/link"
import { Button } from "@/components/ui/button"

const blogPosts = [
  {
    id: 1,
    title: "The Future of AI in Business",
    excerpt:
      "Explore how artificial intelligence is reshaping industries and driving innovation across the business landscape.",
    date: "2025-01-15",
    author: "Nafia kocks",
    slug: "future-of-ai-in-business",
  },
  {
    id: 2,
    title: "Blockchain: Beyond Cryptocurrency",
    excerpt: "Discover the wide-ranging applications of blockchain technology beyond its roots in digital currencies.",
    date: "2025-02-01",
    author: "Nafia Kocks",
    slug: "blockchain-beyond-cryptocurrency",
  },
  {
    id: 3,
    title: "The Art of Digital Storytelling",
    excerpt:
      "Learn how technology is transforming narrative techniques and opening new possibilities for filmmakers and content creators.",
    date: "2025-02-15",
    author: "Nafia Kocks",
    slug: "art-of-digital-storytelling",
  },
  {
    id: 4,
    title: "How AI Has Evolved and What It Means for Indigenous Communities",
    excerpt:
      "Explore the history of AI development and its implications for Indigenous communities, with insights on how these communities can shape AI's future.",
    date: "2025-03-01",
    author: "Nafia Kocks",
    slug: "ai-evolution-indigenous-communities",
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl font-bold mb-8">Holocene Enterprise Blog</h1>
        <div className="grid gap-8">
          {blogPosts.map((post) => (
            <div key={post.id} className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold mb-2">{post.title}</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{post.excerpt}</p>
              <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
                <span>{post.author}</span>
                <span>{post.date}</span>
              </div>
              <Link href={`/blog/${post.slug}`} passHref>
                <Button variant="outline">Read More</Button>
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
