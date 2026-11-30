import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const disciplines = ["web products", "backend systems", "real-time apps", "useful tools"];

export function Hero() {
    const [activeWord, setActiveWord] = useState(0);
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        if (reduceMotion) return undefined;
        const interval = window.setInterval(() => {
            setActiveWord((current) => (current + 1) % disciplines.length);
        }, 3200);
        return () => window.clearInterval(interval);
    }, [reduceMotion]);

    return (
        <section id="hero" className="hero-section" aria-labelledby="hero-title">
            <div className="hero-inner">
                <div className="hero-copy">
                    <p className="hero-kicker">
                        {/* <span className="hero-kicker-mark" aria-hidden="true">AA</span> */}
                        <span>Full stack developer</span>
                        <span className="hero-kicker-divider" aria-hidden="true">/</span>
                        <span>Kolkata, India</span>
                    </p>

                    <h1 id="hero-title">Avishek Adhikary</h1>

                    <p className="hero-rotator" aria-label={`I build ${disciplines[activeWord]}`}>
                        <span className="hero-rotator-prefix" aria-hidden="true">I build</span>
                        <span className="hero-rotator-window" aria-hidden="true">
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.span
                                    key={disciplines[activeWord]}
                                    className="hero-rotator-word"
                                    initial={reduceMotion ? false : { y: "100%", opacity: 0 }}
                                    animate={{ y: "0%", opacity: 1 }}
                                    exit={reduceMotion ? undefined : { y: "-100%", opacity: 0 }}
                                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                                >
                                    {disciplines[activeWord]}
                                </motion.span>
                            </AnimatePresence>
                        </span>
                    </p>

                    <p className="hero-summary">
                        I take ideas from interface to infrastructure, building practical products across the screen, the services behind it, and the data underneath.
                    </p>

                    <div className="hero-actions">
                        <a className="hero-action hero-action-primary" href="#projects">See selected projects</a>
                        <a className="hero-action hero-action-secondary" href="#contact">Get in touch</a>
                    </div>
                </div>

                {/* <div className="hero-visual" aria-hidden="true">
                    <img className="hero-portrait" src="/ascii-me.png" alt="" fetchPriority="high" />
                    <span className="hero-coordinate hero-coordinate-top">BUILD / 001</span>
                    <span className="hero-coordinate hero-coordinate-bottom">FULL STACK · KOLKATA</span>
                </div> */}
            </div>
        </section>
    );
}
