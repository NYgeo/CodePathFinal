import React from 'react';

const SortBar = ({ sortBy, onSortChange }) => (
  <div className="sort-bar">
    <label>Sort by: </label>
    <select value={sortBy} onChange={e => onSortChange(e.target.value)}>
      <option value="created_at">Newest</option>
      <option value="upvotes">Upvotes</option>
    </select>
  </div>
);

export default SortBar;
