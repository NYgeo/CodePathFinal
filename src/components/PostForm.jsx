import React from 'react';


const PostForm = ({ onSubmit, initialData, onCancel }) => {
  const [title, setTitle] = React.useState(initialData?.title || '');
  const [content, setContent] = React.useState(initialData?.content || '');
  // Use image_url for Supabase compatibility
  const [imageUrl, setImageUrl] = React.useState(initialData?.image_url || '');

  return (
    <form className="post-form" onSubmit={e => { e.preventDefault(); onSubmit({ title, content, imageUrl }); }}>
      <div className="post-form-section post-form-title-section">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
          className="post-form-title"
        />
      </div>
      <div className="post-form-section post-form-description-section">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={content}
          onChange={e => setContent(e.target.value)}
          required
          className="post-form-description"
          style={{ minHeight: '180px', fontSize: '1.1em' }}
        />
      </div>
      <div className="post-form-section post-form-image-section">
        <label htmlFor="imageUrl">Image URL</label>
        <input
          id="imageUrl"
          type="text"
          value={imageUrl}
          onChange={e => setImageUrl(e.target.value)}
          className="post-form-image-url"
        />
      </div>
      <div className="form-actions">
        <button type="submit">{initialData ? 'Update' : 'Create'} Post</button>
        {onCancel && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
};

export default PostForm;
