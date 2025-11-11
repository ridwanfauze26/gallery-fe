import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import TopBar from './components/TopBar';
import './App.css';
import './styles/Navbar.css';
import './styles/TopBar.css';

// Import your pages here
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Contact from './pages/Contact';
import Agenda from './pages/Agenda';

function App() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    // Simulate API call to fetch images
    const fetchImages = async () => {
      try {
        // Replace with your Laravel API endpoint
        // const response = await fetch('/api/gallery');
        // const data = await response.json();
        
        // Mock data for now
        const mockData = [
          { id: 1, url: 'https://picsum.photos/id/10/800/600', title: 'Nature 1', description: 'Beautiful nature landscape' },
          { id: 2, url: 'https://picsum.photos/id/11/800/600', title: 'Nature 2', description: 'Scenic mountain view' },
          { id: 3, url: 'https://picsum.photos/id/12/800/600', title: 'Nature 3', description: 'Peaceful lake' },
          { id: 4, url: 'https://picsum.photos/id/13/800/600', title: 'Nature 4', description: 'Forest path' },
          { id: 5, url: 'https://picsum.photos/id/14/800/600', title: 'Nature 5', description: 'Ocean waves' },
          { id: 6, url: 'https://picsum.photos/id/15/800/600', title: 'Nature 6', description: 'Mountain peak' },
        ];
        
        setImages(mockData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching images:', error);
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
  };
  if (loading) {
    return <div className="loading">Loading gallery...</div>;
  }

  return (
    <Router>
      <div className="App" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <TopBar />
        <Navbar />
        <main style={{ flex: 1, width: '100%', margin: 0, padding: 0 }}>
          <Routes>
            <Route 
              path="/" 
              element={
                <Home 
                  images={images} 
                  loading={loading} 
                  onImageClick={openModal} 
                />
              } 
            />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/agenda" element={<Agenda />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        {selectedImage && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <img 
                src={selectedImage.url} 
                alt={selectedImage.title} 
                className="modal-image"
              />
              <div className="modal-info">
                <h3>{selectedImage.title}</h3>
                <p>{selectedImage.description}</p>
              </div>
              <button className="close-button" onClick={closeModal}>
                &times;
              </button>
            </div>
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;
