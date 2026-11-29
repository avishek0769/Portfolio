
export function Hero() {
    return (
        <section id="hero" className="hero-section" aria-labelledby="hero-title">

            <div className="hero-inner">
                <div className="hero-copy">
                <p className="hero-kicker">
                    Avishek Adhikary <span className="hero-kicker-divider">/</span> Full stack developer
                    <span className="hero-kicker-divider">/</span> Kolkata, India
                </p>

                <h1 id="hero-title">
                    <span>From interface</span>
                    <span className="hero-title-second">to infrastructure.</span>
                </h1>

                <p className="hero-summary">
                    Full stack developer building web products across the screen, the services behind it, and the data underneath.
                </p>

                <div className="hero-actions">
                    <a className="hero-action hero-action-primary" href="#projects">See selected projects</a>
                    <a className="hero-action hero-action-secondary" href="mailto:avishekadhikary42@gmail.com">Email Avishek</a>
                </div>

                <div className="hero-stack" aria-label="Selected technologies">
                    <span className="hero-stack-label">Across the stack</span>
                    <span>React</span>
                    <span>Node.js</span>
                    <span>PostgreSQL</span>
                    <span>WebRTC</span>
                </div>
                </div>
                {/* <img className="hero-portrait" src="/ascii-me.png" alt="ASCII portrait of Avishek Adhikary" /> */}
            </div>
        </section>
    );
}
