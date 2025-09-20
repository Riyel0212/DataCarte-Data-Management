import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  const containerStyles = {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  };

  const headerStyles = {
    background: 'white',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    padding: '16px 0'
  };

  const headerContentStyles = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const logoStyles = {
    fontSize: '24px',
    fontWeight: '700',
    color: '#667eea'
  };

  const userInfoStyles = {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  };

  const userNameStyles = {
    color: '#374151',
    fontWeight: '500'
  };

  const logoutButtonStyles = {
    background: '#dc2626',
    color: 'white',
    padding: '8px 16px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'background-color 0.2s'
  };

  const logoutButtonHoverStyles = {
    background: '#b91c1c'
  };

  const contentStyles = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px'
  };

  const welcomeCardStyles = {
    background: 'white',
    borderRadius: '12px',
    padding: '32px',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    marginBottom: '32px'
  };

  const welcomeTitleStyles = {
    fontSize: '32px',
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: '8px'
  };

  const welcomeSubtitleStyles = {
    fontSize: '18px',
    color: '#6b7280',
    marginBottom: '24px'
  };

  const userDetailsStyles = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '24px',
    marginTop: '24px'
  };

  const detailItemStyles = {
    background: '#f9fafb',
    padding: '20px',
    borderRadius: '8px',
    border: '1px solid #e5e7eb'
  };

  const detailLabelStyles = {
    fontSize: '14px',
    fontWeight: '500',
    color: '#6b7280',
    marginBottom: '4px'
  };

  const detailValueStyles = {
    fontSize: '16px',
    fontWeight: '600',
    color: '#1f2937'
  };

  const statsGridStyles = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '24px'
  };

  const statCardStyles = {
    background: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
  };

  const statTitleStyles = {
    fontSize: '18px',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '16px'
  };

  const statContentStyles = {
    color: '#6b7280',
    lineHeight: '1.6'
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div style={containerStyles}>
      <header style={headerStyles}>
        <div style={headerContentStyles}>
          <div style={logoStyles}>MyApp</div>
          <div style={userInfoStyles}>
            <span style={userNameStyles}>
              {user?.firstName} {user?.lastName}
            </span>
            <button
              onClick={handleLogout}
              style={logoutButtonStyles}
              onMouseEnter={(e) => Object.assign(e.target.style, logoutButtonHoverStyles)}
              onMouseLeave={(e) => Object.assign(e.target.style, logoutButtonStyles)}
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main style={contentStyles}>
        <div style={welcomeCardStyles}>
          <h1 style={welcomeTitleStyles}>
            Welcome back, {user?.firstName}!
          </h1>
          <p style={welcomeSubtitleStyles}>
            You're successfully logged in to your dashboard.
          </p>

          <div style={userDetailsStyles}>
            <div style={detailItemStyles}>
              <div style={detailLabelStyles}>Full Name</div>
              <div style={detailValueStyles}>
                {user?.firstName} {user?.lastName}
              </div>
            </div>

            <div style={detailItemStyles}>
              <div style={detailLabelStyles}>Username</div>
              <div style={detailValueStyles}>{user?.username}</div>
            </div>

            <div style={detailItemStyles}>
              <div style={detailLabelStyles}>Email</div>
              <div style={detailValueStyles}>{user?.email}</div>
            </div>

            <div style={detailItemStyles}>
              <div style={detailLabelStyles}>Member Since</div>
              <div style={detailValueStyles}>
                {user?.createdAt ? formatDate(user.createdAt) : 'N/A'}
              </div>
            </div>
          </div>
        </div>

        <div style={statsGridStyles}>
          <div style={statCardStyles}>
            <h3 style={statTitleStyles}>Account Status</h3>
            <div style={statContentStyles}>
              Your account is active and all systems are functioning normally. 
              You have full access to all features and services.
            </div>
          </div>

          <div style={statCardStyles}>
            <h3 style={statTitleStyles}>Security</h3>
            <div style={statContentStyles}>
              Your account is protected with JWT authentication. For enhanced security,
              consider enabling two-factor authentication in your settings.
            </div>
          </div>

          <div style={statCardStyles}>
            <h3 style={statTitleStyles}>Getting Started</h3>
            <div style={statContentStyles}>
              Welcome to your new account! Explore the platform and don't hesitate 
              to reach out if you need any assistance or have questions.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;