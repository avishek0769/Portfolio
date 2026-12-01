import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import {
    ChevronLeft,
    ChevronRight,
    ExternalLink,
    Smartphone,
    Globe,
    CheckCircle2,
    Maximize2,
    X,
    ArrowRight,
} from "lucide-react";

const freelanceProjects = [
    {
        id: "8th-day-cafe",
        title: "8th Day Café - Café & Bakery Website",
        category: "Food Business",
        isApp: false,
        link: "https://8thdaycafe.netlify.app",
        images: Array.from({ length: 9 }, (_, i) => `/freelancing-projects/cafe/cafe-${i + 1}.png`),
        description:
            "A premium editorial-style website for 8th Day Café, bringing its American café culture and Kolkata presence to life through immersive visuals, thoughtful storytelling, and an elegant digital menu.",
        features: [
            { label: "Brand Presence", value: "Dedicated Digital Identity" },
            { label: "Menu Experience", value: "Interactive Digital Menu" },
            { label: "Customer Discovery", value: "Centralised Café Information" },
        ],
        benefits: [
            "Builds a distinctive online identity that reflects the café's American roots and personality",
            "Presents signature coffees, beverages, and bakery offerings through an organised visual menu",
            "Uses editorial typography, warm colours, and subtle animations to create a premium café experience",
            "Highlights the brand's story, philosophy, and connection with the Kolkata community",
            "Makes essential café information and visit details easily accessible",
        ],
    },
    {
        id: "unevox",
        title: "Unevox - Social Media Marketing Agency Website",
        category: "Business Website & Digital Agency",
        isApp: false,
        link: "https://unevox.netlify.app",
        images: Array.from({ length: 13 }, (_, i) => `/freelancing-projects/unevox/unevox-${i + 1}.png`),
        description:
            "Designed and developed a complete business website for Unevox Services OPC Pvt. Ltd., a creative media and digital marketing agency. The website showcases its services, brand collaborations, sports campaigns, cultural projects, achievements, and creative portfolio through a distinctive editorial design. Built to establish brand credibility, communicate the agency's capabilities, and turn visitors into potential clients.",
        features: [
            { label: "Business Focus", value: "Client Acquisition" },
            { label: "Portfolio", value: "20+ Brands & Companies" },
            { label: "Content Management", value: "Sanity CMS" },
        ],
        benefits: [
            "Builds brand credibility through a premium digital presence that reflects the quality of Unevox's creative work.",
            "Helps attract potential clients by presenting the agency's services, expertise, campaigns, and brand collaborations.",
            "Creates more opportunities for client enquiries through clear calls to action and integrated lead generation forms.",
            "Empowers the team to independently publish blogs and manage website content through Sanity CMS.",
            "Establishes a responsive, search-engine-friendly platform to strengthen online visibility and support long-term business growth.",
        ],
    },
    {
        id: "farmigo",
        title: "Farmigo - Agricultural E-commerce Mobile App",
        category: "Mobile Commerce & Agriculture",
        isApp: true,
        link: null,
        images: Array.from({ length: 10 }, (_, i) => `/freelancing-projects/farmigo/farmigo-${i + 1}.jpeg`),
        description:
            "Farmigo is a React Native mobile application built for agricultural e-commerce. Customers can browse products across categories, manage their cart, place orders, make payments, and track their purchases, while sellers can manage products, inventory, and incoming orders through the platform.",
        features: [
            {
                label: "Platform",
                value: "Mobile Commerce",
            },
            {
                label: "Customer Experience",
                value: "End-to-End Ordering",
            },
            {
                label: "Seller Operations",
                value: "Product & Order Management",
            },
        ],
        benefits: [
            "Expands the business's reach by providing customers with a digital platform to discover and purchase agricultural products",
            "Creates a more convenient buying experience, making it easier for customers to browse products and complete purchases",
            "Streamlines seller operations by bringing product listings, inventory, and order management into one platform",
            "Digitises the ordering and payment process, reducing dependence on manual order handling",
            "Establishes a scalable digital sales channel that can support business growth and a wider customer base",
        ],
    },
    {
        id: "restaurant",
        title: "Ember & Oak - Restaurant & Direct Online Ordering",
        category: "Hospitality & Food Business",
        isApp: false,
        link: "https://embernoakfood.netlify.app",
        images: Array.from({ length: 16 }, (_, i) => `/freelancing-projects/restaurant/restaurant-${i + 1}.png`),
        description:
            "A sleek, mouth-watering restaurant website engineered to give diners a digital table reservation experience and a zero-commission direct online ordering system.",
        features: [
            { label: "Delivery Platform Fees", value: "Saved 30% per order" },
            { label: "Direct Table Bookings", value: "2x Weekend Revenue" },
            { label: "Mobile Visitors", value: "Instant Digital Menu" },
        ],
        benefits: [
            "Reclaims high commission margins lost to third-party food delivery apps",
            "Interactive QR-code digital menu for instant contactless dining table orders",
            "Instant SMS & email reservation confirmations for customer convenience",
            "Showcases food photography and customer reviews to drive walk-in traffic",
        ],
    },
    {
        id: "clothing",
        title: "Urban Threads - Boutique Fashion E-Commerce Website",
        category: "Fashion & E-Commerce",
        isApp: false,
        link: "https://urbanthreadsfashion.netlify.app",
        images: Array.from({ length: 13 }, (_, i) => `/freelancing-projects/clothing/clothing-${i + 1}.png`),
        description:
            "A self-initiated fashion e-commerce website concept built to demonstrate how a modern clothing brand can present its collections, showcase products, and provide a smooth online shopping experience.",
        features: [
            { label: "Project Type", value: "Self-Initiated Concept" },
            { label: "Industry", value: "Fashion & Retail" },
            { label: "Focus", value: "E-Commerce Experience" },
        ],
        benefits: [
            "Creates an online sales channel, allowing the brand to reach customers beyond its physical store location",
            "Makes fashion collections accessible to customers 24/7, enabling shopping beyond business hours",
            "Improves product discovery and presentation, helping customers make informed purchasing decisions",
            "Simplifies the shopping journey from browsing products to managing carts and placing orders",
            "Establishes a professional digital presence that helps build brand credibility and customer trust",
        ],
    },
];

