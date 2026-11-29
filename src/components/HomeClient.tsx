"use client";

import { useEffect, useRef, useState } from "react";
import { getOrCreateVisitorId } from "@/lib/visitorId";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Achievements from "@/components/Achievements";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
const TerminalMode = dynamic(() => import("@/components/TerminalMode"), { ssr: false });
import FortisEcosystem from "@/components/FortisEcosystem";
import DemoBand from "@/components/DemoBand";
import LatestBlogs from "@/components/LatestBlogs";
import { BlogPost } from "@/lib/blog";

export default function Home({ posts = [] }: { posts: BlogPost[] }) {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const hasTrackedVisit = useRef(false);
  const maxScroll = useRef(0);
  const sessionStart = useRef(Date.now());

  useEffect(() => {
    if (!hasTrackedVisit.current) {
      hasTrackedVisit.current = true;
      // Get or generate a stable visitor UUID stored in localStorage
      const visitorId = getOrCreateVisitorId();
      // Track portfolio homepage visit using the same views API with slug "portfolio"
      fetch("/api/views/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ visitorId }),
      }).catch(() => { });

      // Send telemetry to Fortis Observe
      const fortisUrl = process.env.NEXT_PUBLIC_FORTIS_URL || (process.env.NODE_ENV === 'production' ? 'https://analytics.ganeshangadi.online' : 'http://localhost:3001');
      if (fortisUrl) {
        const urlParams = new URLSearchParams(window.location.search);
        const utm = urlParams.get("utm_source") || urlParams.get("ref");
        const finalReferer = utm ? `utm_source:${utm}` : document.referrer;

        fetch(`${fortisUrl}/api/telemetry`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ visitorId, path: "/", referer: finalReferer, webdriver: navigator.webdriver === true }),
        }).catch(() => { });
      }
    }

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = totalScroll / (windowHeight || 1);
      const scrollPct = Math.round(scroll * 100);
      if (scrollPct > maxScroll.current) {
        maxScroll.current = scrollPct;
      }
    };
    window.addEventListener("scroll", handleScroll);

    const sendTelemetryUpdate = () => {
      const durationMs = Date.now() - sessionStart.current;
      const visitorId = getOrCreateVisitorId();
      const fortisUrl = process.env.NEXT_PUBLIC_FORTIS_URL || (process.env.NODE_ENV === 'production' ? 'https://analytics.ganeshangadi.online' : 'http://localhost:3001');

      if (fortisUrl && durationMs > 1000) {
        const payload = JSON.stringify({
          visitorId,
          path: `/`,
          scrollDepth: maxScroll.current > 100 ? 100 : maxScroll.current,
          durationMs
        });
        fetch(`${fortisUrl}/api/telemetry/update`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true
        }).catch(() => { });
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        sendTelemetryUpdate();
      }
    };

    window.addEventListener("beforeunload", sendTelemetryUpdate);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("beforeunload", sendTelemetryUpdate);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      sendTelemetryUpdate();
    };
  }, []);

  return (
    <>
      <Navbar />

      <AnimatePresence>
        {terminalOpen && <TerminalMode onExit={() => setTerminalOpen(false)} />}
      </AnimatePresence>

      <main>
        <h1 className="sr-only">Ganesh Angadi | Systems Engineer | Distributed Systems, Cloud, DevOps &amp; SRE</h1>

        <section id="hero" aria-label="Introduction">
          <Hero onTerminalOpen={() => setTerminalOpen(true)} />
        </section>

        <DemoBand />

        <About />

        <Achievements />

        <FortisEcosystem />

        <Projects />

        <LatestBlogs posts={posts} />

        <Contact />
      </main>

      <Footer />
    </>
  );
}
