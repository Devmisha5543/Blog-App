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

  const getInputClass = (hasError) => `field-control${hasError ? " field-error" : ""}`;

  return (
    <section className="form-page">
      <div className="form-head">
        <h1 className="page-title">Write a New Post</h1>
        <p className="page-lead">Share your thoughts with the DevBlog feed.</p>
      </div>
      <form onSubmit={submitPost} noValidate className="post-form">
        <div className="form-field">
          <label htmlFor="title" className="field-label">Title</label>
          <input id="title" name="title" placeholder="e.g. Getting started with React Router" value={form.title} onChange={updateForm} className={getInputClass(errors.title)} />
          {errors.title && <p className="field-message" role="alert">{errors.title}</p>}
        </div>
        <div className="form-field">
          <label htmlFor="author" className="field-label">Author</label>
          <input id="author" name="author" placeholder="Your name" value={form.author} onChange={updateForm} className={getInputClass(errors.author)} />
          {errors.author && <p className="field-message" role="alert">{errors.author}</p>}
        </div>
        <div className="form-field">
          <label htmlFor="body" className="field-label">Body</label>
          <textarea id="body" name="body" rows="6" placeholder="Write your article here..." value={form.body} onChange={updateForm} className={getInputClass(errors.body)} />
          {errors.body && <p className="field-message" role="alert">{errors.body}</p>}
        </div>
        <button type="submit" className="btn btn-primary submit-btn"><Send className="icon-small" />Publish Post</button>
      </form>
    </section>
  );
}

export default NewPost;
