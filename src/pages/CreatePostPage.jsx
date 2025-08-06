import React from 'react';
import { useNavigate } from 'react-router-dom';
import PostForm from '../components/PostForm';
import { supabase } from '../supabaseClient';

const CreatePostPage = () => {
  const navigate = useNavigate();
  async function handleCreatePost(data) {
    const payload = {
      title: data.title,
      content: data.content,
      image_url: data.imageUrl,
      upvotes: 0,
    };
    const { error } = await supabase.from('Posts').insert([payload]);
    if (!error) navigate('/');
  }

  return (
    <div className="forum-app">
      <header className="forum-header">
        <h1>New Post</h1>
      </header>
      <main className="forum-main">
        <section className="forum-detail">
          <PostForm onSubmit={handleCreatePost} onCancel={() => navigate('/')} />
        </section>
      </main>
    </div>
  );
};

export default CreatePostPage;
