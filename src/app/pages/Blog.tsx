import { useState } from "react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Link } from "react-router";
import { Calendar, Clock, Tag } from "lucide-react";
import { SEO } from "../components/SEO";
import { getAllPosts } from "../data/blog-posts";

export default function Blog() {
  const allPosts = getAllPosts();
  const categories = ["All posts","Music & songwriting","Creative process","Community & leadership","Motherhood & life","Personal growth"];
  const [category,setCategory]=useState("All posts");
  const matchTags: Record<string, string[]> = {"Music & songwriting":["music","songwriting","inherited weather"],"Creative process":["creativity","marketing","design","dance","behind the scenes"],"Community & leadership":["seeds of service","servant leadership","community"],"Motherhood & life":["motherhood","family","parenting"],"Personal growth":["personal growth","healing","self development","breaking patterns"]};
  const posts = allPosts.filter(post=>category==="All posts" || (post.tags||[]).some(tag=>matchTags[category]?.includes(tag.toLowerCase())));

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Blog - Jennifer Kropke | Creative Insights & Stories"
        description="Insights, stories, and tips from my creative journey covering music, design, creative direction, and artistic storytelling."
        canonical="https://jenniferkropke.com/blog"
        keywords="blog, creative insights, music, design, artistic storytelling, creative direction"
      />
      <Header />

      <main className="flex-1 bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-semibold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Blog
            </h1>
            <p className="text-lg text-gray-600">
              Insights, stories, and tips from my creative journey
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-8" aria-label="Filter blog posts">{categories.map(c=><button key={c} aria-pressed={c===category} type="button" onClick={()=>setCategory(c)} className={"rounded-full px-4 py-2 text-sm border "+(c===category?"bg-purple-700 text-white border-purple-700":"bg-white text-gray-700 hover:border-purple-700")}>{c}</button>)}</div>
          {posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No posts in this category yet.</p>
            </div>
          ) : (
            <div className="space-y-8">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                >
                  <Link to={`/blog/${post.slug}`} className="block">
                    {post.featuredImage && (
                      <div className="aspect-video w-full overflow-hidden">
                        <img
                          src={post.featuredImage}
                          alt={post.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    
                    <div className="p-6">
                      <h2 className="text-2xl font-semibold mb-3 text-gray-900 hover:text-primary transition-colors">
                        {post.title}
                      </h2>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDate(post.date)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{post.readTime || "5 min read"}</span>
                        </div>
                      </div>

                      {post.excerpt && (
                        <p className="text-gray-700 mb-4 line-clamp-3">
                          {post.excerpt}
                        </p>
                      )}

                      {post.tags && post.tags.length > 0 && (
                        <div className="flex items-center gap-2 flex-wrap">
                          <Tag className="w-4 h-4 text-gray-400" />
                          {post.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mt-4">
                        <span className="text-primary font-medium hover:underline">
                          Read more →
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}