import React, { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
  Navigate,
} from 'react-router-dom';
import UserHomePage from './pages/UserHomePage';
import Sidebar from './components/Sidebar';

// Placeholder About page
function About() {
  return (
    <div style={{ padding: 40 }}>
      <h2 style={{ color: '#333', marginBottom: 20 }}>About Page</h2>
      <p style={{ color: '#666', lineHeight: 1.6 }}>
        Halo
      </p>
    </div>
  );
}

// Placeholder Services page  
function Services() {
  return (
    <div style={{ padding: 40 }}>
      <h2 style={{ color: '#333', marginBottom: 20 }}>Services Page</h2>
      <p style={{ color: '#666', lineHeight: 1.6 }}>
       Halo
      </p>
    </div>
  );
}

// Enhanced Layout component with proper sidebar spacing
function SidebarLayout() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div 
      style={{ 
        display: 'flex', 
        minHeight: '100vh',
        position: 'relative',
        backgroundColor: '#f8f9fa'
      }}
    >
      <Sidebar onExpandChange={setIsExpanded} />
      <main style={{ 
        flexGrow: 1, 
        marginLeft: isExpanded ? '300px' : '100px', // Dynamic margin based on sidebar state
        minHeight: '100vh',
        transition: 'margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1)', // Match sidebar transition
        backgroundColor: 'white',
        boxShadow: isExpanded ? '-2px 0 8px rgba(0,0,0,0.1)' : 'none', // Subtle shadow when expanded
        position: 'relative',
        zIndex: 1
      }}>
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Layout route */}
        <Route path="/" element={<SidebarLayout />}>
          {/* Redirect / to /home */}
          <Route index element={<Navigate to="/home" replace />} />
          
          {/* Route for Home page at /home */}
          <Route path="home" element={<UserHomePage />} />
          {/* Other pages */}
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          {/* Catch-all 404 */}
          <Route 
            path="*" 
            element={
              <div style={{ 
                padding: 40, 
                textAlign: 'center',
                color: '#666' 
              }}>
                <h2>Page Not Found</h2>
                <p>The page you're looking for doesn't exist.</p>
              </div>
            } 
          />
        </Route>
      </Routes>
    </Router>
  );
}