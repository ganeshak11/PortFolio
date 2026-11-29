import { renderOg, OG_SIZE } from "@/lib/og";

export const alt = "What I am doing now";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
    return renderOg({ kicker: "~/now", title: "What I am doing now", sub: "Building Fortis. Learning distributed systems and networking in depth.", tags: ["Fortis","Distributed systems","Networking"] });
}
