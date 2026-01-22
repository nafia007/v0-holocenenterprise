import { Button } from "@/components/ui/button"
import Link from 'next/link'

export default function FullServiceFilmProduction() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl font-bold mb-8">Full-Service Film Production</h1>
        <p className="text-xl mb-8">
          Bring your stories to life with our end-to-end film production services. From pre-production planning to post-production excellence, our experienced team delivers cinematic quality that captivates audiences. We handle every aspect of production to ensure your vision reaches the screen with maximum impact.
        </p>
        <h2 className="text-2xl font-semibold mb-4">Our Film Production Services</h2>
        <ul className="list-disc list-inside mb-8 space-y-2">
          <li>Screenplay development and storyboarding</li>
          <li>Location scouting and set design</li>
          <li>Casting and talent management</li>
          <li>Cinematography and lighting</li>
          <li>Sound design and music composition</li>
          <li>Visual effects and animation</li>
          <li>Editing and color grading</li>
          <li>Distribution and marketing strategy</li>
        </ul>
        <h2 className="text-2xl font-semibold mb-4">Our Production Capabilities</h2>
        <ul className="list-disc list-inside mb-8 space-y-2">
          <li>4K and 8K digital cinema cameras</li>
          <li>Professional lighting and grip equipment</li>
          <li>State-of-the-art sound recording gear</li>
          <li>Cutting-edge post-production software suites</li>
          <li>Green screen and motion capture studios</li>
        </ul>
        <div className="bg-red-100 dark:bg-red-900 p-6 rounded-lg mb-8">
          <h2 className="text-2xl font-semibold mb-4">Ready to bring your story to the screen?</h2>
          <p className="mb-4">Contact us to discuss how our full-service film production can turn your vision into a cinematic reality.</p>
          <a href="https://holocenefilmscontact.uwu.ai/" target="_blank" rel="noopener noreferrer">
            <Button className="bg-red-600 hover:bg-red-700 text-white">Get Started</Button>
          </a>
        </div>
      </main>
    </div>
  )
}
