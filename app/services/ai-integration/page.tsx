import { Button } from "@/components/ui/button"
import Link from 'next/link'

export default function AIIntegration() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl font-bold mb-8">AI Integration</h1>
        <p className="text-xl mb-8">
          Unlock your business's full potential with our sophisticated AI solutions. We seamlessly integrate artificial intelligence to drive automation, enhance decision-making, and uncover valuable insights that give your business a competitive edge.
        </p>
        <h2 className="text-2xl font-semibold mb-4">Our AI Services</h2>
        <ul className="list-disc list-inside mb-8 space-y-2">
          <li>Machine learning model development and deployment</li>
          <li>Natural Language Processing (NLP) solutions</li>
          <li>Computer vision and image recognition systems</li>
          <li>Predictive analytics and forecasting</li>
          <li>AI-powered chatbots and virtual assistants</li>
        </ul>
        <h2 className="text-2xl font-semibold mb-4">AI Technologies We Utilize</h2>
        <ul className="list-disc list-inside mb-8 space-y-2">
          <li>TensorFlow and PyTorch for deep learning</li>
          <li>OpenAI GPT for advanced language models</li>
          <li>Google Cloud AI and AWS SageMaker for cloud-based AI services</li>
          <li>Scikit-learn for traditional machine learning algorithms</li>
          <li>NVIDIA CUDA for GPU-accelerated computing</li>
        </ul>
        <div className="bg-green-100 dark:bg-green-900 p-6 rounded-lg mb-8">
          <h2 className="text-2xl font-semibold mb-4">Ready to harness the power of AI?</h2>
          <p className="mb-4">Contact us to discover how our AI integration services can drive innovation and efficiency in your business.</p>
          <a href="https://holocenefilmscontact.uwu.ai/" target="_blank" rel="noopener noreferrer">
            <Button className="bg-green-600 hover:bg-green-700 text-white">Get Started</Button>
          </a>
        </div>
      </main>
    </div>
  )
}
