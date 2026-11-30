import React from "react";
import { Link } from "react-router-dom";
import Header from "../Components/Header";

const projects = [
    {
        id: "altruistic-collaboration",
        videoId: "kgdDk6tI5J8",
        title: "Learning Altruistic Collaboration in Heterogeneous Multi-Team Systems",
        status: "Under review · IEEE Transactions on Robotics · Second round",
        methods: ["Graph neural networks", "Combinatorial optimization", "Decentralized decision-making"],
        description: "Learning how heterogeneous robot teams can share resources while accounting for robot capabilities, transfer costs, and ecology-inspired collaboration criteria. The allocation problem is NP-hard; a graph neural network approximates optimizer-generated decisions.",
        results: [
            "Trained and evaluated on 18,000 optimizer-labeled instances, achieving 90.37% mean exact robot-to-team assignment accuracy across three training runs.",
            "In an 18-robot benchmark, reduced complete allocation-loop runtime from 35.4 s with exhaustive optimization to 0.228 s with the GNN—approximately 155× faster.",
        ],
        link: "/publications#altruistic-collaboration",
        linkText: "Paper and experiments",
    },
    {
        id: "freehand-sketching",
        videoId: "iVbwI8mktBI",
        title: "Freehand Sketching for End-User Programming of Robot Swarms",
        status: "Submitted to IEEE ICRA 2027 · Preprint available",
        methods: ["Computer vision", "Formation control", "Human-swarm interaction"],
        description: "A sketch-to-swarm pipeline that turns freehand drawings into formations on physical robots. It combines image feature extraction, Hungarian assignment, graph rigidity, and distance-based control to connect human intent with coordinated robot motion.",
        results: [
            "Evaluated with 20 participants and 42 drawings, achieving a mean System Usability Scale score of 84.25.",
            "Tested formations converged within a 0.025 m tolerance.",
        ],
        link: "/publications#freehand-sketching",
        linkText: "Paper and experiments",
    },
    {
        id: "energy-scheduling",
        title: "Learning Energy-Based Scheduling for Collaborative Robot Mobility",
        status: "Ongoing research",
        methods: ["Deep neural networks", "Mixed-integer linear programming", "Receding horizon planning"],
        description: "Energy-aware mobility scheduling for collaborating robots, formulated as a mixed-integer linear program that incorporates terrain-dependent energy costs, collaboration modes, and switching costs.",
        results: [
            "Developing a neural network scheduler using optimization-generated training examples to approximate decisions over finite look-ahead horizons.",
        ],
        link: "/research#learning",
        linkText: "Related research direction",
    },
];

export default function Projects() {
    return (
        <main className="page-shell" id="main-content" tabIndex={-1}>
            <Header compact />
            <section className="section-intro">
                <p className="section-kicker">Selected research projects</p>
                <h2>From allocation algorithms to physical robot systems.</h2>
                <p>PhD research connecting learning, control, and optimization with multi-robot collaboration and human-swarm interaction.</p>
            </section>
            <section className="project-list" aria-label="Selected research projects">
                {projects.map((project) => (
                    <article className="project-card" id={project.id} key={project.id} aria-labelledby={`${project.id}-title`}>
                        <p className="project-status">{project.status}</p>
                        <h3 id={`${project.id}-title`}>{project.title}</h3>
                        <div className="tag-row">
                            {project.methods.map((method) => <span className="pill" key={method}>{method}</span>)}
                        </div>
                        <p>{project.description}</p>
                        <ul>{project.results.map((result) => <li key={result}>{result}</li>)}</ul>
                        {project.videoId && (
                            <figure className="project-video">
                                <div className="project-video-frame">
                                    <iframe
                                        src={`https://www.youtube-nocookie.com/embed/${project.videoId}`}
                                        title={`${project.title} — experiment video`}
                                        loading="lazy"
                                        referrerPolicy="strict-origin-when-cross-origin"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        allowFullScreen
                                    />
                                </div>
                                <figcaption>
                                    <a href={`https://youtu.be/${project.videoId}`} target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
                                </figcaption>
                            </figure>
                        )}
                        <Link className="button-secondary" to={project.link}>{project.linkText}</Link>
                    </article>
                ))}
            </section>
            <section className="feature-band">
                <div>
                    <p className="section-kicker">Computer engineering in practice</p>
                    <h2>Connecting algorithms and hardware.</h2>
                </div>
                <div>
                    <p>Built and maintained 34 differential-wheeled robots with lab teammates, spanning assembly, debugging, repair, system troubleshooting, and Vicon motion capture integration. This experimental work builds on a foundation in computer architecture, microcontrollers, and embedded systems.</p>
                    <Link className="button-secondary" to="/vitae#cv-industry">Explore engineering experience</Link>
                </div>
            </section>
        </main>
    );
}
