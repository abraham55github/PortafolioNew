import Content from "../components/Content"
import Projects from "../components/Projects"
import Experience from "../components/Experience"
import Skills from "../components/Skills"
import AboutMe from "../components/AboutMe"
import ContactCta from "../components/ContactCta"

export default function Inicio() {
    return (
        <main id="main">
            <Content />
            <Projects />
            <Experience />
            <Skills />
            <AboutMe />
            <ContactCta />
        </main>
    )
}
