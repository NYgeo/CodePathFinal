
import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import PostList from './components/PostList';
import PostDetail from './components/PostDetail';
import CreatePostPage from './pages/CreatePostPage';
import EditPostPage from './pages/EditPostPage';
import DeletePostPage from './pages/DeletePostPage';
import SearchBar from './components/SearchBar';
import SortBar from './components/SortBar';
import './App.css';

// getInitialPosts removed; now using Supabase

function App() {
  const [posts, setPosts] = useState([]);
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [page, setPage] = useState('home'); // 'home', 'create', 'edit', 'delete'
  const [editPostId, setEditPostId] = useState(null);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('created_at');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    setLoading(true);
    let { data, error } = await supabase
      .from('Posts')
      .select('*')
      .order(sortBy === 'upvotes' ? 'upvotes' : 'created_at', { ascending: false });
    if (!error) setPosts(data || []);
    setLoading(false);
  }


  // Page navigation handlers
  function goHome() {
    setPage('home');
    setEditPostId(null);
  }
  function goCreate() {
    setPage('create');
    setEditPostId(null);
  }
  function goEdit(id) {
    setEditPostId(id);
    setPage('edit');
  }
  function goDelete(id) {
    setEditPostId(id);
    setPage('delete');
  }

  async function handleUpvote(id) {
    const post = posts.find(p => p.id === id);
    const { error } = await supabase.from('Posts').update({ upvotes: (post.upvotes || 0) + 1 }).eq('id', id);
    if (!error) await fetchPosts();
  }





  const filteredPosts = posts
    .filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sortBy === 'upvotes' ? (b.upvotes || 0) - (a.upvotes || 0) : new Date(b.created_at) - new Date(a.created_at));

  const selectedPost = posts.find(p => p.id === selectedPostId);

  return (
    <div className="forum-app">
      <header className="forum-header">
        <h1>Cozy Forum</h1>
        <button className="new-post-btn" onClick={goCreate}>+ New Post</button>
      </header>
      <div className="forum-controls">
        <SearchBar value={search} onChange={setSearch} />
        <SortBar sortBy={sortBy} onSortChange={setSortBy} />
      </div>
      <main className="forum-main">
        <section className="forum-feed">
          {loading ? <div>Loading...</div> : <PostList posts={filteredPosts} onSelectPost={setSelectedPostId} />}
        </section>
        <section className="forum-detail">
          {page === 'create' && (
            <CreatePostPage onPostCreated={() => { fetchPosts(); goHome(); }} onCancel={goHome} />
          )}
          {page === 'edit' && editPostId && (
            <EditPostPage post={posts.find(p => p.id === editPostId)} onPostEdited={() => { fetchPosts(); goHome(); }} onCancel={goHome} />
          )}
          {page === 'delete' && editPostId && (
            <DeletePostPage postId={editPostId} onPostDeleted={() => { fetchPosts(); goHome(); setSelectedPostId(null); }} onCancel={goHome} />
          )}
          {page === 'home' && (
            <PostDetail
              post={selectedPost}
              onUpvote={handleUpvote}
              onEdit={goEdit}
              onDelete={goDelete}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
