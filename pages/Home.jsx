import { Link } from "react-router";

function Home({ posts, loading, error }) {
  if (loading) return <p className="status">Loading posts...</p>;
  if (error) return <p className="status error" role="alert">{error}</p>;
  if (posts.length === 0) return <p className="status">No posts yet. Write the first one!</p>;

  return (
    <section>
      <h1>Latest Posts</h1>
      <div className="post-grid">
        {posts.map((post) => (
          <article key={post.id} className="card">
            <h2>{post.title}</h2>
            <p className="meta">By {post.author}</p>
            <p className="excerpt">
              {post.body.length > 110 ? post.body.slice(0, 110) + "..." : post.body}
            </p>
            <Link to={`/posts/${post.id}`} className="read-more">
              Read post &rarr;
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Home;