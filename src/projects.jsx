


function Projects({ show, onClose }) {
  if (!show) return null;
  return (
    <div className="projects">
      <button className="close-button" onClick={onClose}>↩ &nbsp;Back to dashboard</button>
      <div className="projects-content">
        <h1>Projects</h1>
        <p>Here are some of my projects:</p>
      </div>
    </div>
  )
}
export default Projects