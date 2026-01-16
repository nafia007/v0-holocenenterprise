import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Services from "./components/Services"
import Projects from "./components/Projects"
import AiConsultation from "./components/AiConsultation"
import Footer from "./components/Footer"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-white">
      <div className="fixed inset-0 bg-grid-gray-900/[0.02] dark:bg-grid-white/[0.01] bg-[size:50px_50px] backdrop-blur-sm" />
      <Navbar />
      <Hero />
      <div id="services">
        <Services />
      </div>
      <div id="projects">
        <Projects />
      </div>
      <div id="ai-consultation">
        <AiConsultation />
      </div>
      <Footer />
    </div>
  )
}
