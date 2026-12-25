import { useState } from "react";
import { useNavigate } from "react-router";
import { Send } from "lucide-react";

function NewPost({ onAddPost }) {
  const [form, setForm] = useState({ title: "", author: "", body: "" });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  function updateForm(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function submitPost(event) {
    event.preventDefault();
    const formErrors = {};
    if (!form.title.trim()) formErrors.title = "Title is required.";
    if (!form.author.trim()) formErrors.author = "Author name is required.";
    if (form.body.trim().length < 10) formErrors.body = "Body must be at least 10 characters.";
    setErrors(formErrors);
    if (Object.keys(formErrors).length > 0) return;

    onAddPost({ title: form.title.trim(), author: form.author.trim(), body: form.body.trim() });
    navigate("/");
  }

  const getInputClass = (hasError) =>
    `w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-xs outline-none transition focus:ring-2 dark:bg-slate-950 dark:text-white ${
      hasError
        ? "border-red-400 focus:border-red-500 focus:ring-red-100 dark:border-red-700 dark:focus:ring-red-950"
        : "border-slate-300 focus:border-emerald-600 focus:ring-emerald-100 dark:border-slate-700 dark:focus:border-emerald-500 dark:focus:ring-emerald-950"
    }`;

  return (
    <section className="mx-auto max-w-2xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Write a New Post</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Share your thoughts with the DevBlog feed.</p>
      </div>
      <form onSubmit={submitPost} noValidate className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div>
          <label htmlFor="title" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Title</label>
          <input id="title" name="title" placeholder="e.g. Getting started with React Router" value={form.title} onChange={updateForm} className={getInputClass(errors.title)} />
          {errors.title && <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400" role="alert">{errors.title}</p>}
        </div>
        <div>
          <label htmlFor="author" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Author</label>
          <input id="author" name="author" placeholder="Your name" value={form.author} onChange={updateForm} className={getInputClass(errors.author)} />
          {errors.author && <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400" role="alert">{errors.author}</p>}
        </div>
        <div>
          <label htmlFor="body" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Body</label>
          <textarea id="body" name="body" rows="6" placeholder="Write your article here..." value={form.body} onChange={updateForm} className={getInputClass(errors.body)} />
          {errors.body && <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400" role="alert">{errors.body}</p>}
        </div>
        <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 sm:w-auto">
          <Send className="h-4 w-4" /> Publish Post
        </button>
      </form>
    </section>
  );
}

export default NewPost;
