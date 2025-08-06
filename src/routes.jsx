import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CreatePostPage from './pages/CreatePostPage';
import PostDetailPage from './pages/PostDetailPage';
import EditPostPage from './pages/EditPostPage';

const AppRoutes = () => (
  <Router>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/create" element={<CreatePostPage />} />
      <Route path="/post/:id" element={<PostDetailPage />} />
      <Route path="/edit/:id" element={<EditPostPage />} />
    </Routes>
  </Router>
);

export default AppRoutes;
