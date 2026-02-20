import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import FindContractorsPage from './pages/FindContractorsPage';
import { PostProjectPage } from './pages/PostProjectPage';
import ContractorProfilePage from './pages/ContractorProfilePage';
import './styles/global.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/contractors" element={<FindContractorsPage />} />
          <Route path="/contractor/:id" element={<ContractorProfilePage />} />
          <Route path="/post-project" element={<PostProjectPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;