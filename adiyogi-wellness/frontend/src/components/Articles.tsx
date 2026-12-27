import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PageShell from "@/components/PageShell";
import { Button } from "@/components/ui/button";

export interface Article {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  readingTime: string;
  publishedAt: string;
  heroImage: string;
  tags: string[];
  highlight?: string;
  content: string;
}

export const ArticleList = ({ posts, base, title, intro, other }: {
  posts: Article[];
  base: string;
  title: string;
  intro: string;
  other: { to: string; label: string };
}) => {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(posts.map((p) => p.category))];
  const shown = posts.filter((p) => category === "All" || p.category === category);

  return (
    <PageShell>
      <div className="wrap space-y-8 py-10">
        <header className="max-w-2xl space-y-3">
          <h1 className="page-title">{title}</h1>
          <p className="text-muted-foreground">{intro}</p>
          <Link to={other.to} className="inline-block font-bold text-primary underline">{other.label}</Link>
        </header>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <Button key={c} size="sm" variant={c === category ? "default" : "outline"} aria-pressed={c === category} onClick={() => setCategory(c)}>
              {c}
            </Button>
          ))}
        </div>
        <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <li key={p.slug}>
              <Link to={`${base}/${p.slug}`} className="group block space-y-3">
                <img src={p.heroImage} alt="" loading="lazy" className="aspect-[3/2] w-full rounded-lg object-cover" />
                <p className="text-sm text-muted-foreground">{p.category} · {p.readingTime}</p>
                <h2 className="text-xl font-semibold leading-snug group-hover:text-primary group-hover:underline">{p.title}</h2>
                <p className="line-clamp-3 text-muted-foreground">{p.shortDescription}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  );
};

export const ArticleView = ({ posts, base, backLabel }: { posts: Article[]; base: string; backLabel: string }) => {
  const { slug } = useParams<{ slug: string }>();
  const post = posts.find((p) => p.slug === slug);

  return (
    <PageShell>
      <div className="wrap max-w-3xl space-y-6 py-10">
        <Link to={base} className="inline-flex items-center gap-2 font-bold text-primary">
          <ArrowLeft className="h-4 w-4" /> {backLabel}
        </Link>
        {!post ? (
          <p>We could not find that article.</p>
        ) : (
          <article className="space-y-6">
            <header className="space-y-3">
              <p className="text-sm text-muted-foreground">{post.category} · {post.readingTime} · {post.publishedAt}</p>
              <h1 className="page-title">{post.title}</h1>
              <p className="text-sm text-muted-foreground">{post.tags.join(", ")}</p>
            </header>
            <img src={post.heroImage} alt="" className="aspect-[2/1] w-full rounded-lg object-cover" />
            {post.highlight && <p className="border-l-4 border-marigold pl-4 text-lg">{post.highlight}</p>}
            <div className="max-w-[68ch] space-y-5 text-lg leading-relaxed">
              {post.content.split("\n\n").map((para, i) => <p key={i}>{para}</p>)}
            </div>
            <p className="border-t pt-4 text-sm text-muted-foreground">
              This article is for emotional awareness and self-reflection only. It is not a substitute for professional
              diagnosis or emergency help.
            </p>
          </article>
        )}
      </div>
    </PageShell>
  );
};
