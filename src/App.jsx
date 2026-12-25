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

  useEffect(() => {
    const controller = new AbortController();

    fetch("https://jsonplaceholder.typicode.com/posts?_limit=12", {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch posts");
        return res.json();
      })
      .then((data) => {
        // Add a default author label since JSONPlaceholder only sends userId
        const formatted = data.map((p) => ({
          ...p,
          author: `Author #${p.userId}`,
        }));
        setPosts(formatted);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError("Could not load posts. Please try again later.");
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  function handleAddPost(newPost) {
    const postWithId = {
      ...newPost,
      id: Date.now(), // unique id so it won't clash with API ids
    };
    setPosts((prev) => [postWithId, ...prev]);
  }

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="container">
          <Routes>
            <Route
              path="/"
              element={<Home posts={posts} loading={loading} error={error} />}
            />
            <Route path="/posts/:id" element={<PostDetail posts={posts} loading={loading} />} />
            <Route path="/new" element={<NewPost onAddPost={handleAddPost} />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;