export default function FreelanceProjects() {
    const [activeTab, setActiveTab] = useState(0);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [fullscreenImage, setFullscreenImage] = useState(null);
    const closeButtonRef = useRef(null);

    const project = freelanceProjects[activeTab];

    // Reset image index when switching projects
    useEffect(() => {
        setCurrentImageIndex(0);
    }, [activeTab]);

    useEffect(() => {
        if (!fullscreenImage) return undefined;

        const previousFocus = document.activeElement;
        const root = document.documentElement;
        const body = document.body;
        const previousRootOverflow = root.style.overflow;
        const previousBodyOverflow = body.style.overflow;
        const previousBodyTouchAction = body.style.touchAction;
        root.style.overflow = "hidden";
        body.style.overflow = "hidden";
        body.style.touchAction = "none";
        window.requestAnimationFrame(() => closeButtonRef.current?.focus());
        const closeOnEscape = (event) => {
            if (event.key === "Escape") setFullscreenImage(null);
            if (event.key === "Tab") {
                event.preventDefault();
                closeButtonRef.current?.focus();
            }
        };

        window.addEventListener("keydown", closeOnEscape);
        return () => {
            window.removeEventListener("keydown", closeOnEscape);
            root.style.overflow = previousRootOverflow;
            body.style.overflow = previousBodyOverflow;
            body.style.touchAction = previousBodyTouchAction;
            previousFocus?.focus?.();
        };
    }, [fullscreenImage]);

    const handleNextImage = (e) => {
        e?.stopPropagation();
        setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
    };

    const handlePrevImage = (e) => {
        e?.stopPropagation();
        setCurrentImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
    };

    return (
        <section
            id="freelance"
            aria-label="Business and product projects"
            className={`py-12 px-4 sm:px-6 md:px-12 lg:px-20 max-w-7xl mx-auto bg-transparent text-paper relative scroll-mt-20 ${
                fullscreenImage ? "z-[60]" : "z-10"
            }`}
        >
            {/* Header Badge & Title */}
            <div className="flex flex-col items-center text-center mb-16">
                <p className="m-0 mb-[0.9rem] text-highlight font-mono text-[0.76rem] tracking-[0.04em] uppercase">
                    Client and product work
                </p>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="text-4xl sm:text-5xl md:text-6xl font-bold text-paper text-balance max-w-4xl leading-tight"
                >
                    Client Solutions & Business Impact
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-muted text-base sm:text-lg max-w-3xl mt-4 leading-relaxed"
                >
                    Websites and applications built for real businesses, focused on creating stronger digital
                    experiences, improving customer engagement, and supporting business goals.
                </motion.p>
            </div>

            {/* Project Navigation Tabs */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12">
                {freelanceProjects.map((p, idx) => {
                    const isActive = activeTab === idx;
                    return (
                        <button
                            key={p.id}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => setActiveTab(idx)}
                            className={`min-w-[44px] min-h-[44px] px-5 py-3 rounded-[5px] font-medium text-sm transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px hover:not-disabled:border-accent focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px] flex items-center gap-2.5 cursor-pointer border ${
                                isActive
                                    ? "bg-accent border-accent text-ink hover:bg-highlight hover:border-highlight scale-[1.02]"
                                    : "bg-surface border-zinc-800 text-muted hover:text-paper hover:bg-surface"
                            }`}
                        >
                            {p.isApp ? (
                                <Smartphone size={16} aria-hidden="true" />
                            ) : (
                                <Globe size={16} aria-hidden="true" />
                            )}
                            <span>{p.title.split("-")[0].trim()}</span>
                        </button>
                    );
                })}
            </div>

            {/* Project Details Showcase Container */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-surface border border-zinc-800/80 rounded-3xl p-6 sm:p-8 md:p-10">
                {/* Visual Media Device Frame (Slider) */}
                <div className="lg:col-span-7 flex flex-col items-center justify-center relative min-h-[380px] sm:min-h-[460px]">
                    {/* Website Browser Frame Mockup */}
                    {!project.isApp ? (
                        <div className="w-full max-w-2xl">
                            <div className="mb-2 flex items-center justify-between gap-2">
                                <button type="button" onClick={handlePrevImage} aria-label="Previous screenshot" className="grid size-11 shrink-0 place-items-center rounded-[5px] border border-line bg-surface text-paper hover:bg-accent-soft cursor-pointer focus-visible:outline-[3px] focus-visible:outline-accent">
                                    <ChevronLeft size={20} aria-hidden="true" />
                                </button>
                                <span className="min-w-0 flex-1 text-center font-mono text-xs text-muted">{currentImageIndex + 1} / {project.images.length}</span>
                                <button type="button" onClick={() => setFullscreenImage(project.images[currentImageIndex])} aria-label={`Open screenshot ${currentImageIndex + 1} for ${project.title}`} className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-[5px] border border-line bg-ink px-3 text-xs text-paper hover:border-accent cursor-pointer focus-visible:outline-[3px] focus-visible:outline-accent">
                                    <Maximize2 size={14} aria-hidden="true" />
                                    <span>Open image</span>
                                </button>
                                <button type="button" onClick={handleNextImage} aria-label="Next screenshot" className="grid size-11 shrink-0 place-items-center rounded-[5px] border border-line bg-surface text-paper hover:bg-accent-soft cursor-pointer focus-visible:outline-[3px] focus-visible:outline-accent">
                                    <ChevronRight size={20} aria-hidden="true" />
                                </button>
                            </div>
                            <div className="relative aspect-[16/9] w-full overflow-hidden">
                                <AnimatePresence mode="wait">
                                    <motion.img
                                        key={currentImageIndex}
                                        src={project.images[currentImageIndex]}
                                        alt={`${project.title} screenshot ${currentImageIndex + 1}`}
                                        width="1280"
                                        height="720"
                                        initial={{ opacity: 0, scale: 0.98 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 1.02 }}
                                        transition={{ duration: 0.4 }}
                                        className="w-full h-full object-cover object-top"
                                    />
                                </AnimatePresence>

                            </div>
                        </div>
                    ) : (
                        /* Mobile App Phone Mockup (Portrait Frame) */
                        <div className="relative w-[260px] sm:w-[290px] bg-surface border-[6px] border-zinc-800 rounded-[40px] overflow-hidden group">
                            {/* Phone Notch */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-5 w-28 bg-surface rounded-b-xl z-20 flex items-center justify-center">
                                <span className="w-10 h-1 bg-surface rounded-full"></span>
                            </div>

                            {/* Phone Screen aspect-[9/19] */}
                            <div className="relative aspect-[9/19] w-full bg-surface overflow-hidden pt-4">
                                <AnimatePresence mode="wait">
                                    <motion.img
                                        key={currentImageIndex}
                                        src={project.images[currentImageIndex]}
                                        alt={`${project.title} screenshot ${currentImageIndex + 1}`}
                                        width="390"
                                        height="844"
                                        initial={{ opacity: 0, scale: 0.98 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 1.02 }}
                                        transition={{ duration: 0.4 }}
                                        className="w-full h-full object-cover object-top"
                                    />
                                </AnimatePresence>

                                <button
                                    type="button"
                                    className="absolute z-[15] top-8 right-[0.4rem] inline-flex min-w-[44px] min-h-[44px] items-center gap-[0.3rem] px-[0.45rem] py-[0.6rem] border border-line bg-ink text-paper font-inherit text-[0.7rem] hover:not-disabled:border-accent cursor-pointer transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px]"
                                    aria-label={`Open screenshot ${currentImageIndex + 1} for ${project.title}`}
                                    onClick={() => setFullscreenImage(project.images[currentImageIndex])}
                                >
                                    <Maximize2 size={14} aria-hidden="true" />
                                    <span>Open image</span>
                                </button>

                                {/* Slider Navigation Arrows */}
                                <button
                                    type="button"
                                    onClick={handlePrevImage}
                                    aria-label="Previous screenshot"
                                    className="min-w-[44px] min-h-[44px] absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-[5px] bg-surface hover:bg-accent-soft text-paper border border-white/10 hover:not-disabled:border-accent transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px] cursor-pointer z-30"
                                >
                                    <ChevronLeft size={18} />
                                </button>
                                <button
                                    type="button"
                                    onClick={handleNextImage}
                                    aria-label="Next screenshot"
                                    className="min-w-[44px] min-h-[44px] absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-[5px] bg-surface hover:bg-accent-soft text-paper border border-white/10 hover:not-disabled:border-accent transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px] cursor-pointer z-30"
                                >
                                    <ChevronRight size={18} />
                                </button>

                                {/* Slide Counter Badge */}
                                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-surface text-paper text-[10px] px-2.5 py-0.5 rounded-full z-30 border border-white/10">
                                    {currentImageIndex + 1} / {project.images.length}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Thumbnail Selector Strip below main preview */}
                    <div className="flex gap-2 mt-5 max-w-full overflow-x-auto pb-2 px-2 [scrollbar-color:#6f6758_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#6f6758] [&::-webkit-scrollbar-thumb]:rounded">
                        {project.images.map((img, idx) => (
                            <button
                                key={idx}
                                type="button"
                                onClick={() => setCurrentImageIndex(idx)}
                                aria-pressed={currentImageIndex === idx}
                                aria-label={`Show screenshot ${idx + 1} of ${project.title}`}
                                className={`min-w-[44px] min-h-[44px] relative rounded-[5px] overflow-hidden border hover:not-disabled:border-accent transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px] cursor-pointer shrink-0 ${
                                    project.isApp ? "w-10 h-16" : "w-16 h-10"
                                } ${
                                    currentImageIndex === idx
                                        ? "border-line scale-105"
                                        : "border-zinc-800 opacity-50 hover:opacity-100"
                                }`}
                            >
                                <img
                                    src={img}
                                    alt=""
                                    width="128"
                                    height="72"
                                    loading="lazy"
                                    className="w-full h-full object-cover"
                                />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Non-Technical Business Description & Impact Card */}
                <div className="lg:col-span-5 flex flex-col justify-between h-full">
                    <div>
                        {/* Category & Title */}
                        <div className="flex items-center gap-2 mb-3">
                            <span className="px-3 py-1 rounded-md text-xs font-semibold uppercase tracking-[0.04em] bg-accent-soft border border-line text-accent">
                                {project.category}
                            </span>
                        </div>

                        <h3 className="text-2xl sm:text-3xl font-bold text-paper text-balance mb-3 leading-snug">
                            {project.title.split("-")[0].trim()}
                        </h3>

                        {/* <p className="text-accent text-sm font-medium mb-4 italic">"{project.tagline}"</p> */}

                        <p className="text-muted text-sm sm:text-base leading-relaxed mb-6">{project.description}</p>

                        {/* Business Impact Metrics Grid */}
                        <div className="mb-6">
                            <h4 className="text-xs uppercase font-semibold text-muted tracking-[0.04em] mb-3 flex items-center gap-1.5 text-balance">
                                Project features
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                {project.features.map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="bg-surface border border-zinc-800/80 rounded-xl p-3 text-center flex flex-col justify-center"
                                    >
                                        <span className="text-sm sm:text-base font-extrabold text-highlight">
                                            {item.value}
                                        </span>
                                        <span className="text-[10px] sm:text-xs text-muted mt-0.5 leading-tight">
                                            {item.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Why it Persuades / Benefits List */}
                        <div className="space-y-2.5 mb-8">
                            {project.benefits.map((b, idx) => (
                                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-muted">
                                    <CheckCircle2 size={16} className="text-highlight shrink-0 mt-0.5" />
                                    <span>{b}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Action Button for Website / App */}
                    <div className="pt-2  flex flex-wrap items-center justify-between gap-4">
                        {project.link ? (
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:w-auto min-h-[44px] px-6 py-3 bg-accent hover:bg-highlight border border-accent hover:border-highlight text-ink rounded-[5px] font-medium text-sm transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px hover:underline underline-offset-[0.22em] focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px] flex items-center justify-center gap-2 cursor-pointer"
                            >
                                <ExternalLink size={16} />
                                <span>Visit Live Business Site</span>
                            </a>
                        ) : (
                            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent-soft border border-line text-accent text-xs font-medium">
                                <Smartphone size={16} />
                                <span>Native iOS & Android Mobile Application</span>
                            </div>
                        )}

                        <a
                            href="#contact"
                            className="min-h-[44px] text-xs text-muted hover:text-paper hover:underline underline-offset-[0.22em] flex items-center gap-1 transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px] cursor-pointer"
                        >
                            <span>Want a similar system?</span>
                            <ArrowRight size={12} />
                        </a>
                    </div>
                </div>
            </div>

            {/* Project Prev / Next Navigation */}
            <div className="flex items-center justify-between mt-6 pt-5 border-t border-zinc-800/60 max-[600px]:flex-wrap max-[600px]:gap-y-2">
                <button
                    type="button"
                    onClick={() => setActiveTab((prev) => Math.max(prev - 1, 0))}
                    disabled={activeTab === 0}
                    className={`min-w-[44px] min-h-[44px] flex items-center gap-2.5 px-5 py-2.5 rounded-[5px] font-medium text-sm border hover:not-disabled:border-accent transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px] max-[600px]:basis-[calc(50%-0.5rem)] max-[600px]:justify-center max-[600px]:px-2 ${
                        activeTab === 0
                            ? "opacity-55 cursor-not-allowed bg-surface border-zinc-800 text-muted"
                            : "bg-surface border-zinc-700 text-muted hover:bg-surface hover:text-paper hover:border-zinc-600 cursor-pointer"
                    }`}
                >
                    <ChevronLeft size={16} />
                    <span>Previous</span>
                </button>

                <div className="flex items-center justify-center gap-[0.15rem] max-[600px]:order-3 max-[600px]:w-full" role="group" aria-label="Choose client project">
                    {freelanceProjects.map((_, idx) => (
                        <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveTab(idx)}
                            aria-pressed={activeTab === idx}
                            className="min-w-[44px] min-h-[44px] grid place-items-center p-0 border-0 bg-transparent hover:not-disabled:border-accent cursor-pointer transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px]"
                            aria-label={`Go to project ${idx + 1}`}
                        >
                            <span
                                aria-hidden="true"
                                className={`h-2 rounded-full ${activeTab === idx ? "w-5 bg-highlight" : "w-2 bg-[#7a7263]"}`}
                            />
                        </button>
                    ))}
                </div>

                <button
                    type="button"
                    onClick={() => setActiveTab((prev) => Math.min(prev + 1, freelanceProjects.length - 1))}
                    disabled={activeTab === freelanceProjects.length - 1}
                    className={`min-w-[44px] min-h-[44px] flex items-center gap-2.5 px-5 py-2.5 rounded-[5px] font-medium text-sm border hover:not-disabled:border-accent transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px] max-[600px]:basis-[calc(50%-0.5rem)] max-[600px]:justify-center max-[600px]:px-2 ${
                        activeTab === freelanceProjects.length - 1
                            ? "opacity-55 cursor-not-allowed bg-surface border-zinc-800 text-muted"
                            : "bg-accent border-line text-ink hover:bg-accent-soft hover:text-paper cursor-pointer"
                    }`}
                >
                    <span>Next</span>
                    <ChevronRight size={16} />
                </button>
            </div>

            {/* Business Owner Persuasion Banner */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="mt-16 bg-surface border border-line rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden"
            >
                <div className="max-w-2xl">
                    <h3 className="text-2xl sm:text-3xl font-bold text-paper text-balance mb-2">
                        Have an idea for your business?
                    </h3>
                    <p className="text-muted text-sm sm:text-base leading-relaxed">
                        Whether you need a business website, a custom web application, or a mobile app, I can help turn
                        your requirements into a practical digital product.
                    </p>
                </div>
                <a
                    href="#contact"
                    className="min-h-[44px] shrink-0 px-8 py-4 bg-white text-black hover:bg-highlight rounded-[5px] font-bold text-sm sm:text-base transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px hover:underline underline-offset-[0.22em] focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px] flex items-center gap-2 cursor-pointer"
                >
                    <span>Let's discuss a project</span>
                    <ArrowRight size={18} />
                </a>
            </motion.div>

            {/* Fullscreen Lightbox Modal */}
            {typeof document !== "undefined" && createPortal(<AnimatePresence>
                {fullscreenImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[9999] flex flex-col items-center overscroll-none bg-black/65 backdrop-blur-xl p-3 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-8 cursor-zoom-out"
                        role="dialog"
                        aria-modal="true"
                        aria-label={`Screenshot preview for ${project.title}`}
                    >
                        <div className="z-10 mb-3 flex w-full max-w-6xl shrink-0 items-center justify-between gap-2">
                            <button type="button" onClick={handlePrevImage} aria-label="Previous screenshot" className="grid size-12 shrink-0 place-items-center rounded-[5px] border border-white/20 bg-zinc-900 text-paper hover:bg-zinc-700 cursor-pointer focus-visible:outline-[3px] focus-visible:outline-accent">
                                <ChevronLeft size={22} aria-hidden="true" />
                            </button>
                            <span className="flex-1 text-center font-mono text-xs text-muted">{currentImageIndex + 1} / {project.images.length}</span>
                            <button type="button" onClick={handleNextImage} aria-label="Next screenshot" className="grid size-12 shrink-0 place-items-center rounded-[5px] border border-white/20 bg-zinc-900 text-paper hover:bg-zinc-700 cursor-pointer focus-visible:outline-[3px] focus-visible:outline-accent">
                                <ChevronRight size={22} aria-hidden="true" />
                            </button>
                            <button
                                ref={closeButtonRef}
                                type="button"
                                aria-label="Close screenshot preview"
                                onClick={() => setFullscreenImage(null)}
                                className="grid size-12 shrink-0 place-items-center rounded-[5px] border border-white/30 bg-zinc-900 text-paper hover:bg-zinc-700 cursor-pointer focus-visible:outline-[3px] focus-visible:outline-accent"
                            >
                                <X size={22} aria-hidden="true" />
                            </button>
                        </div>
                        <motion.img
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            src={project.images[currentImageIndex]}
                            alt={`Full-size screenshot ${currentImageIndex + 1} of ${project.title}`}
                            width={project.isApp ? 390 : 1280}
                            height={project.isApp ? 844 : 720}
                            className={`min-h-0 min-w-0 max-w-full max-h-full flex-1 object-contain rounded-xl border border-white/10 ${
                                project.isApp ? "aspect-[9/19]" : "aspect-video"
                            }`}
                        />
                    </motion.div>
                )}
            </AnimatePresence>, document.body)}
        </section>
    );
}
