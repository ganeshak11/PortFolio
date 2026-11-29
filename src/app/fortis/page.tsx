import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SudoDemo from "@/components/SudoDemo";
import FortisEcosystem from "@/components/FortisEcosystem";

const DOMAIN = "https://ganeshangadi.online";
const DESC =
    "Fortis Ecosystem: a privacy-first encrypted vault, autofill, fingerprint-approved sudo and laptop remote for an Android phone and Linux laptops, over Tailscale with no cloud. Rust and Kotlin, spec first.";

export const metadata: Metadata = {
    title: "Fortis Ecosystem | Ganesh Angadi",
    description: DESC,
    openGraph: {
        title: "Fortis Ecosystem | Ganesh Angadi",
        description: DESC,
        type: "article",
        url: `${DOMAIN}/fortis`,
        siteName: "Ganesh Angadi Portfolio",
    },
    twitter: { card: "summary_large_image", title: "Fortis Ecosystem | Ganesh Angadi", description: DESC, creator: "@ganeshak11" },
    alternates: { canonical: `${DOMAIN}/fortis` },
};

export default function FortisPage() {
    return (
        <>
            <Navbar />
            <main>
                <header className="page-head">
                    <div className="wrap">
                        <span className="cap"><span className="dot" style={{ color: "var(--accent)" }} />~/fortis · $ cat README.md</span>
                        <h1>Fortis Ecosystem</h1>
                        <p className="mono" style={{ fontSize: 14, color: "var(--fg-2)", maxWidth: 680 }}>
                            My main project since July 2026. The docs are the specification: the code has to follow them, and a broken MUST rule blocks a release.
                        </p>
                    </div>
                </header>
                <div className="wrap" style={{ marginTop: 8 }}>
                    <SudoDemo />
                </div>
                <FortisEcosystem full />
            </main>
            <Footer />
        </>
    );
}
