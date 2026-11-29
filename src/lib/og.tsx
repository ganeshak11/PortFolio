import { ImageResponse } from "next/og";
import fs from "fs";
import path from "path";

export const OG_SIZE = { width: 1200, height: 630 };

let portrait: string | null = null;
function getPortrait(): string {
    if (portrait === null) {
        const file = fs.readFileSync(path.join(process.cwd(), "public", "og-profile.jpg"));
        portrait = `data:image/jpeg;base64,${file.toString("base64")}`;
    }
    return portrait;
}

type Card = {
    kicker: string;      // small mono line above the title
    title: string;
    sub?: string;
    tags?: string[];
    portrait?: boolean;
};

/** A 1200x630 social card in the Frost palette. Used by every opengraph-image in the app. */
export function renderOg({ kicker, title, sub, tags = [], portrait: withPortrait = false }: Card) {
    const big = title.length > 46 ? 54 : title.length > 28 ? 66 : 84;
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    background: "#050507",
                    backgroundImage:
                        "radial-gradient(60% 80% at 100% 0%, rgba(242,29,67,0.45), rgba(5,5,7,0) 70%), radial-gradient(50% 60% at 0% 100%, rgba(242,29,67,0.16), rgba(5,5,7,0) 70%)",
                    color: "#F2F2F5",
                    fontFamily: "sans-serif",
                    padding: 64,
                }}
            >
                <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 26, color: "#8A8A96" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                            <div style={{ width: 14, height: 14, borderRadius: 7, background: "#F21D43" }} />
                            {kicker}
                        </div>
                        <div style={{ display: "flex", fontSize: 24, color: "#F21D43" }}>ganeshangadi.online</div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <div style={{ fontSize: big, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, display: "flex" }}>{title}</div>
                        {sub && <div style={{ fontSize: 30, color: "#C9C9D1", lineHeight: 1.35, maxWidth: withPortrait ? 640 : 900, display: "flex" }}>{sub}</div>}
                    </div>

                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div style={{ display: "flex", gap: 10 }}>
                            {tags.slice(0, 5).map((t) => (
                                <div
                                    key={t}
                                    style={{
                                        display: "flex",
                                        fontSize: 22,
                                        padding: "8px 16px",
                                        borderRadius: 999,
                                        border: "1px solid rgba(255,255,255,0.18)",
                                        color: "#C9C9D1",
                                    }}
                                >
                                    {t}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {withPortrait && (
                    <div style={{ display: "flex", alignItems: "center", marginLeft: 40 }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={getPortrait()}
                            width={360}
                            height={360}
                            alt=""
                            style={{ borderRadius: 40, objectFit: "cover", border: "2px solid rgba(255,255,255,0.18)" }}
                        />
                    </div>
                )}
            </div>
        ),
        { ...OG_SIZE },
    );
}
