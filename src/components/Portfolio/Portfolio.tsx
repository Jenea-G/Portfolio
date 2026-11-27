import "./Portfolio.css";
import picnic_app from "../../assets/images/picninc_app.png";

export function Portfolio() {
    return (
        <section>
            <div className="container">
                <div className="title">
                    <h1>Portfolio</h1>
                    <p>Explore my works..</p>
                </div>

                <h2>Web projects</h2>
                <Projects />
            </div>
        </section>

    )
}

function Projects() {
    return (
        <div className="project-grid">
            <article className="project-grid__card">
                <a href="https://picnicapp-o5mt.onrender.com/" target="_blank" className="project-grid__header">
                    <h3>Picnic App</h3>
                    <img src={picnic_app} alt="" />
                </a>
                <ul className="project-grid__links">
                    <li><a href="https://picnicapp-o5mt.onrender.com/" target="_blank">Website</a></li>
                    <li><a href="https://github.com/Jenea-G/web-project-1" target="_blank">GitHub repository</a></li>
                    <li><a href="https://www.figma.com/design/MqkhYF9iCc9kLxuaGuAJND/Picnic-App-wireframes?node-id=210-570" target="_blank">Design Systhem</a></li>
                </ul>

                <div className="project-grid__tags">
                    <p>Flask</p>
                    <p>Python</p>
                    <p>Design</p>
                    <p>Programming</p>
                </div>

            </article>

        </div>
    )
}