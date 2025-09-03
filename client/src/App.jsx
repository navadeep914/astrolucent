import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import SymptomAnalyzerPage from './pages/SymptomAnalyzerPage';
import PrescriptionPage from './pages/PrescriptionPage';
import WellnessDashboardPage from './pages/WellnessDashboardPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage'; // <-- THIS LINE IS NOW CORRECT

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/symptoms" element={<SymptomAnalyzerPage />} />
         <Route path="/upload" element={<PrescriptionPage />} /> 
          <Route path="/wellness" element={<WellnessDashboardPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;