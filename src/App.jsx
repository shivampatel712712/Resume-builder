import { useEffect, useState } from "react"
import Header from "./components/Header"
import Contact from "./components/Contact"
import Summary from "./components/Summary"
import Skills from "./components/Skills"
import Education from "./components/Education"
import Projects from "./components/Projects"
import ContactForm from "./components/ContactForm"
import "./App.css"

function App() {

  const [resumeData, setResumeData] = useState(null)

  useEffect(() => {

    const data = {
      name: "Shivam Patel",

      location: "Anand / Ravdapura",

      contact: {
        email: "shivampatel0712@gmail.com",
        phone: "+91 6352821160",
        github: "https://github.com/shivampatel712712",
        linkedin: "https://www.linkedin.com/in/shivam-patel-9a2a7831b"
      },

      summary:
        "Dedicated B-Tech student specializing in Information Technology with strong foundation in web development. Proficient in modern technologies including HTML, CSS, JavaScript, React, Node.js, and database management. Known for excellent communication skills and collaborative teamwork approach.",

      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js",
        "Git",
        "GitHub",
        "MySQL",
        "Communication",
        "Teamwork"
      ]
    }

    setTimeout(() => {
      setResumeData(data)
    }, 1000)

  }, [])

  if (!resumeData) {

    return (

      <>

        <h1 className="zp-loading">
          Preparing your LumenCV profile
        </h1>

        <p className="zp-loading-sub">
          Almost ready…
        </p>

      </>
    )
  }

  return (

    <>

      <div className="zp-container">

        <div className="zp-resume-card">

          <Header
            name={resumeData.name}
            location={resumeData.location}
          />

          <Contact contact={resumeData.contact} />

          <Summary summary={resumeData.summary} />

          <Skills skills={resumeData.skills} />

          <Education />

          <Projects />

          <ContactForm />

        </div>

      </div>

    </>
  )
}

export default App
