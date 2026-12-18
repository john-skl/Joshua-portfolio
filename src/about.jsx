



function About( { show, onClose } ) {
    if(!show) return null;
  return (
    <div className="about-content">
        <button className="close-button" onClick={onClose}>↩ &nbsp;Back to dashboard</button>
        <h2>About Me</h2>
        <p>Hello! I'm a passionate developer with experience in creating web applications.</p>
        <button onClick={() => window.print()}>Save CV as PDF</button>
        <div className="about-details">
            <h1>CURRICULUM VITAE</h1>
            <h3>PERSONAL DETAILS</h3>
            <p>Name: Joshua Malombe Ngoso</p>
            <p>Email: <a target="_blank" href="mailto:joshuangoso8@gmail.com">joshuangoso8@gmail.com</a></p>
            <p>Phone: <a target="_blank" href="tel:+254740246377">+254740246377</a> / <a target="_blank" href="tel:+254758422224">+254758422224</a></p>
            <p>Location: Nairobi, Kenya</p>

            <h3>PERSONAL PROFILE</h3>
            <p>I am a dedicated and enthusiastic developer with a strong foundation in JavaScript, React, PHP, HTML and Node.js. I have a passion for creating efficient and scalable web applications.</p>
            <p>I have strong communication, teamwork, and problem-solving skills. Eager to apply my knowledge and abilities while gaining professional experience and contributing positively to the organization's goals.</p>

            <h3>CAREER OBJECTIVE</h3>
            <p>To secure an opportunity where I can utilize my skills, knowledge, and abilities, gain practical experience, and contribute to the success of the organization.</p>

            <h3>EDUCATION BACKGROUND</h3>
            <table>
                <thead>
                    <tr>
                        <th>Year</th>
                        <th>Institution</th>
                        <th>Qualification</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>2023 - present</td>
                        <td>Chuka University</td>
                        <td>Bsc in Computer Science</td>
                    </tr>
                    <tr>
                        <td>2019 - 2022</td>
                        <td>Kyome Boys' secondary school</td>
                        <td>Kenya Certificate of Secondary Education(KCSE)</td>
                    </tr>
                    <tr>
                        <td>2011 - 2018</td>
                        <td>Rodham & Mitchell primary school</td>
                        <td>Kenya Certificate of Primary Education(KCPE)</td>
                    </tr>
                </tbody>
            </table>

            <h3>WORK EXPERIENCE</h3>
            <p>I have no formal work experience yet, but I am actively seeking opportunities to apply my skills and knowledge in a professional setting.</p>

            <h3 id="skill">SKILLS</h3>
            <ul>
                <li>Communication skills</li>
                <li>Team work and collaboration</li>
                <li>Problem-solving abilities</li>
                <li>Time management</li>
                <li>Adaptability</li>
                <li>Computer literacy</li>
            </ul>

            <h3>HOBBIES</h3>
            <ul>
                <li>Coding</li>
                <li>Playing video games</li>
                <li>Adventuring</li>
            </ul>

            <h3>LANGUAGES</h3>
            <ul>
                <li>English</li>
                <li>Swahili</li>
            </ul>

            <h3>REFEREES</h3>
            <p>Available upon request.</p>
        </div>

    </div>
  );
}
export default About;