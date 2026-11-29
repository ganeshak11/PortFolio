import { renderOg, OG_SIZE } from "@/lib/og";

export const alt = "About Ganesh Angadi";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
    return renderOg({ kicker: "~/about", title: "About Ganesh Angadi", sub: "Systems engineer from Mysuru. Founding SDE intern at Kridtech, 1st place at the MCP Server Hackathon.", tags: ["Rust","Linux","DevOps"], portrait: true });
}
