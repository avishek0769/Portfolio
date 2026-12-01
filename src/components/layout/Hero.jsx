import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const disciplines = [
    "web/mobile apps",
    "business websites",
    "backend systems",
    "real-time systems",
    "cloud platforms",
    "AI-powered tools",
];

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
        <section
            id="hero"
            className="relative isolate flex min-h-[min(900px,100svh)] max-[760px]:min-h-0 items-center max-[760px]:items-start overflow-clip pt-[7.25rem] max-[760px]:pt-[6.25rem] px-[clamp(1.25rem,6vw,6.5rem)] pb-16 max-[760px]:pb-12 bg-transparent scroll-mt-20"
            aria-labelledby="hero-title"
        >
            <div className="relative z-[1] grid grid-cols-[minmax(0,1.25fr)_minmax(250px,0.75fr)] max-[760px]:grid-cols-1 items-center gap-[clamp(2rem,5vw,5rem)] max-[760px]:gap-8 w-[min(100%,1240px)] mx-auto">
                <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-[0.55rem] m-0 mb-6 text-muted font-mono text-[clamp(0.72rem,1vw,0.88rem)] tracking-[0.015em]">
                        <span>Full stack developer</span>
                        <span className="text-highlight" aria-hidden="true">
                            /
                        </span>
                        <span>Kolkata, India</span>
                    </p>

                    <h1
                        id="hero-title"
                        className="max-w-none max-[760px]:max-w-full whitespace-nowrap max-[760px]:whitespace-normal m-0 font-pixel text-paper text-balance text-[clamp(3.5rem,7.1vw,6.5rem)] max-[760px]:text-[clamp(2.8rem,9vw,4.2rem)] max-[430px]:text-[clamp(2.3rem,11.5vw,3rem)] font-semibold leading-[1.04] max-[760px]:leading-[1.08]"
                    >
                        <span className="max-[760px]:block">Avishek</span>{" "}
                        <span className="max-[760px]:block">Adhikary</span>
                    </h1>

                    <p
                        className="flex items-baseline gap-[0.55em] min-h-[1.8em] mt-[0.85rem] mb-0 text-paper text-[clamp(1.5rem,2.8vw,2.55rem)] font-medium"
                        aria-label={`I build ${disciplines[activeWord]}`}
                    >
                        <span className="text-muted text-[1.2rem] sm:text-[1.6rem] md:text-[1.85rem] lg:text-[2.32rem]" aria-hidden="true">
                            I build
                        </span>
                        <span
                            className="relative inline-block min-w-[10ch] text-paper"
                            aria-hidden="true"
                        >
                            <span className="block overflow-hidden">
                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.span
                                        key={disciplines[activeWord]}
                                        className="block text-[1.2rem] sm:text-[1.6rem] md:text-[1.85rem] lg:text-[2.32rem] whitespace-nowrap text-[#66d2f6]"
                                        initial={reduceMotion ? false : { y: "100%", opacity: 0 }}
                                        animate={{ y: "0%", opacity: 1 }}
                                        exit={reduceMotion ? undefined : { y: "-100%", opacity: 0 }}
                                        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                                    >
                                        {disciplines[activeWord]}
                                    </motion.span>
                                </AnimatePresence>
                            </span>

                            {/* Hand-drawn pencil underline — two rough strokes */}
                            <motion.svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="absolute left-0 w-full overflow-visible pointer-events-none"
                                style={{ bottom: "-0.22em", height: "0.45em" }}
                                preserveAspectRatio="none"
                                viewBox="0 0 200 12"
                                aria-hidden="true"
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={{ pathLength: 1, opacity: 1 }}
                                transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            >
                                {/* stroke 1 — slightly wavy, dips a little */}
                                <motion.path
                                    d="M 1 5 C 18 3, 38 8, 60 5 C 82 2, 102 7, 124 5 C 146 3, 166 7, 199 5"
                                    fill="none"
                                    stroke="#66d2f6"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{ pathLength: 1, opacity: 0.75 }}
                                    transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                                />
                                {/* stroke 2 — slightly lower, drifts a bit more, offset for pencil feel */}
                                <motion.path
                                    d="M 2 8.5 C 22 6.5, 44 11, 68 8 C 92 5, 114 10, 138 8 C 162 6, 180 10, 199 8"
                                    fill="none"
                                    stroke="#66d2f6"
                                    strokeWidth="1.1"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{ pathLength: 1, opacity: 0.45 }}
                                    transition={{ duration: 0.5, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
                                />
                            </motion.svg>
                        </span>
                    </p>

                    <p className="max-w-[35rem] max-[760px]:max-w-[33rem] mt-[1.8rem] mb-0 text-muted text-[clamp(1rem,1.4vw,1.2rem)] leading-[1.65]">
                        I take ideas from interface to infrastructure, building practical products across the screen,
                        the services behind it, and the data underneath.
                    </p>

                    <div className="flex flex-wrap max-[430px]:flex-col max-[430px]:items-stretch gap-[0.8rem] mt-8">
                        <a
                            className="inline-flex min-h-[48px] max-[430px]:w-full items-center justify-center px-[1.05rem] py-[0.72rem] border border-accent bg-accent text-ink text-[0.92rem] font-semibold no-underline hover:bg-[#66d2f6] hover:border-[#66d2f6] cursor-pointer transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px]"
                            href="#projects"
                        >
                            See selected projects
                        </a>
                        <a
                            className="inline-flex min-h-[48px] max-[430px]:w-full items-center justify-center px-[1.05rem] py-[0.72rem] border border-line text-paper text-[0.92rem] font-semibold no-underline hover:border-accent hover:bg-accent-soft cursor-pointer transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px]"
                            href="#contact"
                        >
                            Get in touch
                        </a>
                    </div>
                </div>

                {/* <div className="relative grid min-h-[440px] max-[760px]:min-h-[280px] place-items-center border-l max-[760px]:border-l-0 max-[760px]:border-t border-line max-[760px]:py-8" aria-hidden="true">
                    <img className="block w-[min(100%,430px)] max-[760px]:w-[min(70vw,330px)] max-h-[min(62vh,580px)] max-[760px]:max-h-[38vh] object-contain grayscale" src="/ascii-me.png" alt="" fetchPriority="high" />
                    <span className="absolute top-0 right-0 text-muted font-mono text-[0.65rem] tracking-[0.08em]">BUILD / 001</span>
                    <span className="absolute right-0 bottom-0 text-muted font-mono text-[0.65rem] tracking-[0.08em]">FULL STACK · KOLKATA</span>
                </div> */}
            </div>
        </section>
    );
}
