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
      <div className="loading-state">
        <Loader2 className="spinner" />
        <p className="loading-copy">Loading latest posts...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div role="alert" className="alert-box">
        <AlertCircle className="alert-icon" />
        <p className="alert-copy">{error}</p>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="empty-state">
        <FileText className="empty-icon" />
        <h2 className="empty-title">No posts yet</h2>
        <p className="empty-copy">Be the first to share something with the community.</p>
        <Link to="/new" className="btn btn-primary">Write a post</Link>
      </div>
    );
  }

  return (
    <section>
      <div className="home-head">
        <div>
          <h1 className="page-title">Latest Posts</h1>
          <p className="page-lead">Stories, notes, and articles from the DevBlog community.</p>
        </div>
        <span className="post-count">
          {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}
        </span>
      </div>

      <label className="search-bar">
        <Search className="search-icon" />
        <input
          type="search"
          aria-label="Search posts"
          placeholder="Search titles, authors, and post text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="search-input"
        />
      </label>

      {filteredPosts.length === 0 ? (
        <div className="empty-state search-empty">
          <Search className="empty-icon" />
          <h2 className="empty-title">No posts found</h2>
          <p className="empty-copy">Try a different search term.</p>
        </div>
      ) : (
        <div className="post-grid">
          {filteredPosts.map((post) => (
            <article key={post.id} className="post-card">
              <div className="post-meta">
                <span className="avatar"><User className="avatar-icon" /></span>
                <span className="post-author">{post.author}</span>
              </div>
              <h2 className="post-title">{post.title}</h2>
              <p className="post-body">{post.body}</p>
              <Link to={`/posts/${post.id}`} className="read-link">
                Read article <ArrowRight className="read-icon" />
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Home;
