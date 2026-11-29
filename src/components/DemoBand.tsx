import SudoDemo from "@/components/SudoDemo";

export default function DemoBand() {
    return (
        <section id="demo" className="demo-band">
            <div className="wrap">
                <div className="demo-lede">
                    <span className="cap"><span className="dot live" style={{ color: "var(--accent)" }} />see it work</span>
                    <h2>Fingerprint sudo, in about ten seconds</h2>
                    <p>Type sudo on the laptop, approve with a fingerprint on the phone, and the command carries on. No cloud in between.</p>
                </div>
                <SudoDemo />
            </div>
        </section>
    );
}
