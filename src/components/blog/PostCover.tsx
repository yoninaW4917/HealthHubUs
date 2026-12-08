import { CoverArt } from "@/components/graphics/CoverArt";
import type { PostMeta } from "@/lib/blog";
import { asset } from "@/lib/site";

/** Article cover: a real image when the post provides one, otherwise generated editorial art. */
export function PostCover({
  post,
  tone = "light",
  className = "",
}: {
  post: PostMeta;
  tone?: "light" | "dark";
  className?: string;
}) {
  if (post.cover) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={post.cover.startsWith("http") ? post.cover : asset(post.cover)}
        alt={post.coverAlt ?? ""}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }
  return <CoverArt variant={post.coverArt} seed={post.slug} tone={tone} className={`h-full w-full ${className}`} />;
}
