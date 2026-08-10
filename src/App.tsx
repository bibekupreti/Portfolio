import { Navbar } from "@/components/Navbar/Navbar"
import { Hero } from "@/components/Hero/Hero"
import { Experience } from "./components/Experience/Experience"
import { Projects } from "./components/Projects/Projects"
import { About } from "./components/About/About"
import { Contact } from "./components/Contact/Contact"
import { Analytics } from "@vercel/analytics/react"

export function App() {
  return (
    <>
      <Navbar />
      <main id="content">
        <Hero />
        <Projects />
        <Experience />
        <About />
        <Contact />
      </main>
      <Analytics/>
    </>
  )
}
