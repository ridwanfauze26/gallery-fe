import React from 'react';
import { useLocation } from 'react-router-dom';
import '../styles/Gallery.css';

const Gallery = () => {
  const location = useLocation();
  const images = [
    { id: 1, url: 'https://picsum.photos/id/10/800/600', title: 'Kegiatan Belajar', category: 'akademik' },
    { id: 2, url: 'https://picsum.photos/id/11/800/600', title: 'Ekstrakurikuler', category: 'ekstra' },
    { id: 3, url: 'https://picsum.photos/id/12/800/600', title: 'Upacara Bendera', category: 'kegiatan' },
    { id: 4, url: 'https://picsum.photos/id/13/800/600', title: 'Praktek Lapangan', category: 'akademik' },
    { id: 5, url: 'https://picsum.photos/id/14/800/600', title: 'Pentas Seni', category: 'kegiatan' },
    { id: 6, url: 'https://picsum.photos/id/15/800/600', title: 'Olahraga', category: 'ekstra' },
  ];

  const [selectedImage, setSelectedImage] = React.useState(null);
  const [activeFilter, setActiveFilter] = React.useState('semua');

  const openModal = (image) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const filteredImages = activeFilter === 'semua' 
    ? images 
    : images.filter(img => img.category === activeFilter);

  return (
    <div className="gallery-page">
      <h1>Galeri Sekolah</h1>
      
      <div className="gallery-filters">
        <button 
          className={activeFilter === 'semua' ? 'active' : ''}
          onClick={() => setActiveFilter('semua')}
        >
          Semua
        </button>
        <button 
          className={activeFilter === 'akademik' ? 'active' : ''}
          onClick={() => setActiveFilter('akademik')}
        >
          Akademik
        </button>
        <button 
          className={activeFilter === 'ekstra' ? 'active' : ''}
          onClick={() => setActiveFilter('ekstra')}
        >
          Ekstrakurikuler
        </button>
        <button 
          className={activeFilter === 'kegiatan' ? 'active' : ''}
          onClick={() => setActiveFilter('kegiatan')}
        >
          Kegiatan
        </button>
      </div>

      <div className="gallery-grid">
        {filteredImages.map((image) => (
          <div key={image.id} className="gallery-item" onClick={() => openModal(image)}>
            <img 
              src={image.url} 
              alt={image.title}
              loading="lazy"
            />
            <div className="image-overlay">
              <h3>{image.title}</h3>
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div className="modal" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <span className="close" onClick={closeModal}>&times;</span>
            <img src={selectedImage.url} alt={selectedImage.title} />
            <div className="modal-info">
              <h2>{selectedImage.title}</h2>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
