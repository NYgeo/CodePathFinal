import React from 'react';


const PostDetail = ({ post, onUpvote, onEdit, onDelete }) => {
  if (!post) return <div className="post-detail-empty">Select a post to view details.</div>;

  return (
    <div className="post-detail">
      <h2>{post.title}</h2>
      <div className="post-meta">
        <span>{post.created_at ? new Date(post.created_at).toLocaleString() : ''}</span>
        <span>Upvotes: {post.upvotes || 0}</span>
        <button onClick={() => onUpvote(post.id)}>Upvote</button>
      </div>
      {post.image_url && <img src={post.image_url} alt="Post visual" className="post-image" />}
      <p>{post.content}</p>
      <div className="post-actions">
        <button onClick={() => onEdit(post.id)}>Edit</button>
        <button onClick={() => onDelete(post.id)}>Delete</button>
      </div>
    </div>
  );
};

export default PostDetail;
