import { formatDate, type PostMeta } from "@/lib/blog";

export function PostMetaLine({
  post,
  showAuthor = true,
  className = "",
}: {
  post: PostMeta;
  showAuthor?: boolean;
  className?: string;
}) {
  return (
    <p className={`font-display text-slate flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.8rem] ${className}`}>
      {showAuthor && (
        <>
          <span className="text-ink">{post.author}</span>
          <span aria-hidden="true" className="bg-line-strong h-1 w-1 rounded-full" />
        </>
      )}
      <time dateTime={post.date}>{formatDate(post.date, "short")}</time>
      <span aria-hidden="true" className="bg-line-strong h-1 w-1 rounded-full" />
      <span>{post.readingMinutes} min read</span>
    </p>
  );
}

export function CategoryTag({ category, tone = "dark" }: { category: string; tone?: "dark" | "light" }) {
  return (
    <span
      className={`font-display inline-flex items-center gap-2 text-[0.7rem] font-medium tracking-[0.16em] uppercase ${
        tone === "light" ? "text-cyan" : "text-teal"
      }`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {category}
    </span>
  );
}
