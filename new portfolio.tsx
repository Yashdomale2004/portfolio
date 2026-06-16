import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Certifications from "@/components/Certifications";

export default function Home() {
    return (
        <main className="min-h-screen bg-slate-950 text-slate-50">
            <Hero />
            <Skills />
            <Projects />
            <Education />
            <Certifications />

            <footer className="py-8 text-center text-slate-500 text-sm border-t border-slate-900 mt-20">
                <p>© {new Date().getFullYear()} Yash Domle. All rights reserved.</p>
            </footer>
        </main>
    );
}
