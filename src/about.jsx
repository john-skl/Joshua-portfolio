



function About( { show, onClose } ) {
    if(!show) return null;
  return (
    <div className="about-content">
        <button className="close-button" onClick={onClose}>↩ &nbsp;Back to dashboard</button>
        <h2>About Me</h2>
        <p>Hello! I'm a passionate developer with experience in creating web applications.</p>
        <div className="about-details">
            <h3>PERSONAL DETAILS</h3>
            <p>Name: Joshua Malombe Ngoso</p>
            <p>Email: <a target="_blank" href="mailto:joshuangoso8@gmail.com">joshuangoso8@gmail.com</a></p>
            <p>Phone: <a target="_blank" href="tel:+254740246377">+254740246377</a> / <a target="_blank" href="tel:+254758422224">+254758422224</a></p>
            <p>Location: Nairobi, Kenya</p>

            <h3>PERSONAL PROFILE</h3>
            <p>I am a dedicated and enthusiastic developer with a strong foundation in JavaScript, React, and Node.js. I have a passion for creating efficient and scalable web applications.</p>
            <p>I have strong communication, teamwork, and problem-solving skills. Eager to apply my knowledge and abilities while gaining professional experience and contributing positively to the organization's goals.</p>
        </div>

    </div>
  );
}
export default About;