import React from 'react';

const SearchBar = ({ value, onChange }) => (
  <input
    className="search-bar"
    type="text"
    placeholder="Search posts by title..."
    value={value}
    onChange={e => onChange(e.target.value)}
  />
);

export default SearchBar;
