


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
            <a href="">
              <img src="/github-logo.png" alt="Project 1"></img>
            </a>
          </li>
          <li>
            <a href="">
              <img></img>
            </a>
          </li>
          <li>
            <a href="">
              <img></img>
            </a>
          </li>
          <li>
            <a href="">
              <img></img>
            </a>
          </li>
        </ul>
      </div>
    </div>
  )
}
export default Projects