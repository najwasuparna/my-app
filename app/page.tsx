import Contact from "./components/contact";
import Education from "./components/education";
import Hero from "./section/hero";
import Skills from "./section/skills";

export default function Home() {
  return (
    <>
      <Hero />
      <Skills />
      <Education />
      <Contact />
    </>
  );
}