import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const DOMAIN = "https://ganeshangadi.online";
const TITLE = "Now | Ganesh Angadi";
const DESC = "What Ganesh Angadi is building and learning right now: Fortis, distributed systems and networking.";

export const metadata: Metadata = {
    title: TITLE,
    description: DESC,
    openGraph: { title: TITLE, description: DESC, type: "article", url: `${DOMAIN}/now`, siteName: "Ganesh Angadi Portfolio" },
    twitter: { card: "summary_large_image", title: TITLE, description: DESC, creator: "@ganeshak11" },
    alternates: { canonical: `${DOMAIN}/now` },
};

const SECTIONS: { title: string; items: [string, string][] }[] = [
    {
        title: "Building",
        items: [
            ["Fortis Ecosystem", "A Rust agent and PAM module on the laptop, a Kotlin app on the phone, and a written security spec the code has to follow. My main project since July 2026."],
            ["FortisOS", "The long-term idea: one user, many devices, one OS layer. Still in design and private."],
        ],
    },
    {
        title: "Learning",
        items: [
            ["Distributed systems", "Going deep rather than wide: replication, consistency, failure and how to test them."],
            ["Networking", "How packets really move, from Tailscale and WireGuard on my own devices up to the protocols above them."],
        ],
    },
    {
        title: "Looking for",
        items: [
            ["Roles", "Internships and full-time work in systems, distributed systems, cloud, networking, DevOps/SRE and backend. Based in Mysuru."],
        ],
    },
];

export default function Page() {
    return (
        <>
            <Navbar />
            <main>
                <header className="page-head">
                    <div className="wrap">
                        <span className="cap"><span className="dot" style={{ color: "var(--accent)" }} />~/now · $ cat now.md</span>
                        <h1>What I am doing now</h1>
                        <p className="mono" style={{ fontSize: 14, color: "var(--fg-2)", maxWidth: 680 }}>A snapshot of what has my attention at the moment.</p>
                    </div>
                </header>

                <div className="wrap built">
                    {SECTIONS.map((s) => (
                        <section key={s.title} className="panel built-card">
                            <h2>{s.title}</h2>
                            <dl className="built-list">
                                {s.items.map(([k, v]) => (
                                    <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                                ))}
                            </dl>
                        </section>
                    ))}
                    <p className="built-note">Last updated 29 November 2026. Inspired by the /now page idea from Derek Sivers.</p>
                </div>
            </main>
            <Footer />
        </>
    );
}
