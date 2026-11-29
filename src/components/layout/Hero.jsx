const ASCII_FIELD = createAsciiField();

function createAsciiField() {
    const rows = 29;
    const columns = 70;
    const tones = " .,:;+=*#%@";

    return Array.from({ length: rows }, (_, row) => {
        const y = (row / (rows - 1) - 0.5) * 2;

        return Array.from({ length: columns }, (_, column) => {
            const x = (column / (columns - 1) - 0.5) * 2;
            const radius = Math.sqrt((x + 0.08) ** 2 * 1.25 + (y - 0.02) ** 2 * 0.88);
            const contour = Math.sin(radius * 27 + Math.sin(x * 5 + y * 3) * 1.2);
            const fold = Math.cos(x * 8 - y * 4.5) * 0.18;
            const intensity = (contour + fold + 1.18) / 2.36;

            if (intensity < 0.37) return " ";

            const tone = Math.min(tones.length - 1, Math.floor(intensity * tones.length));
            return tones[tone];
        }).join("");
    }).join("\n");
}

export function Hero() {
    return (
        <section id="hero" className="hero-section" aria-labelledby="hero-title">
            <figure className="hero-ascii" aria-hidden="true">
                <pre>{ASCII_FIELD}</pre>
            </figure>

            <div className="hero-inner">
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
        </section>
    );
}
