import { renderOg, OG_SIZE } from "@/lib/og";

export const alt = "What I use";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
    return renderOg({ kicker: "~/uses", title: "What I use", sub: "Dell Vostro, Infinix GT 20 Pro, Vim, VS Code, kitty and Yakuake, plus tools I built.", tags: ["Vim","kitty","Yakuake","KDE Plasma 6"] });
}
