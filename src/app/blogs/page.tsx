import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BlogIndex } from "@/components/site/blog";
import { ARTICLES, formatDate } from "@/lib/articles";

export const metadata = {
  title: "Blogs & Legal Guides — WakeelConnect",
  description: "Articles, tips and guides on Pakistan's laws, legal rights and practical solutions, in simple words.",
};

// Screen 09.
export default function BlogsPage() {
  const cards = ARTICLES.map(({ slug, title, excerpt, topic, date, readTime, thumb }) => ({ slug, title, excerpt, topic, date, dateLabel: formatDate(date), readTime, thumb }));
  return (
    <>
      <SiteHeader active="blogs" />
      <main>
        <BlogIndex articles={cards} />
      </main>
      <SiteFooter />
    </>
  );
}
