import PostList from "@/components/post-list";
import { posts } from "@/lib/posts";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <div className="mx-auto max-w-3xl px-6">
      <section className="py-20 sm:py-24">
        <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          {site.tagline}
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          {site.description}
        </p>
      </section>

      <section className="pb-16">
        <PostList posts={posts} />
      </section>
    </div>
  );
}