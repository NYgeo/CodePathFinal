import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PostForm from '../components/PostForm';
import { supabase } from '../supabaseClient';
import './EditPostPage.css';

const EditPostPage = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchPost() {
      let { data, error } = await supabase
        .from('Posts')
        .select('*')
        .eq('id', id)
        .single();
      if (!error) setPost(data);
    }
    fetchPost();
  }, [id]);

  async function handleEditPost(data) {
    const { error } = await supabase.from('Posts').update({
      title: data.title,
      content: data.content,
      image_url: data.imageUrl,
    }).eq('id', id);
    if (!error) navigate(`/post/${id}`);
  }

  async function handleDeletePost() {
    const { error } = await supabase.from('Posts').delete().eq('id', id);
    if (!error) navigate('/');
  }

  return (
    <div className="forum-app">
      <header className="forum-header">
        <h1>Edit Post</h1>
      </header>
      <main className="forum-main">
        <section className="forum-detail">
          <div className="edit-post-container">
            {post && <PostForm onSubmit={handleEditPost} initialData={post} onCancel={() => navigate(`/post/${id}`)} />}
            <button
              onClick={handleDeletePost}
              style={{
                marginTop: '2rem',
                background: '#f87171',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                padding: '0.7em 1.7em',
                fontWeight: 'bold',
                fontSize: '1.1em',
                cursor: 'pointer',
                boxShadow: '0 2px 8px #f8717188',
              }}
            >
              Delete Post
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default EditPostPage;
