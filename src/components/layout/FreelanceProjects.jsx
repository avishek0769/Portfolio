import React, { useState, useEffect, useRef } from "react";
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
        description: "A premium editorial-style website for 8th Day Café, bringing its American café culture and Kolkata presence to life through immersive visuals, thoughtful storytelling, and an elegant digital menu.",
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
        description: "Designed and developed a complete business website for Unevox Services OPC Pvt. Ltd., a creative media and digital marketing agency. The website showcases its services, brand collaborations, sports campaigns, cultural projects, achievements, and creative portfolio through a distinctive editorial design. Built to establish brand credibility, communicate the agency's capabilities, and turn visitors into potential clients.",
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
            "Establishes a responsive, search-engine-friendly platform to strengthen online visibility and support long-term business growth."
        ],
    },
    {
        id: "farmigo",
        title: "Farmigo - Agricultural E-commerce Mobile App",
        category: "Mobile Commerce & Agriculture",
        isApp: true,
        link: null,
        images: Array.from({ length: 10 }, (_, i) => `/freelancing-projects/farmigo/farmigo-${i + 1}.jpeg`),
        description: "Farmigo is a React Native mobile application built for agricultural e-commerce. Customers can browse products across categories, manage their cart, place orders, make payments, and track their purchases, while sellers can manage products, inventory, and incoming orders through the platform.",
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
            "Establishes a scalable digital sales channel that can support business growth and a wider customer base"
        ]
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
        description: "A self-initiated fashion e-commerce website concept built to demonstrate how a modern clothing brand can present its collections, showcase products, and provide a smooth online shopping experience.",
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
        <section id="freelance" aria-label="Business and product projects" className={`py-12 px-4 sm:px-6 md:px-12 lg:px-20 max-w-7xl mx-auto bg-black text-white relative z-10${fullscreenImage ? " client-lightbox-open" : ""}`}>
            {/* Header Badge & Title */}
            <div className="flex flex-col items-center text-center mb-16">
                <p className="section-eyebrow">Client and product work</p>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    viewport={{ once: true }}
                    className="text-4xl sm:text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 max-w-4xl leading-tight"
                >
                    Client Solutions & Business Impact
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-gray-400 text-base sm:text-lg max-w-3xl mt-4 leading-relaxed"
                >
                    Websites and applications built for real businesses, focused on creating stronger digital experiences, improving customer engagement, and supporting business goals.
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
                            className={`px-5 py-3 rounded-xl font-medium text-sm transition-all duration-300 flex items-center gap-2.5 cursor-pointer border ${
                                isActive
                                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 border-blue-400 text-white shadow-lg shadow-blue-600/30 scale-[1.02]"
                                    : "bg-zinc-900/80 border-zinc-800 text-gray-400 hover:text-white hover:bg-zinc-800/80"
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
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-zinc-900/40 border border-zinc-800/80 rounded-3xl p-6 sm:p-8 md:p-10 backdrop-blur-xl shadow-2xl">
                {/* Visual Media Device Frame (Slider) */}
                <div className="lg:col-span-7 flex flex-col items-center justify-center relative min-h-[380px] sm:min-h-[460px]">
                    {/* Website Browser Frame Mockup */}
                    {!project.isApp ? (
                        <div className="w-full max-w-2xl relative">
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

                                <button
                                    type="button"
                                    className="image-expand"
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
                                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-blue-600 text-white border border-white/10 transition-all cursor-pointer opacity-80 hover:opacity-100 shadow-lg"
                                >
                                    <ChevronLeft size={20} />
                                </button>
                                <button
                                    type="button"
                                    onClick={handleNextImage}
                                    aria-label="Next screenshot"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-blue-600 text-white border border-white/10 transition-all cursor-pointer opacity-80 hover:opacity-100 shadow-lg"
                                >
                                    <ChevronRight size={20} />
                                </button>
                            </div>
                        </div>
                    ) : (
                        /* Mobile App Phone Mockup (Portrait Frame) */
                        <div className="relative w-[260px] sm:w-[290px] bg-zinc-900 border-[6px] border-zinc-800 rounded-[40px] shadow-2xl overflow-hidden group">
                            {/* Phone Notch */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-5 w-28 bg-zinc-950 rounded-b-xl z-20 flex items-center justify-center">
                                <span className="w-10 h-1 bg-zinc-800 rounded-full"></span>
                            </div>

                            {/* Phone Screen aspect-[9/19] */}
                            <div
                                className="relative aspect-[9/19] w-full bg-black overflow-hidden pt-4"
                            >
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
                                    className="image-expand image-expand-phone"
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
                                    className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 hover:bg-purple-600 text-white border border-white/10 transition-all cursor-pointer z-30 shadow-lg"
                                >
                                    <ChevronLeft size={18} />
                                </button>
                                <button
                                    type="button"
                                    onClick={handleNextImage}
                                    aria-label="Next screenshot"
                                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 hover:bg-purple-600 text-white border border-white/10 transition-all cursor-pointer z-30 shadow-lg"
                                >
                                    <ChevronRight size={18} />
                                </button>

                                {/* Slide Counter Badge */}
                                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/70 backdrop-blur-md text-white text-[10px] px-2.5 py-0.5 rounded-full z-30 border border-white/10">
                                    {currentImageIndex + 1} / {project.images.length}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Thumbnail Selector Strip below main preview */}
                    <div className="flex gap-2 mt-5 max-w-full overflow-x-auto pb-2 custom-scrollbar px-2">
                        {project.images.map((img, idx) => (
                            <button
                                key={idx}
                                type="button"
                                onClick={() => setCurrentImageIndex(idx)}
                                aria-pressed={currentImageIndex === idx}
                                aria-label={`Show screenshot ${idx + 1} of ${project.title}`}
                                className={`screenshot-thumb relative rounded-lg overflow-hidden border transition-all cursor-pointer shrink-0 ${
                                    project.isApp ? "w-10 h-16" : "w-16 h-10"
                                } ${
                                    currentImageIndex === idx
                                        ? "border-blue-500 scale-105 shadow-md shadow-blue-500/30"
                                        : "border-zinc-800 opacity-50 hover:opacity-100"
                                }`}
                            >
                                <img src={img} alt="" width="128" height="72" loading="lazy" className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Non-Technical Business Description & Impact Card */}
                <div className="lg:col-span-5 flex flex-col justify-between h-full">
                    <div>
                        {/* Category & Title */}
                        <div className="flex items-center gap-2 mb-3">
                            <span className="px-3 py-1 rounded-md text-xs font-semibold uppercase tracking-wider bg-blue-500/10 border border-blue-500/20 text-blue-300">
                                {project.category}
                            </span>
                        </div>

                        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 leading-snug">
                            {project.title.split("-")[0].trim()}
                        </h3>

                        {/* <p className="text-blue-300 text-sm font-medium mb-4 italic">"{project.tagline}"</p> */}

                        <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">{project.description}</p>

                        {/* Business Impact Metrics Grid */}
                        <div className="mb-6">
                            <h4 className="text-xs uppercase font-semibold text-gray-400 tracking-wider mb-3 flex items-center gap-1.5">
                                Project features
                            </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                {project.features.map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="bg-zinc-950/80 border border-zinc-800/80 rounded-xl p-3 text-center flex flex-col justify-center"
                                    >
                                        <span className="text-sm sm:text-base font-extrabold text-blue-400">
                                            {item.value}
                                        </span>
                                        <span className="text-[10px] sm:text-xs text-gray-400 mt-0.5 leading-tight">
                                            {item.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Why it Persuades / Benefits List */}
                        <div className="space-y-2.5 mb-8">
                            {project.benefits.map((b, idx) => (
                                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
                                    <CheckCircle2 size={16} className="text-blue-400 shrink-0 mt-0.5" />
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
                                className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-medium text-sm transition-all shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 cursor-pointer"
                            >
                                <ExternalLink size={16} />
                                <span>Visit Live Business Site</span>
                            </a>
                        ) : (
                            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-medium">
                                <Smartphone size={16} />
                                <span>Native iOS & Android Mobile Application</span>
                            </div>
                        )}

                        <a
                            href="#contact"
                            className="text-xs text-gray-400 hover:text-white flex items-center gap-1 transition-colors"
                        >
                            <span>Want a similar system?</span>
                            <ArrowRight size={12} />
                        </a>
                    </div>
                </div>
            </div>

            {/* Project Prev / Next Navigation */}
            <div className="flex items-center justify-between mt-6 pt-5 border-t border-zinc-800/60">
                <button
                    type="button"
                    onClick={() => setActiveTab((prev) => Math.max(prev - 1, 0))}
                    disabled={activeTab === 0}
                    className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl font-medium text-sm border transition-all duration-300 cursor-pointer ${
                        activeTab === 0
                            ? "opacity-30 cursor-not-allowed bg-zinc-900/50 border-zinc-800 text-gray-500"
                            : "bg-zinc-900/80 border-zinc-700 text-gray-300 hover:bg-zinc-800 hover:text-white hover:border-zinc-600 hover:shadow-lg"
                    }`}
                >
                    <ChevronLeft size={16} />
                    <span>Previous</span>
                </button>

                <div className="project-tab-dots" role="group" aria-label="Choose client project">
                    {freelanceProjects.map((_, idx) => (
                        <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveTab(idx)}
                            aria-pressed={activeTab === idx}
                            className="project-tab-dot"
                            aria-label={`Go to project ${idx + 1}`}
                        >
                            <span aria-hidden="true" className={activeTab === idx ? "is-active" : ""} />
                        </button>
                    ))}
                </div>

                <button
                    type="button"
                    onClick={() => setActiveTab((prev) => Math.min(prev + 1, freelanceProjects.length - 1))}
                    disabled={activeTab === freelanceProjects.length - 1}
                    className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl font-medium text-sm border transition-all duration-300 cursor-pointer ${
                        activeTab === freelanceProjects.length - 1
                            ? "opacity-30 cursor-not-allowed bg-zinc-900/50 border-zinc-800 text-gray-500"
                            : "bg-gradient-to-r from-blue-600/20 to-indigo-600/20 border-blue-500/30 text-blue-300 hover:from-blue-600/30 hover:to-indigo-600/30 hover:text-white hover:border-blue-400/50 hover:shadow-lg hover:shadow-blue-600/10"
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
                className="mt-16 bg-gradient-to-r from-blue-950/40 via-zinc-900 to-purple-950/40 border border-blue-500/20 rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden"
            >
                <div className="max-w-2xl">
                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                        Have an idea for your business?
                    </h3>
                    <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                        Whether you need a business website, a custom web application, or a mobile app, I can help turn your requirements into a practical digital product.
                    </p>
                </div>
                <a
                    href="#contact"
                    className="shrink-0 px-8 py-4 bg-white text-black hover:bg-gray-100 rounded-2xl font-bold text-sm sm:text-base transition-all shadow-xl hover:shadow-2xl flex items-center gap-2 cursor-pointer"
                >
                    <span>Let's discuss a project</span>
                    <ArrowRight size={18} />
                </a>
            </motion.div>

            {/* Fullscreen Lightbox Modal */}
            <AnimatePresence>
                {fullscreenImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md p-4 sm:p-10 flex items-center justify-center cursor-zoom-out"
                        role="dialog"
                        aria-modal="true"
                        aria-label={`Screenshot preview for ${project.title}`}
                    >
                        <button
                            ref={closeButtonRef}
                            type="button"
                            aria-label="Close screenshot preview"
                            onClick={() => setFullscreenImage(null)}
                            className="absolute top-6 right-6 p-3 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white cursor-pointer transition-colors z-50"
                        >
                            <X size={24} aria-hidden="true" />
                        </button>
                        <motion.img
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            src={fullscreenImage}
                            alt={`Full-size screenshot ${currentImageIndex + 1} of ${project.title}`}
                            width={project.isApp ? 390 : 1280}
                            height={project.isApp ? 844 : 720}
                            style={{ aspectRatio: project.isApp ? "9 / 19" : "16 / 9" }}
                            className="max-w-full max-h-full object-contain rounded-xl shadow-2xl border border-white/10"
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
