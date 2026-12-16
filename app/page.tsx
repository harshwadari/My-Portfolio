import Education from "./components/education"
import Skills from "./components/skills"
import Projects from "./components/projects"
import Contact from "./components/contact"
import Footer from "./components/footer"
import Section1 from "./components/section1"
import About from "./components/about"
import CodingProfiles from "./components/codingProfiles"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Section1 />
      <About />
      <Projects />
      <Skills />
      <CodingProfiles />
      <Education />
      <Contact direct={Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM && process.env.TURNSTILE_SECRET_KEY && process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY)} />
      <Footer />
    </main>
  )
}