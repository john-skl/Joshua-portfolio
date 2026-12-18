
import { useState } from 'react'
import Projects from './projects.jsx'
import Contact from './contacts.jsx'
import About from './about.jsx'

function Dashboard() {
    const [contact, setContact] = useState(false)
    const [projects, setProjects] = useState(false)
    const [about, setAbout] = useState(false)
  return (
    <div className="dashboard">
        <header>
            <img src="/profile.png" alt="Logo" />
            <div>
                <h1>Hi, welcome to the Dashboard.</h1>
                <h1>I'm Joshua Malombe.</h1>
                <p>A frontend developer and a cybersecurity specialist.</p>
            </div>
        </header>
        <div className="buttons">
            <button onClick={() => setProjects(true)}>View Projects</button>
            <button onClick={() => setContact(true)}>Contact Me</button>
            <button onClick={() => setAbout(true)}>About Me</button>
        </div>
        <Projects show={projects} onClose={() => setProjects(false)}/>
        <Contact show={contact} onClose={() => setContact(false)} />
        <About show={about} onClose={() => setAbout(false)} />
        <p>I'm a passionate frontend developer and cybersecurity specialist with experience in creating secure and efficient web applications.</p>
        <p>I'm also very good at Kali and networking.</p>
        <div className="skills">
            <h2>Skills:</h2>
            <ul>
                <li>Frontend Development</li>
                <li>Cybersecurity</li>
                <li>Kali Linux</li>
                <li>Networking</li>
            </ul>
        </div>
        <div className='languages'>
            <h2>Programming Languages</h2>
            <ul>
                <li>JavaScript</li>
                <li>React</li>
                <li>HTML</li>
                <li>CSS</li>
                <li>PHP</li>
                <li>MySQL</li>
                <li>PostgreSQL</li>
            </ul>
        </div>
    </div>
  )
}

export default Dashboard