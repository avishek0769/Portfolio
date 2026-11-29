import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const navLinks = [
    { name: 'Work', href: '/#projects' },
    { name: 'Client work', href: '/#freelance' },
    { name: 'About', href: '/#about' },
    { name: 'Writing', href: '/#articles' },
    { name: 'Contact', href: '/#contact' },
    { name: 'All projects', href: '/projects' },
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
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (location.pathname === '/' && location.hash) {
            const sectionId = location.hash.slice(1);
            window.requestAnimationFrame(() => {
                document.getElementById(sectionId)?.scrollIntoView({
                    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
                    block: 'start',
                });
            });
        }
        setIsOpen(false);
    }, [location.pathname, location.hash]);

    useEffect(() => {
        if (!isOpen) return undefined;

        const closeOnEscape = (event) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
                menuButtonRef.current?.focus();
            }
        };

        window.addEventListener('keydown', closeOnEscape);
        return () => window.removeEventListener('keydown', closeOnEscape);
    }, [isOpen]);

    const followLink = (event, href) => {
        event.preventDefault();
        navigate(href);
        setIsOpen(false);
    };

    return (
        <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
            <nav className="site-nav" aria-label="Main navigation">
                <a className="site-brand" href="/#hero" onClick={(event) => followLink(event, '/#hero')}>Avishek Adhikary</a>

                <ul className="site-nav-list">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a href={link.href} onClick={(event) => followLink(event, link.href)}>{link.name}</a>
                        </li>
                    ))}
                </ul>

                <button
                    ref={menuButtonRef}
                    className="mobile-nav-toggle"
                    type="button"
                    aria-controls="mobile-navigation"
                    aria-expanded={isOpen}
                    aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    onClick={() => setIsOpen((open) => !open)}
                >
                    <span>{isOpen ? 'Close' : 'Menu'}</span>
                    {isOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
                </button>
            </nav>

            <div id="mobile-navigation" className="mobile-nav-panel" hidden={!isOpen}>
                <ul>
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a href={link.href} onClick={(event) => followLink(event, link.href)}>{link.name}</a>
                        </li>
                    ))}
                </ul>
            </div>
        </header>
    );
}

export default Navbar;
