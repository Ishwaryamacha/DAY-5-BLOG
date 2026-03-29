import React from "react";
import { Link } from "react-router-dom";

function Home({ posts }) {
  return (
    <div className="container">
      <h1 className="title">✨ Latest Blogs</h1>

      <div className="grid">
        {posts.map(post => (
          <div key={post.id} className="card">
            <img src={post.image} alt="" />
            <h2>{post.title}</h2>
            <p>{post.content.substring(0, 50)}...</p>
            <Link to={`/post/${post.id}`} className="btn">Read More</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;