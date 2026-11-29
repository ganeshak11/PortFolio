import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const DOMAIN = "https://ganeshangadi.online";
const DESC =
    "How ganeshangadi.online is built: Next.js 16, React 19, Tailwind 4, Supabase, a self-built analytics service, a CI pipeline that deploys to Vercel, and real Lighthouse scores.";

export const metadata: Metadata = {
    title: "How this site was built | Ganesh Angadi",
    description: DESC,
    openGraph: {
        title: "How this site was built | Ganesh Angadi",
        description: DESC,
        type: "article",
        url: `${DOMAIN}/built`,
        siteName: "Ganesh Angadi Portfolio",
    },
    twitter: { card: "summary_large_image", title: "How this site was built | Ganesh Angadi", description: DESC, creator: "@ganeshak11" },
    alternates: { canonical: `${DOMAIN}/built` },
};

// Lighthouse 12, local production build, 29 Nov 2026. Mobile = Lighthouse's simulated slow 4G + 4x CPU slowdown.
// [page, mobile perf, desktop perf, accessibility, best practices, SEO]
const SCORES: [string, number, number, number, number, number][] = [
    ["Home", 85, 95, 100, 96, 100],
    ["Fortis", 75, 100, 100, 100, 100],
    ["Blog list", 88, 100, 100, 96, 100],
    ["A blog post", 67, 99, 96, 96, 100],
];

const STACK: [string, string][] = [
    ["Framework", "Next.js 16 (App Router), React 19, TypeScript"],
    ["Styling", "Tailwind CSS v4 for the base, plain CSS variables for the Frost palette"],
    ["Motion", "framer-motion with LazyMotion; animations respect prefers-reduced-motion"],
    ["Blog", "Markdown files with front matter, react-markdown + remark-gfm, KaTeX for maths"],
    ["Data", "Supabase Postgres behind API routes: views, likes and comments"],
    ["Hosting", "Vercel. The repo also has a multi-stage Dockerfile and a standalone build"],
];

const DECISIONS: [string, string][] = [
    ["One palette", "The look comes from Frost, my KDE Plasma theme. The accent is #F21D43 on the desktop and on this site."],
    ["Spec-style copy", "Every section is written like a README: a command, then the content. The terminal mode is the same idea taken literally."],
    ["Curl gets a card", "Run curl on the root URL and a proxy answers with a plain-text business card instead of HTML."],
    ["Own analytics", "Visits, scroll depth and time on page go to FortisObserve, a small telemetry service I built, keyed by a random ID in localStorage."],
    ["Keep-alive", "A GitHub Actions cron pings an endpoint every five minutes so the free Supabase database doesn't pause."],
    ["Headers", "nosniff, X-Frame-Options DENY and a strict referrer policy on every route, plus an HTTPS redirect in the proxy."],
];

export default function BuiltPage() {
    return (
        <>
            <Navbar />
            <main>
                <header className="page-head">
                    <div className="wrap">
                        <span className="cap"><span className="dot" style={{ color: "var(--accent)" }} />~/built · $ cat colophon</span>
                        <h1>How this site was built</h1>
                        <p className="mono" style={{ fontSize: 14, color: "var(--fg-2)", maxWidth: 680 }}>
                            The stack, the choices I would defend, and measured Lighthouse scores, including the ones I am not happy with.
                        </p>
                    </div>
                </header>

                <div className="wrap built">
                    <section className="panel built-card">
                        <h2>Stack</h2>
                        <dl className="built-list">
                            {STACK.map(([k, v]) => (
                                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                            ))}
                        </dl>
                    </section>

                    <section className="panel built-card">
                        <h2>Choices</h2>
                        <dl className="built-list">
                            {DECISIONS.map(([k, v]) => (
                                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                            ))}
                        </dl>
                    </section>

                    <section className="panel built-card">
                        <h2>Shipping</h2>
                        <p>
                            Every push and pull request runs a full build, which type-checks the project. Only if that passes does the
                            workflow build for production and deploy to Vercel. A broken import or type error never reaches the live site.
                        </p>
                    </section>

                    <section className="panel built-card">
                        <h2>Lighthouse</h2>
                        <p>
                            Measured on 29 November 2026 with Lighthouse 12 against a local production build. Mobile uses Lighthouse&apos;s
                            simulated slow 4G and 4x CPU slowdown, which is harsh on purpose.
                        </p>
                        <div className="built-table-wrap">
                            <table className="built-table">
                                <thead>
                                    <tr><th>Page</th><th>Perf (mobile)</th><th>Perf (desktop)</th><th>A11y</th><th>Best practices</th><th>SEO</th></tr>
                                </thead>
                                <tbody>
                                    {SCORES.map(([page, ...nums]) => (
                                        <tr key={page}>
                                            <th scope="row">{page}</th>
                                            {nums.map((n, i) => <td key={i}>{n}</td>)}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="built-note">
                            Before the performance pass, home was 56 on mobile and a blog post was 47. The fixes: the terminal mode now loads only
                            when opened, the hero text is visible in the server HTML instead of waiting for JavaScript, and the blog byline
                            uses a 4 KB avatar instead of a 2 MB photo. Mobile main-thread time on the home page dropped from about 2 seconds
                            of blocking to about 200 ms.
                        </p>
                        <p className="built-note">
                            Still open: a blog post scores 67 on mobile, mostly from script work, and the home page&apos;s
                            largest paint is still around 3.8 seconds on the simulated phone.
                        </p>
                    </section>
                </div>
            </main>
            <Footer />
        </>
    );
}
