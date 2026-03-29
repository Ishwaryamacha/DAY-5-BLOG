import React from "react";
import { useParams, Link } from "react-router-dom";

function PostDetail({ posts }) {
  const { id } = useParams();
  const post = posts.find(p => p.id === Number(id));

  if (!post) return <p>Post not found</p>;

  return (
    <div className="container">
      <h1>{post.title}</h1>
      <p>{post.content}</p>

      <Link to={`/edit/${post.id}`}>Edit</Link>
    </div>
  );
}

export default PostDetail;