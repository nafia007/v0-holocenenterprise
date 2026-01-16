import { Button } from "@/components/ui/button"
import Link from 'next/link'

export default function AutomationService() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl font-bold mb-8">Automation Services</h1>
        <p className="text-xl mb-8">
          Holocene Films leverages cutting-edge automation technologies to streamline your filmmaking processes, enhance efficiency, and unleash creativity. Our automation services are designed to revolutionize every aspect of film production, from pre-production planning to post-production workflows.
        </p>
        <h2 className="text-2xl font-semibold mb-4">Our Automation Solutions</h2>
        <ul className="list-disc list-inside mb-8 space-y-2">
          <li>Intelligent Script Analysis: AI-powered tools to analyze scripts for pacing, dialogue, and scene breakdowns</li>
          <li>Automated Scheduling: Smart systems to optimize shooting schedules and resource allocation</li>
          <li>Robotic Camera Systems: Precision-controlled camera movements for complex shots</li>
          <li>Automated Color Grading: AI-assisted color correction and grading for consistent visual aesthetics</li>
          <li>Intelligent Editing Assistants: AI tools to suggest cuts, transitions, and pacing improvements</li>
          <li>Automated Asset Management: Smart cataloging and retrieval systems for footage, props, and resources</li>
        </ul>
        <h2 className="text-2xl font-semibold mb-4">Benefits of Our Automation Services</h2>
        <ul className="list-disc list-inside mb-8 space-y-2">
          <li>Increased Efficiency: Streamline workflows and reduce time-consuming manual tasks</li>
          <li>Enhanced Creativity: Free up creative professionals to focus on artistic decisions</li>
          <li>Improved Consistency: Ensure uniform quality across all aspects of production</li>
          <li>Cost Reduction: Optimize resource utilization and reduce production overheads</li>
          <li>Scalability: Easily adapt to projects of varying sizes and complexities</li>
        </ul>
        <div className="bg-blue-100 dark:bg-blue-900 p-6 rounded-lg mb-8">
          <h2 className="text-2xl font-semibold mb-4">Ready to revolutionize your filmmaking process?</h2>
          <p className="mb-4">Contact us to discover how our automation services can transform your production workflow.</p>
          <a href="https://holocenefilmscontact.uwu.ai/" target="_blank" rel="noopener noreferrer">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">Get Started</Button>
          </a>
        </div>
      </main>
    </div>
  )
}
