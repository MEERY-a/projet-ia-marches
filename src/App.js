import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import UploadDocuments from './pages/UploadDocuments';
import Extraction from './pages/Extraction';
import Validation from './pages/Validation';
import Generation from './pages/Generation';
import './index.css';

function App() {
  return (
    <Router>
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        <Sidebar />
        <div style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/upload" element={<UploadDocuments />} />
            <Route path="/extraction" element={<Extraction />} />
            <Route path="/validation" element={<Validation />} />
            <Route path="/generation" element={<Generation />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;