import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import MeshBackground from './components/common/MeshBackground'
import HomePage from './pages/HomePage'
import VerifyPage from './pages/VerifyPage'
import BrowsePage from './pages/BrowsePage'
import HeatmapPage from './pages/HeatmapPage'
import LeaderboardPage from './pages/LeaderboardPage'
import AboutPage from './pages/AboutPage'

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col relative">
        <MeshBackground />
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/verify" element={<VerifyPage />} />
            <Route path="/browse" element={<BrowsePage />} />
            <Route path="/heatmap" element={<HeatmapPage />} />
            <Route path="/leaderboard" element={<LeaderboardPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>
        <Footer />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#1E293B',
              color: '#F8FAFC',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '12px',
              fontFamily: 'Inter, sans-serif',
            },
          }}
        />
      </div>
    </Router>
  )
}
