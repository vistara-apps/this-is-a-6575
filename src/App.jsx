import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import Navbar from './components/Navbar'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import PitchSubmission from './pages/PitchSubmission'
import InvestorFeed from './pages/InvestorFeed'
import VerificationPage from './pages/VerificationPage'
import ProfilePage from './pages/ProfilePage'

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-bg">
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/pitch/submit" element={<PitchSubmission />} />
          <Route path="/investor/feed" element={<InvestorFeed />} />
          <Route path="/verification" element={<VerificationPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </div>
    </AuthProvider>
  )
}

export default App