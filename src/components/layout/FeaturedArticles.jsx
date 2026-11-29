import { ArrowUpRight } from 'lucide-react';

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
    <section id="articles" aria-labelledby="articles-title" className="article-section">
        <div className="article-layout">
            <header className="article-heading">
                <b><h2 id="articles-title">Technical writing</h2></b>
                <p>Notes on real-time media, peer connections, and the systems behind them.</p>
                <a href="https://medium.com/@avishekadhikary" target="_blank" rel="noopener noreferrer">
                    All writing on Medium <ArrowUpRight size={16} aria-hidden="true" />
                </a>
            </header>

            <div className="article-list">
                {articles.map((article) => (
                    <article key={article.url}>
                        <a className="article-entry" href={article.url} target="_blank" rel="noopener noreferrer">
                            <p className="article-meta">{article.platform} <span aria-hidden="true">/</span> {article.date}</p>
                            <div className="article-copy">
                                <h3>{article.title}</h3>
                                <p>{article.excerpt}</p>
                            </div>
                            <span className="article-open">Read article <ArrowUpRight size={16} aria-hidden="true" /></span>
                        </a>
                    </article>
                ))}
            </div>
        </div>
    </section>
);

export default FeaturedArticles;
