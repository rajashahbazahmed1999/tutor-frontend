import './App.css'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import Tutors from './pages/Tutors'
import Blog from './pages/Blog'
import Login from './pages/Login'
import Contact from './pages/Contact'
import MyProfile from './pages/MyProfile'
import MySessions from './pages/MySessions'
import Verify from './pages/Verify'
import Session from './pages/Session'
import Dashboard from './pages/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'
import SignUp from './pages/Signup'
import Payment from './pages/Payment'
import LiveClasses from './pages/LiveClasses'
import ManageLiveClasses from './pages/ManageLiveClasses'

function App() {
  const location = useLocation();
  const hideSidebar = location.pathname === "/login" || location.pathname === "/signup";

  return (
    <main className="flex bg-theme-bg">
      {!hideSidebar && <Sidebar />}
      <div className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/tutors" element={<Tutors />} />
            <Route path="/tutors/:subject" element={<Tutors />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/my-profile" element={<ProtectedRoute><MyProfile /></ProtectedRoute>} />
            <Route path="/my-sessions" element={<ProtectedRoute><MySessions /></ProtectedRoute>} />
            <Route path="/verify" element={<ProtectedRoute><Verify /></ProtectedRoute>} />
            <Route path="/session/:tutId" element={<Session />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/live-classes" element={<ProtectedRoute><LiveClasses /></ProtectedRoute>} />
            <Route path="/manage-live-classes" element={<ProtectedRoute><ManageLiveClasses /></ProtectedRoute>} />
          </Routes>
        </AnimatePresence>
      </div>
    </main>
  )
}

export default App