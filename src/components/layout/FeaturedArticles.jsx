import { ArrowUpRight } from "lucide-react";

const articles = [
    {
        title: "Understanding WebRTC Internals: ICE, STUN, TURN, and SDP explained",
        platform: "Medium",
        url: "https://medium.com/@avishekadhikary42/understanding-webrtc-internals-ice-stun-turn-and-sdp-explained-2e0feff41daf",
        date: "Feb 2024",
        excerpt: "A guide to ICE candidates, STUN and TURN servers, and the Session Description Protocol.",
    },
    {
        title: "Why WebRTC works on LAN but breaks on WAN ?",
        platform: "Medium",
        url: "https://medium.com/@avishekadhikary/why-webrtc-works-on-lan-but-breaks-on-wan-8f1c24e705a5",
        date: "Jan 2024",
        excerpt: "What changes when a peer connection moves from a local network to the public internet.",
    },
    {
        title: "WebRTC Scaling Explained: Mesh, MCU, and SFU Architectures",
        platform: "Medium",
        url: "https://medium.com/@avishekadhikary/webrtc-scaling-explained-mesh-mcu-and-sfu-architectures-90bfb3394dc2",
        date: "Dec 2023",
        excerpt: "Trade-offs between mesh, MCU, and SFU approaches for group video calls.",
    },
];

export const FeaturedArticles = () => (
    <section
        id="articles"
        aria-labelledby="articles-title"
        className="py-[clamp(4rem,10vw,8rem)] px-[clamp(1.25rem,6vw,6.5rem)] border-t border-line bg-transparent scroll-mt-20"
    >
        <div className="grid w-[min(100%,1240px)] grid-cols-[minmax(220px,0.72fr)_minmax(0,1.5fr)] max-[760px]:grid-cols-1 gap-[clamp(2rem,7vw,7rem)] max-[760px]:gap-8 mx-auto">
            <header className="sticky top-28 self-start max-[760px]:static">
                <h2
                    id="articles-title"
                    className="m-0 text-paper text-balance text-[clamp(2.25rem,4.2vw,3.8rem)] font-bold tracking-[-0.055em] leading-none"
                >
                    Technical writing
                </h2>
                <p className="max-w-[18rem] mt-4 mb-[1.4rem] text-muted leading-[1.6]">
                    Notes on real-time media, peer connections, and the systems behind them.
                </p>
                <a
                    href="https://medium.com/@avishekadhikary"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-[0.45rem] text-accent text-[0.9rem] font-semibold no-underline hover:text-highlight hover:underline underline-offset-[0.22em] cursor-pointer transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px]"
                >
                    All writing on Medium <ArrowUpRight size={16} aria-hidden="true" />
                </a>
            </header>

            <div>
                {articles.map((article) => (
                    <article key={article.url} className="border-t border-line last:border-b last:border-line">
                        <a
                            className="group grid min-h-[150px] max-[760px]:min-h-0 grid-cols-[8.5rem_minmax(0,1fr)_auto] max-[760px]:grid-cols-[1fr_auto] items-center gap-5 max-[760px]:gap-x-4 max-[760px]:gap-y-[0.35rem] py-[1.4rem] max-[760px]:py-5 text-paper no-underline cursor-pointer transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px]"
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <p className="m-0 text-muted font-mono text-[0.72rem] leading-[1.5] max-[760px]:col-span-full">
                                {article.platform}{" "}
                                <span aria-hidden="true" className="text-highlight">
                                    /
                                </span>{" "}
                                {article.date}
                            </p>
                            <div className="max-[760px]:min-w-0">
                                <h3 className="m-0 text-paper text-balance text-[clamp(1.1rem,1.7vw,1.4rem)] font-semibold leading-[1.3] group-hover:text-highlight">
                                    {article.title}
                                </h3>
                                <p className="max-w-[38rem] mt-[0.55rem] mb-0 text-muted text-[0.92rem] max-[760px]:text-[0.87rem] leading-[1.55]">
                                    {article.excerpt}
                                </p>
                            </div>
                            <span className="inline-flex min-h-[44px] items-center gap-[0.35rem] text-accent group-hover:text-highlight text-[0.8rem] font-semibold whitespace-nowrap">
                                Read article <ArrowUpRight size={16} aria-hidden="true" />
                            </span>
                        </a>
                    </article>
                ))}
            </div>
        </div>
    </section>
);

export default FeaturedArticles;
