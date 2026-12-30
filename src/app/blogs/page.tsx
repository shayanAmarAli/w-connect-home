import { Suspense } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BlogIndex } from "@/components/site/blog";
import { LoadError, settle } from "@/components/site/services/load-error";
import { ApiError } from "@/lib/api/http";
import { getBlogTopics, getPosts } from "@/lib/api/public";

export const metadata = {
  title: "Blogs & Legal Guides — WakeelConnect",
  description: "Articles, tips and guides on Pakistan's laws, legal rights and practical solutions, in simple words.",
};

// Screen 09. The topic filter is the URL (?topic=), read per request behind Suspense.
export default function BlogsPage({ searchParams }: PageProps<"/blogs">) {
  return (
    <>
      <SiteHeader active="blogs" />
      <main>
        <Suspense fallback={<BlogIndex posts={[]} topics={[]} status={<BlogSkeleton />} />}>
          {searchParams.then(({ topic }) => (
            <Blog topic={typeof topic === "string" && topic.trim() ? topic.trim() : undefined} />
          ))}
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}

async function Blog({ topic }: { topic?: string }) {
  const data = await settle(Promise.all([getBlogTopics(), getPosts(topic)]));
  if (data instanceof ApiError) {
    const retry = topic ? `/blogs?topic=${encodeURIComponent(topic)}` : "/blogs";
    const status = (
      <section className="mx-auto max-w-[1160px] px-5 py-10">
        <LoadError title="We couldn't load the articles" error={data} retryHref={retry} />
      </section>
    );
    return <BlogIndex posts={[]} topics={[]} status={status} />;
  }
  const [topics, posts] = data;
  return <BlogIndex posts={posts} topics={topics} topic={topic} />;
}

function BlogSkeleton() {
  return (
    <div aria-busy className="mx-auto max-w-[1160px] px-5 pt-4 pb-12">
      <p className="sr-only">Loading articles…</p>
      <div aria-hidden className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-[116px] animate-pulse rounded-2xl border border-line bg-band" />
        ))}
      </div>
      <div aria-hidden className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-[380px] animate-pulse rounded-2xl border border-line bg-band" />
        ))}
      </div>
    </div>
  );
}
