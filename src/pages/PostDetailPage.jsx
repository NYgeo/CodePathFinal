import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import './PostDetailPage.css';

const PostDetailPage = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchPost() {
      setLoading(true);
      let { data, error } = await supabase
        .from('Posts')
        .select('*')
        .eq('id', id)
        .single();
      if (!error) setPost(data);
      setLoading(false);
    }
    fetchPost();
  }, [id]);

  async function handleUpvote() {
    const { error } = await supabase.from('Posts').update({ upvotes: (post.upvotes || 0) + 1 }).eq('id', id);
    if (!error) setPost({ ...post, upvotes: (post.upvotes || 0) + 1 });
  }

  return (
    <div className="forum-app">
      <header className="forum-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/" className="new-post-btn">Back</Link>
          <Link to={`/edit/${id}`} className="new-post-btn">Edit</Link>
        </div>
        <h1>Post Details</h1>
      </header>
      <main className="forum-main">
        <section className="forum-detail">
          {loading ? <div>Loading...</div> : post && (
            <div className="post-detail post-detail-page-card">
              <div className="post-detail-title">{post.title}</div>
              <div className="post-detail-description">{post.content}</div>
              {post.image_url && <img src={post.image_url} alt="Post visual" className="post-image post-detail-page-image" />}
              <div className="post-detail-upvotes">
                Upvotes: {post.upvotes || 0}
                <button className="post-detail-upvote-btn" onClick={handleUpvote}>Upvote</button>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default PostDetailPage;
