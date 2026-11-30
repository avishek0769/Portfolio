import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";
import SEO from "../common/SEO";

export default function NotFound() {
    return (
        <>
            <SEO
                title="404: Page Not Found - Avishek Adhikary"
                description="The page you are looking for does not exist or has been moved."
                noindex={true}
            />
            <main className="min-h-screen pt-32 pb-20 px-6 flex flex-col items-center justify-center text-center bg-surface text-paper">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold uppercase tracking-[0.04em] mb-6">
                    <span>Error 404</span>
                </div>
                <h1 className="text-5xl sm:text-7xl font-bold text-paper text-balance mb-4">Page Not Found</h1>
                <p className="text-muted text-base sm:text-lg max-w-md mb-8 leading-relaxed">
                    Sorry, the page you are looking for does not exist, has been removed, or is temporarily unavailable.
                </p>
                <Link
                    to="/"
                    className="inline-flex min-h-[44px] items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-soft text-ink rounded-[5px] font-medium text-sm transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px hover:underline underline-offset-[0.22em] focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px] cursor-pointer"
                >
                    <Home size={16} />
                    <span>Back to Home</span>
                </Link>
            </main>
        </>
    );
}
