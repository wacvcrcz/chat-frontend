import { useState } from 'react';
import Login from './pages/Login';
import ChatDashboard from './pages/ChatDashboard';
import VideoCall from './pages/VideoCall';
import UserProfile from './pages/UserProfile';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentPage('chat');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('login');
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <Login onLogin={handleLogin} isDarkMode={isDarkMode} onToggleDarkMode={toggleDarkMode} />;
      case 'chat':
        return <ChatDashboard onNavigate={setCurrentPage} onLogout={handleLogout} isDarkMode={isDarkMode} onToggleDarkMode={toggleDarkMode} />;
      case 'video':
        return <VideoCall onNavigate={setCurrentPage} onLogout={handleLogout} />;
      case 'profile':
        return <UserProfile onNavigate={setCurrentPage} onLogout={handleLogout} />;
      default:
        return <Login onLogin={handleLogin} isDarkMode={isDarkMode} onToggleDarkMode={toggleDarkMode} />;
    }
  };

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      {renderPage()}
    </div>
  );
}

export default App;