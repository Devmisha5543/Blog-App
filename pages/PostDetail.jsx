import { useParams, useNavigate, Link } from "react-router";

function PostDetail({ posts, loading }) {
  const { id } = useParams();
  const navigate = useNavigate();

  if (loading) return <p className="status">Loading post...</p>;

  const post = posts.find((p) => String(p.id) === id);

  if (!post) {
    return (
      <section className="status">
        <h1>Post not found</h1>
        <p>We could not find a post with ID "{id}".</p>
        <Link to="/" className="btn">Back home</Link>
      </section>
    );
  }

  return (
    <article className="detail-card">
      <button onClick={() => navigate("/")} className="back-btn">
        &larr; Back to posts
      </button>
      <h1>{post.title}</h1>
      <p className="meta">By {post.author}</p>
      <p className="body-text">{post.body}</p>
    </article>
  );
}

export default PostDetail;