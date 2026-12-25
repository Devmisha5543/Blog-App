import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PostDetail from "./pages/PostDetail";
import NewPost from "./pages/NewPost";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const controller = new AbortController();
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=12", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch posts");
        return res.json();
      })
      .then((data) => setPosts(data.map((post) => ({ ...post, author: `Author #${post.userId}` }))))
      .catch((err) => {
        if (err.name !== "AbortError") setError("Could not load posts. Please try again later.");
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);

  function addPost(post) {
    const newPost = { ...post, id: Date.now() };
    setPosts((current) => [newPost, ...current]);
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Navbar dark={dark} onToggle={() => setDark((current) => !current)} />
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          <Routes>
            <Route path="/" element={<Home posts={posts} loading={loading} error={error} />} />
            <Route path="/posts/:id" element={<PostDetail posts={posts} loading={loading} />} />
            <Route path="/new" element={<NewPost onAddPost={addPost} />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
