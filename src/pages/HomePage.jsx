import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import SearchBar from '../components/SearchBar';
import SortBar from '../components/SortBar';
import './HomePage.css';

const HomePage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function fetchPosts() {
      setLoading(true);
      let { data, error } = await supabase
        .from('Posts')
        .select('id, title, created_at, image_url, upvotes')
        .order('created_at', { ascending: false });
      if (!error) setPosts(data || []);
      setLoading(false);
    }
    fetchPosts();
  }, []);

  const [sortBy, setSortBy] = useState('created_at');
  const filteredPosts = posts
    .filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sortBy === 'upvotes' ? (b.upvotes || 0) - (a.upvotes || 0) : new Date(b.created_at) - new Date(a.created_at));

  // Pastel color palette for post cards
  const pastelColors = [
    '#fbcfe8', '#a5b4fc', '#fef9c3', '#bbf7d0', '#fde68a', '#fca5a5', '#fdba74', '#fcd34d', '#c7d2fe', '#f9a8d4'
  ];

  return (
    <div className="forum-app home-page-container">
      <nav className="navbar home-page-navbar">
        <h1 className="home-page-title">Last Minute</h1>
        <div className="home-page-controls">
          <SearchBar value={search} onChange={setSearch} />
          <SortBar sortBy={sortBy} onSortChange={setSortBy} />
          <Link to="/create" className="new-post-btn">+ New Post</Link>
        </div>
      </nav>
      <main className="home-page-main">
        {loading ? <div>Loading...</div> : (
          <div className="post-list home-page-post-list">
            {filteredPosts.map((post, i) => (
              <Link
                key={post.id}
                to={`/post/${post.id}`}
                className="post-card home-page-post-card"
                style={{ background: pastelColors[i % pastelColors.length] }}
              >
                <h2 className="home-page-post-title">{post.title}</h2>
                {post.image_url && (
                  <img src={post.image_url} alt="Post visual" className="post-image home-page-post-image" />
                )}
                <div className="home-page-post-upvotes" style={{ color: '#a88fc7', fontWeight: 500, margin: '0.5em 0' }}>
                   Upvotes: {post.upvotes || 0}
                </div>
                <div className="post-meta home-page-post-meta">
                  <span>{post.created_at ? new Date(post.created_at).toLocaleString() : ''}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default HomePage;
