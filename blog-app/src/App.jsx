import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Create from "./pages/Create";
import PostDetail from "./pages/PostDetail";
import Edit from "./pages/Edit";

const initialPosts = [
  {
    id: 1,
    title: "Travel to Goa",
    content: "Goa is one of the best tourist places in India.",
    image: "https://tse4.mm.bing.net/th/id/OIP.D8Uu3PDclg2TQz4vN3NP8QHaFj?pid=Api&P=0&h=180"
  },
  {
    id: 2,
    title: "Learn React",
    content: "React is a powerful JavaScript library.",
    image: "https://ik.imagekit.io/laxaar/1686313855890ReactJS_2400x1200.png"
  },
  {
    id: 3,
    title: "Healthy Food",
    content: "Eating healthy keeps you fit.",
    image: "https://img.freepik.com/premium-photo/stock-image-buddha-bowl-filled-with-colorful-vegetables-grains-legumes-nutritious-plantbased-meal-generative-ai_184076-9151.jpg"
  },
  {
    id: 4,
    title: "Nature Love",
    content: "Nature gives peace and happiness.",
    image: "https://tse2.mm.bing.net/th/id/OIP.-g3I3zACwM9q5q8FSWcwqAHaE8?pid=Api&P=0&h=180"
  },
  {
    id: 5,
    title: "Tech Future",
    content: "AI is changing the world rapidly.",
    image: "https://tse2.mm.bing.net/th/id/OIP.-g3I3zACwM9q5q8FSWcwqAHaE8?pid=Api&P=0&h=180"
  }
];

function App() {
  const [posts, setPosts] = useState(initialPosts);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home posts={posts} />} />
        <Route path="/create" element={<Create setPosts={setPosts} />} />
        <Route path="/post/:id" element={<PostDetail posts={posts} />} />
        <Route path="/edit/:id" element={<Edit posts={posts} setPosts={setPosts} />} />
      </Routes>
    </Router>
  );
}

export default App;