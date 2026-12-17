


function Contacts({ show, onClose }) {
    if (!show) return null
  return (
    <div className="contacts">
      <button className="close-button" onClick={onClose}>↩ &nbsp;Back to dashboard</button>
      <div className="contacts-content">
        <h1>Contacts</h1>
        <p>Feel free to reach out to me at any time!</p>
        <ul>
            <a target="_blank" href="https://wa.me/254740246377">
                <img src="/whatsapp-logo.png" alt="WhatsApp"></img>
            </a>
            <a target="_blank" href="mailto:joshuangoso8@gmail.com">
                <img src="/gmail-logo.png" alt="Gmail"></img>
            </a>
            <a target="_blank" href="https://t.me/+254740246377">
                <img src="/telegram-logo.png" alt="telegram"></img>
            </a>
            <a target="_blank" href="https://github.com/joshuu-cmd">
                <img src="/github-logo.png" alt="GitHub"></img>
            </a>
        </ul>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  )
}
export default Contacts