import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Loader2, AlertCircle, FileText, User, Search } from "lucide-react";

function Home({ posts, loading, error }) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const filteredPosts = posts.filter((post) =>
    [post.title, post.author, post.body].some((field) => field.toLowerCase().includes(term)),
  );

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-slate-500 dark:text-slate-400">
        <Loader2 className="mb-3 h-8 w-8 animate-spin text-emerald-700 dark:text-emerald-400" />
        <p className="text-sm font-medium">Loading latest posts...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div role="alert" className="mx-auto my-12 flex max-w-md items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
        <p className="text-sm">{error}</p>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white py-20 text-center dark:border-slate-700 dark:bg-slate-900">
        <FileText className="mb-3 h-10 w-10 text-slate-300 dark:text-slate-600" />
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">No posts yet</h2>
        <p className="mt-1 mb-5 text-sm text-slate-500 dark:text-slate-400">Be the first to share something with the community.</p>
        <Link to="/new" className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500">Write a post</Link>
      </div>
    );
  }

  return (
    <section>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Latest Posts</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Stories, notes, and articles from the DevBlog community.</p>
        </div>
        <span className="w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
          {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}
        </span>
      </div>

      <label className="relative mb-6 block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          aria-label="Search posts"
          placeholder="Search titles, authors, and post text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-emerald-500 dark:focus:ring-emerald-950"
        />
      </label>

      {filteredPosts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
          <Search className="mx-auto mb-3 h-8 w-8 text-slate-400" />
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">No posts found</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Try a different search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <article key={post.id} className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-800">
              <div className="mb-3 flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"><User className="h-3.5 w-3.5" /></span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{post.author}</span>
              </div>
              <h2 className="mb-2 line-clamp-2 text-lg font-semibold leading-snug text-slate-900 capitalize group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">{post.title}</h2>
              <p className="mb-5 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{post.body}</p>
              <Link to={`/posts/${post.id}`} className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 transition group-hover:gap-2.5 dark:text-emerald-400">
                Read article <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Home;
