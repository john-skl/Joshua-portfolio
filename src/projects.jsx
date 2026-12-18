


function Projects({ show, onClose }) {
  if (!show) return null;
  return (
    <div className="projects">
      <button className="close-button" onClick={onClose}>↩ &nbsp;Back to dashboard</button>
      <div className="projects-content">
        <h1>Projects</h1>
        <p>Here are some of my projects:</p>
        <ul>
          <li>
            <a target="_blank" href="https://dekut-portal.vercel.app">
              <img src="/Dekut.png" alt="Project 1"></img>
              <p id="label">Dedan Kimathi University Student portal</p>
            </a>
          </li>
          <li>
            <a target="_blank" href="https://boutique-ruddy-one.vercel.app">
              <img src="/Boutique.png" alt="Project 2"></img>
              <p id="label">A Boutique website with admin page to manage public page</p>
            </a>
          </li>
          <li>
            <a target="_blank" href="https://gaming-platform-omega.vercel.app">
              <img src="/gaming.png"></img>
              <p id="label">A gaming website</p>
            </a>
          </li>
          <li>
            <a target="_blank" href="https://doggo-alpha.vercel.app">
              <img src="/Doggo.png" alt="Project 4"></img>
              <p id="label">A Generative AI Application</p>
            </a>
          </li>
          <li>
            <a target="_blank" href="https://ann-web-three.vercel.app">
              <img src="/saloon.png" alt="Project 5"></img>
              <p id="label">A Beauty website</p>
            </a>
          </li>
        </ul>
      </div>
    </div>
  )
}
export default Projects