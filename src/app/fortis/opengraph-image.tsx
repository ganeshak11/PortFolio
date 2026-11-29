import { renderOg, OG_SIZE } from "@/lib/og";

export const alt = "Fortis Ecosystem";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
    return renderOg({ kicker: "~/fortis", title: "Fortis Ecosystem", sub: "Encrypted vault, fingerprint-approved sudo and laptop remote for an Android phone and Linux laptops. No cloud.", tags: ["Rust","Kotlin","PAM","Tailscale"], portrait: false });
}
