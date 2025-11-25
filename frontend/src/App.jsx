// frontend/src/App.jsx
import { useState } from 'react';
import DesktopNavbar from './components/navbar/DesktopNavbar';
import BottomNavbar from './components/navbar/BottomNavbar'; // CHANGED: MobileNavbar -> BottomNavbar
import HomePage from './pages/HomePage';
import MenPage from './pages/MenPage';
import WomenPage from './pages/WomenPage';
import FavoritesPage from './pages/FavoritesPage';
import ProfilePage from './pages/ProfilePage';
import DetailPage from './pages/DetailPage';
import SplashScreen from './pages/SplashScreen';
import './App.css';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedClothingId, setSelectedClothingId] = useState(null);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'detail'

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  const handleNavigation = (page) => {
    setCurrentPage(page);
    setViewMode('list');
    setSelectedClothingId(null);
  };

  const handleClothingClick = (clothingId) => {
    setSelectedClothingId(clothingId);
    setViewMode('detail');
  };

  const handleBackFromDetail = () => {
    setViewMode('list');
    setSelectedClothingId(null);
  };

  // Handle deep linking for shared items
  useState(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const clothingId = urlParams.get('clothingId');
    if (clothingId) {
      setSelectedClothingId(clothingId);
      setViewMode('detail');
      // Clean URL
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  // Render detail page
  if (viewMode === 'detail' && selectedClothingId) {
    return (
      <div className="min-h-screen bg-gray-50">
        <DetailPage 
          clothingId={selectedClothingId}
          onBack={handleBackFromDetail}
        />
      </div>
    );
  }

  // Render list pages with navigation
  return (
    <div className="min-h-screen bg-gray-50">
      <DesktopNavbar 
        currentPage={currentPage}
        onNavigate={handleNavigation}
      />

      <main className="min-h-screen">
        {currentPage === 'home' && (
          <HomePage onClothingClick={handleClothingClick} />
        )}
        {currentPage === 'men' && (
          <MenPage onClothingClick={handleClothingClick} />
        )}
        {currentPage === 'women' && (
          <WomenPage onClothingClick={handleClothingClick} />
        )}
        {currentPage === 'favorites' && (
          <FavoritesPage onClothingClick={handleClothingClick} />
        )}
        {currentPage === 'profile' && (
          <ProfilePage />
        )}
      </main>

      <BottomNavbar 
        currentPage={currentPage}
        onNavigate={handleNavigation}
      />
    </div>
  );
}

export default App;