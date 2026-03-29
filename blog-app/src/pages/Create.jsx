import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Create({ setPosts }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    const newPost = {
      id: Date.now(),
      title,
      content,
      image: image || "https://source.unsplash.com/400x250/?blog"
    };

    setPosts(prev => [...prev, newPost]);
    navigate("/");
  };

  return (
    <div className="container">
      <h1>Create Blog</h1>

      <input placeholder="Title" onChange={e => setTitle(e.target.value)} />
      <textarea placeholder="Content" onChange={e => setContent(e.target.value)} />
      <input placeholder="Image URL" onChange={e => setImage(e.target.value)} />

      <button onClick={handleSubmit}>Add Blog</button>
    </div>
  );
}

export default Create;