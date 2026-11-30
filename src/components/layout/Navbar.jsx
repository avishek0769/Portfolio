import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const navLinks = [
    { name: "Work", href: "/#projects" },
    { name: "Client work", href: "/#freelance" },
    { name: "About", href: "/#about" },
    { name: "Writing", href: "/#articles" },
    { name: "Contact", href: "/#contact" },
    { name: "All projects", href: "/projects" },
];

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const menuButtonRef = useRef(null);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 24);
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (location.pathname === "/" && location.hash) {
            const sectionId = location.hash.slice(1);
            window.requestAnimationFrame(() => {
                document.getElementById(sectionId)?.scrollIntoView({
                    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                    block: "start",
                });
            });
        }
        setIsOpen(false);
    }, [location.pathname, location.hash]);

    useEffect(() => {
        if (!isOpen) return undefined;

        const closeOnEscape = (event) => {
            if (event.key === "Escape") {
                setIsOpen(false);
                menuButtonRef.current?.focus();
            }
        };

        window.addEventListener("keydown", closeOnEscape);
        return () => window.removeEventListener("keydown", closeOnEscape);
    }, [isOpen]);

    const followLink = (event, href) => {
        event.preventDefault();
        navigate(href);
        setIsOpen(false);
    };

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-[160ms] ease-out ${
                scrolled ? "border-line bg-ink" : "border-transparent"
            }`}
        >
            <nav
                className="flex w-[min(calc(100%-2.5rem),1380px)] min-h-[4.5rem] items-center justify-between gap-8 mx-auto"
                aria-label="Main navigation"
            >
                <a
                    className="inline-flex flex-none min-h-[44px] items-center text-paper text-[0.97rem] font-semibold tracking-[-0.02em] no-underline hover:text-highlight cursor-pointer transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px]"
                    href="/#hero"
                    onClick={(event) => followLink(event, "/#hero")}
                >
                    Avishek Adhikary
                </a>

                <ul className="hidden min-[861px]:flex items-center gap-[clamp(0.2rem,1vw,0.9rem)] m-0 p-0 list-none">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a
                                href={link.href}
                                onClick={(event) => followLink(event, link.href)}
                                className="inline-flex min-h-[44px] items-center px-[0.65rem] py-[0.55rem] text-muted text-[0.84rem] no-underline hover:text-highlight hover:underline underline-offset-[0.22em] cursor-pointer transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px]"
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>

                <button
                    ref={menuButtonRef}
                    className="inline-flex min-[861px]:hidden min-w-[88px] min-h-[44px] items-center justify-center gap-[0.55rem] px-[0.65rem] py-2 border border-line bg-surface text-paper font-inherit text-[0.84rem] hover:border-accent cursor-pointer transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px]"
                    type="button"
                    aria-controls="mobile-navigation"
                    aria-expanded={isOpen}
                    aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                    onClick={() => setIsOpen((open) => !open)}
                >
                    <span>{isOpen ? "Close" : "Menu"}</span>
                    {isOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
                </button>
            </nav>

            <div
                id="mobile-navigation"
                className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-y border-line bg-ink"
                hidden={!isOpen}
            >
                <ul className="grid w-[min(calc(100%-2rem),1380px)] gap-[0.15rem] mx-auto pt-3 pb-4 m-0 p-0 list-none">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a
                                href={link.href}
                                onClick={(event) => followLink(event, link.href)}
                                className="inline-flex min-h-[44px] items-center w-full px-[0.8rem] py-[0.65rem] border-b border-line text-muted text-base no-underline hover:text-accent hover:underline underline-offset-[0.22em] cursor-pointer transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px]"
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </header>
    );
}

export default Navbar;
