import { Routes, Route } from "react-router-dom";
import { MotionConfig } from "motion/react";
import Navbar from "./components/layout/Navbar";
import Home from "./components/pages/Home";
import AllProjects from "./components/pages/AllProjects";
import NotFound from "./components/pages/NotFound";
import AsciiBackground from "./components/layout/AsciiBackground";

function App() {
    return (
        <MotionConfig reducedMotion="user">
            <div className="relative isolate min-h-screen overflow-x-clip bg-transparent text-paper">
                <AsciiBackground />
                <Navbar />
                <main id="main-content" className="relative z-[1] [&>*]:relative [&>*]:z-[1]">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/projects" element={<AllProjects />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </main>
                <footer className="relative z-[1] flex w-[min(calc(100%-2.5rem),1380px)] min-h-20 items-center justify-between gap-4 mx-auto border-t border-line text-muted text-[0.85rem] py-3 min-[431px]:py-0">
                    <p className="m-0">© {new Date().getFullYear()} Avishek Adhikary</p>
                    <a
                        href="/#hero"
                        className="inline-flex min-h-[44px] items-center text-accent no-underline hover:text-highlight hover:underline underline-offset-[0.22em] cursor-pointer transition-[color,background-color,border-color,opacity,transform] duration-[160ms] ease-out active:translate-y-px focus-visible:outline-[3px] focus-visible:outline-accent focus-visible:outline-offset-[3px]"
                    >
                        Back to top
                    </a>
                </footer>
            </div>
        </MotionConfig>
    );
}

export default App;
