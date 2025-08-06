import React from 'react';


const PostList = ({ posts, onSelectPost }) => (
  <div className="post-list">
    {posts.map(post => (
      <div key={post.id} className="post-card" onClick={() => onSelectPost(post.id)}>
        <h2>{post.title}</h2>
        {post.image_url && (
          <img src={post.image_url} alt="Post visual" className="post-image" style={{ maxWidth: '100px', borderRadius: '8px', margin: '0.5em 0' }} />
        )}
        <div className="post-meta">
          <span>{post.created_at ? new Date(post.created_at).toLocaleString() : ''}</span>
          <span>Upvotes: {post.upvotes || 0}</span>
        </div>
      </div>
    ))}
  </div>
);

export default PostList;
