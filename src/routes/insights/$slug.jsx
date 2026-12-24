import { createFileRoute } from "@tanstack/react-router";
import { PageHead, Shell } from "@/components/shell.jsx";
import { useSite } from "@/lib/site-store.jsx";

export const Route = createFileRoute("/insights/$slug")({ component: Post });

function Post() {
  const { slug } = Route.useParams();
  const { state } = useSite();
  const post = state.posts.find((p) => p.slug === slug);
  if (!post) {
    return (
      <Shell>
        <PageHead kicker="Insights" title="Missing note" />
      </Shell>
    );
  }
  return (
    <Shell>
      <PageHead kicker={`${post.category} · ${post.date}`} title={post.title} body={post.excerpt} />
      <article className="container-page max-w-3xl py-12 text-lg">{post.body}</article>
    </Shell>
  );
}
