import { useParams, useNavigate, Link } from "react-router";
import { ArrowLeft, User, Loader2 } from "lucide-react";

function PostDetail({ posts, loading }) {
  const { id } = useParams();
  const navigate = useNavigate();

  if (loading) {
    return <div className="flex justify-center py-24"><Loader2 className="h-8 w-8 animate-spin text-emerald-700 dark:text-emerald-400" /></div>;
  }

  const post = posts.find((item) => String(item.id) === id);
  if (!post) {
    return (
      <section className="mx-auto my-12 max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Post not found</h1>
        <p className="mt-2 mb-6 text-sm text-slate-500 dark:text-slate-400">We couldn&apos;t find a post with ID &ldquo;{id}&rdquo;.</p>
        <Link to="/" className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"><ArrowLeft className="h-4 w-4" />Back home</Link>
      </section>
    );
  }

  return (
    <article className="mx-auto max-w-3xl">
      <button onClick={() => navigate("/")} className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-emerald-700 dark:text-slate-300 dark:hover:text-emerald-400"><ArrowLeft className="h-4 w-4" />Back to all posts</button>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-10">
        <div className="mb-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"><User className="h-4 w-4" /></span>
          <span className="font-medium text-slate-700 dark:text-slate-300">{post.author}</span>
        </div>
        <h1 className="mb-6 text-2xl font-bold tracking-tight text-slate-900 capitalize dark:text-white sm:text-4xl">{post.title}</h1>
        <p className="whitespace-pre-line text-base leading-8 text-slate-700 dark:text-slate-300">{post.body}</p>
      </div>
    </article>
  );
}

export default PostDetail;
