import { renderOg, OG_SIZE } from "@/lib/og";

export const alt = "Ganesh Angadi";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
    return renderOg({ kicker: "ganesh@frost", title: "Ganesh Angadi", sub: "Systems engineer building Fortis: a privacy-first phone and Linux laptop platform. Rust, Kotlin, Tailscale.", tags: ["Systems","Distributed","Cloud","DevOps / SRE"], portrait: true });
}
