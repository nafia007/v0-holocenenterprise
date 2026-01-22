import { Button } from "@/components/ui/button"
import Link from 'next/link'

export default function CustomApplicationDevelopment() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl font-bold mb-8">Custom Application Development</h1>
        <p className="text-xl mb-8">
          Transform your digital presence with our bespoke web and mobile solutions. Our expert developers craft innovative applications that set new standards in user experience and functionality. From concept to deployment, we bring cutting-edge technology to your fingertips.
        </p>
        <h2 className="text-2xl font-semibold mb-4">Our Approach</h2>
        <ul className="list-disc list-inside mb-8 space-y-2">
          <li>Tailored solutions to meet your specific business needs</li>
          <li>User-centric design for optimal engagement and satisfaction</li>
          <li>Scalable architecture to support your business growth</li>
          <li>Rigorous testing and quality assurance processes</li>
          <li>Ongoing support and maintenance to ensure peak performance</li>
        </ul>
        <h2 className="text-2xl font-semibold mb-4">Technologies We Use</h2>
        <ul className="list-disc list-inside mb-8 space-y-2">
          <li>React and Next.js for dynamic web applications</li>
          <li>React Native for cross-platform mobile development</li>
          <li>Node.js and Express for robust backend services</li>
          <li>AWS and Azure for cloud infrastructure and deployment</li>
          <li>GraphQL and REST APIs for efficient data management</li>
        </ul>
        <div className="bg-blue-100 dark:bg-blue-900 p-6 rounded-lg mb-8">
          <h2 className="text-2xl font-semibold mb-4">Ready to elevate your business?</h2>
          <p className="mb-4">Contact us to discuss how our custom application development services can power your next big project.</p>
          <a href="https://holocenefilmscontact.uwu.ai/" target="_blank" rel="noopener noreferrer">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">Get Started</Button>
          </a>
        </div>
      </main>
    </div>
  )
}
