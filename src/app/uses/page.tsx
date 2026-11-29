import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const DOMAIN = "https://ganeshangadi.online";
const TITLE = "Uses | Ganesh Angadi";
const DESC = "The hardware, editors, terminal and tools Ganesh Angadi uses every day, and the tools he builds himself.";

export const metadata: Metadata = {
    title: TITLE,
    description: DESC,
    openGraph: { title: TITLE, description: DESC, type: "article", url: `${DOMAIN}/uses`, siteName: "Ganesh Angadi Portfolio" },
    twitter: { card: "summary_large_image", title: TITLE, description: DESC, creator: "@ganeshak11" },
    alternates: { canonical: `${DOMAIN}/uses` },
};

const SECTIONS: { title: string; items: [string, string][] }[] = [
    {
        title: "Hardware",
        items: [
            ["Laptop", "Dell Vostro 3515, running Linux."],
            ["Phone", "Infinix GT 20 Pro. It's the other half of Fortis, so it doubles as my test device."],
        ],
    },
    {
        title: "Editors and terminal",
        items: [
            ["Editors", "Vim and VS Code."],
            ["Terminal", "Bash in kitty, plus Yakuake for a drop-down terminal. Alt+Y runs a command from anywhere, and it is the one I use most."],
        ],
    },
    {
        title: "Desktop and network",
        items: [
            ["Desktop", "KDE Plasma 6 with Frost, a theme I made myself. This site uses the same palette."],
            ["Network", "Tailscale between the laptop and the phone, with Termux on the phone for SSH."],
        ],
    },
    {
        title: "Tools I built",
        items: [
            ["fortis-share", "AirDrop for Linux to Android: files, folders and the clipboard over Tailscale."],
            ["healthcheck", "An SRE-style domain diagnostics CLI: DNS, SSL, headers and a health score."],
            ["mechkeys", "A small Rust daemon that plays mechanical keyboard sounds on every key press."],
            ["The rest", "If I need a tool and it doesn't exist, I build it, and a lot of them end up under the Fortis name."],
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
                        <span className="cap"><span className="dot" style={{ color: "var(--accent)" }} />~/uses · $ cat uses.md</span>
                        <h1>What I use</h1>
                        <p className="mono" style={{ fontSize: 14, color: "var(--fg-2)", maxWidth: 680 }}>My hardware, editors, terminal and the tools I wrote for myself.</p>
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
                    <p className="built-note">Last updated 29 November 2026.</p>
                </div>
            </main>
            <Footer />
        </>
    );
}
