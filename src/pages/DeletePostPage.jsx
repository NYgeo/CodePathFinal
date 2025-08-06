import React from 'react';
import { supabase } from '../supabaseClient';

const DeletePostPage = ({ postId, onPostDeleted, onCancel }) => {
  async function handleDelete() {
    const { error } = await supabase.from('Posts').delete().eq('id', postId);
    if (!error && onPostDeleted) {
      onPostDeleted();
    }
  }

  return (
    <div style={{ textAlign: 'center', padding: '2em' }}>
      <h2>Are you sure you want to delete this post?</h2>
      <button onClick={handleDelete} style={{ marginRight: '1em', background: '#f87171', color: '#fff', border: 'none', borderRadius: '8px', padding: '0.5em 1.5em' }}>Delete</button>
      <button onClick={onCancel} style={{ background: '#a5b4fc', color: '#fff', border: 'none', borderRadius: '8px', padding: '0.5em 1.5em' }}>Cancel</button>
    </div>
  );
};

export default DeletePostPage;
