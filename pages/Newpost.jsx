import { useState } from "react";
import { useNavigate } from "react-router";

function NewPost({ onAddPost }) {
  const [form, setForm] = useState({ title: "", author: "", body: "" });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const next = {};
    if (!form.title.trim()) next.title = "Title is required.";
    if (!form.author.trim()) next.author = "Author name is required.";
    if (form.body.trim().length < 10) {
      next.body = "Body must be at least 10 characters.";
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    onAddPost({
      title: form.title.trim(),
      author: form.author.trim(),
      body: form.body.trim(),
    });

    navigate("/");
  }

  return (
    <section className="form-wrapper">
      <h1>Write a New Post</h1>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            value={form.title}
            onChange={handleChange}
          />
          {errors.title && <p className="field-error" role="alert">{errors.title}</p>}
        </div>

        <div className="field">
          <label htmlFor="author">Author</label>
          <input
            id="author"
            name="author"
            value={form.author}
            onChange={handleChange}
          />
          {errors.author && <p className="field-error" role="alert">{errors.author}</p>}
        </div>

        <div className="field">
          <label htmlFor="body">Body</label>
          <textarea
            id="body"
            name="body"
            rows="6"
            value={form.body}
            onChange={handleChange}
          />
          {errors.body && <p className="field-error" role="alert">{errors.body}</p>}
        </div>

        <button type="submit" className="btn">Publish Post</button>
      </form>
    </section>
  );
}

export default NewPost;