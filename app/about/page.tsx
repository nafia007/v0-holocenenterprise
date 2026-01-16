import { Button } from "@/components/ui/button"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl font-bold mb-8">About Holocene Films</h1>
        <p className="text-xl mb-8">
          Holocene Films is at the forefront of the cinematic revolution, blending cutting-edge technology with creative
          excellence to redefine the art of filmmaking. Founded by visionaries passionate about storytelling and
          innovation, we're committed to pushing the boundaries of what's possible in film production.
        </p>
        <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
        <p className="mb-8">
          Our mission is to empower filmmakers and storytellers with the most advanced tools and techniques, enabling
          them to bring their boldest visions to life. We believe in the power of technology to enhance creativity, not
          replace it, and we're dedicated to creating a future where innovation and artistry go hand in hand.
        </p>
        <h2 className="text-2xl font-semibold mb-4">Our Approach</h2>
        <p className="mb-8">
          At Holocene Films, we take a holistic approach to filmmaking. We integrate blockchain technology for secure
          and transparent production processes, leverage AI to streamline workflows, and utilize cutting-edge automation
          to enhance efficiency. Our team of experts works closely with clients to ensure that every project benefits
          from our technological prowess while maintaining its unique creative vision.
        </p>
        <h2 className="text-2xl font-semibold mb-4">Our Services</h2>
        <ul className="list-disc list-inside mb-8 space-y-2">
          <li>Full-Service Film Production</li>
          <li>Blockchain Integration in Filmmaking</li>
          <li>AI-Powered Post-Production</li>
          <li>Automated Workflow Solutions</li>
          <li>Crypto-Enabled Film Financing</li>
          <li>Web3 Distribution Platforms</li>
        </ul>
        <h2 className="text-2xl font-semibold mb-4">Join the Revolution</h2>
        <p className="mb-8">
          Whether you're an established filmmaker looking to embrace new technologies or a visionary with a
          groundbreaking idea, Holocene Films is your partner in bringing cinematic dreams to reality. We're not just
          making films; we're shaping the future of the industry.
        </p>
        <div className="bg-blue-100 dark:bg-blue-900 p-6 rounded-lg mb-8">
          <h2 className="text-2xl font-semibold mb-4">Ready to transform your filmmaking journey?</h2>
          <p className="mb-4">
            Get in touch with us to learn more about how Holocene Films can elevate your next project.
          </p>
          <a href="https://holocenefilmscontact.uwu.ai/" target="_blank" rel="noopener noreferrer">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">Get in Touch</Button>
          </a>
        </div>
      </main>
    </div>
  )
}
