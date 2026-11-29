"use client";

// An illustration of the fingerprint-sudo flow: type sudo on the laptop, the phone buzzes,
// a fingerprint approves it, the command continues. Pure CSS + state, no video file.
// It only runs while on screen, and shows the finished frame for reduced-motion users.

import { useEffect, useRef, useState } from "react";
import { Bell, Check, Fingerprint } from "lucide-react";

const CMD = "sudo systemctl restart nginx";
type Step = 0 | 1 | 2 | 3 | 4;

export default function SudoDemo() {
    const ref = useRef<HTMLDivElement>(null);
    const [inView, setInView] = useState(false);
    const [reduced, setReduced] = useState(false);
    const [step, setStep] = useState<Step>(0);
    const [typed, setTyped] = useState(0);

    useEffect(() => {
        setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    useEffect(() => {
        if (reduced) {
            setStep(4);
            setTyped(CMD.length);
            return;
        }
        if (!inView) return;
        let cancelled = false;
        const timers: number[] = [];
        const at = (ms: number, fn: () => void) => {
            timers.push(window.setTimeout(() => { if (!cancelled) fn(); }, ms));
        };
        const run = () => {
            setStep(0);
            setTyped(0);
            at(900, () => setStep(1));
            for (let i = 1; i <= CMD.length; i++) at(900 + i * 55, () => setTyped(i));
            const t = 900 + CMD.length * 55 + 350;
            at(t, () => setStep(2));          // enter pressed, phone buzzes
            at(t + 2000, () => setStep(3));   // fingerprint on the phone
            at(t + 3700, () => setStep(4));   // approved, command continues
            at(t + 7600, run);
        };
        run();
        return () => {
            cancelled = true;
            timers.forEach((id) => window.clearTimeout(id));
        };
    }, [inView, reduced]);

    return (
        <div
            ref={ref}
            className="panel sd"
            role="img"
            aria-label="Animation: a sudo command is typed on a Linux laptop, the phone buzzes with an approval request, a fingerprint is scanned on the phone, and the command continues."
        >
            <div className="panel-bar">
                <span className="win-dots" aria-hidden="true"><i /><i /><i /></span>
                <span className="title">fingerprint sudo</span>
                <span className="chip" style={{ letterSpacing: 0, textTransform: "none" }}>illustration</span>
            </div>

            <div className="sd-stage" aria-hidden="true">
                {/* laptop */}
                <div className="sd-laptop">
                    <div className="sd-screen">
                        <p className="sd-line">
                            <span className="sd-prompt">ganesh@frost:~$</span> {CMD.slice(0, typed)}
                            {step <= 1 && <span className="sd-cursor" />}
                        </p>
                        {step >= 2 && (
                            <p className="sd-line sd-dim">
                                [sudo] approval requested on your phone
                                {step < 4 && <span className="sd-dots"><i /><i /><i /></span>}
                            </p>
                        )}
                        {step >= 4 && (
                            <>
                                <p className="sd-line sd-ok">✓ signature verified against the root-owned key</p>
                                <p className="sd-line sd-ok">✓ approved, running command</p>
                                <p className="sd-line sd-dim">nginx.service: restarted</p>
                                <p className="sd-line"><span className="sd-prompt">ganesh@frost:~$</span> <span className="sd-cursor" /></p>
                            </>
                        )}
                    </div>
                    <div className="sd-base" />
                </div>

                {/* the wire */}
                <div className="sd-wire">
                    <span className={`sd-pulse${step === 2 ? " go" : ""}`} />
                    <span className="mono">Tailscale</span>
                </div>

                {/* phone */}
                <div className={`sd-phone${step === 2 ? " buzz" : ""}`}>
                    <div className="sd-notch" />
                    <div className="sd-phone-screen">
                        {step <= 1 && (
                            <div className="sd-lock">
                                <b>14:31</b>
                                <span>Sunday 29 November</span>
                            </div>
                        )}
                        {step === 2 && (
                            <div className="sd-notif">
                                <span className="sd-notif-head"><Bell size={12} /> Fortis · sudo request</span>
                                <b>systemctl restart nginx</b>
                                <span>from frost · touch the sensor to approve</span>
                            </div>
                        )}
                        {step === 3 && (
                            <div className="sd-scan">
                                <span className="sd-ring" />
                                <Fingerprint size={40} strokeWidth={1.4} />
                                <span>Scanning…</span>
                            </div>
                        )}
                        {step === 4 && (
                            <div className="sd-scan done">
                                <span className="sd-check"><Check size={26} strokeWidth={2.4} /></span>
                                <span>Approved</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <p className="sd-note">
                The phone&apos;s signature is checked on the laptop itself. If the phone is off, the network is down or the
                signature doesn&apos;t check out, sudo falls back to the normal password prompt.
            </p>
        </div>
    );
}
