import { useParams, useNavigate, Link } from "react-router";
import { ArrowLeft, User, Loader2 } from "lucide-react";

function PostDetail({ posts, loading }) {
  const { id } = useParams();
  const navigate = useNavigate();

  if (loading) {
    return <div className="detail-loading"><Loader2 className="spinner" /></div>;
  }

  const post = posts.find((item) => String(item.id) === id);
  if (!post) {
    return (
      <section className="not-found-card">
        <h1 className="empty-title">Post not found</h1>
        <p className="empty-copy">We couldn&apos;t find a post with ID &ldquo;{id}&rdquo;.</p>
        <Link to="/" className="btn btn-primary"><ArrowLeft className="icon-small" />Back home</Link>
      </section>
    );
  }

  return (
    <article className="detail-page">
      <button onClick={() => navigate("/")} className="back-link"><ArrowLeft className="icon-small" />Back to all posts</button>
      <div className="detail-card">
        <div className="detail-meta">
          <span className="detail-avatar"><User className="detail-avatar-icon" /></span>
          <span className="detail-author">{post.author}</span>
        </div>
        <h1 className="detail-title">{post.title}</h1>
        <p className="detail-body">{post.body}</p>
      </div>
    </article>
  );
}

export default PostDetail;
