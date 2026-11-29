import { renderOg, OG_SIZE } from "@/lib/og";

export const alt = "How this site was built";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
    return renderOg({ kicker: "~/built", title: "How this site was built", sub: "The stack, the choices and measured Lighthouse scores.", tags: ["Next.js 16","React 19","Supabase","Vercel"], portrait: false });
}
