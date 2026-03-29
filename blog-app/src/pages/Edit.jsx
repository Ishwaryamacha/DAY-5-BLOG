import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function Edit({ posts, setPosts }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const post = posts.find(p => p.id === Number(id));

  const [title, setTitle] = useState(post?.title || "");
  const [content, setContent] = useState(post?.content || "");

  const handleUpdate = () => {
    const updated = posts.map(p =>
      p.id === Number(id) ? { ...p, title, content } : p
    );

    setPosts(updated);
    navigate("/");
  };

  return (
    <div className="container">
      <h1>Edit Blog</h1>

      <input value={title} onChange={e => setTitle(e.target.value)} />
      <textarea value={content} onChange={e => setContent(e.target.value)} />

      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}

export default Edit;