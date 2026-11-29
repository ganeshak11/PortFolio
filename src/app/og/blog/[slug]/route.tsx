import { notFound } from "next/navigation";
import { getBlogPosts } from "@/lib/blog";
import { renderOg } from "@/lib/og";

// Social card for a blog post that has no hand-made image in public/blog-images.
// Only slugs that exist in content/blog render, so this can't be used to print arbitrary text.
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = getBlogPosts().find((p) => p.slug === slug);
    if (!post) notFound();
    return renderOg({
        kicker: "ganeshangadi.online / blog",
        title: post.title,
        sub: post.hook || post.excerpt || undefined,
        tags: post.tags,
    });
}
