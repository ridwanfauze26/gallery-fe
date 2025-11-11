import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaArrowRight, FaMapMarkerAlt, FaClock, FaUser, FaNewspaper, FaPhone, FaEnvelope, FaPaperPlane } from 'react-icons/fa';
import '../styles/Home.css';

const Home = () => {
  // State untuk form kontak
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // Fungsi untuk menangani perubahan input
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // Fungsi untuk menangani submit form
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formData);
    alert('Pesan Anda telah terkirim! Terima kasih.');
    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  // Fungsi untuk menangani klik tombol
  const handleButtonClick = (e) => {
    const button = e.currentTarget;
    button.classList.add('active');
    
    // Hapus class active setelah animasi selesai
    setTimeout(() => {
      button.classList.remove('active');
    }, 200);
  };
  return (
    <div className="home" style={{ width: '100%', margin: 0, padding: 0 }}>
      {/* Hero Section */}
      <section className="hero" style={{ margin: 0, padding: 0 }}>
        {/* Decorative Elements */}
        <div className="decorative-shape circle-1"></div>
        <div className="decorative-shape circle-2"></div>
        <div className="decorative-shape circle-3"></div>
        <div className="decorative-shape circle-4"></div>
        <div className="decorative-shape circle-5"></div>
        
        <div className="decorative-shape square-1"></div>
        <div className="decorative-shape square-2"></div>
        
        <div className="decorative-shape triangle-1"></div>
        <div className="decorative-shape triangle-2"></div>
        
        <div className="decorative-shape line-1"></div>
        <div className="decorative-shape line-2"></div>
        <div className="decorative-shape line-3"></div>
        
        <div className="decorative-shape dot-1"></div>
        <div className="decorative-shape dot-2"></div>
        <div className="decorative-shape dot-3"></div>
        
        {/* Plus Signs */}
        <div className="plus-1"></div>
        <div className="plus-2"></div>
        <div className="plus-3"></div>
        
        {/* Hexagons */}
        <div className="hexagon hexagon-1"></div>
        <div className="hexagon hexagon-2"></div>
        
        {/* Wavy Lines */}
        <div className="wavy-line wavy-1"></div>
        <div className="wavy-line wavy-2"></div>
        
        {/* Zigzag Lines */}
        <div className="zigzag zigzag-1"></div>
        <div className="zigzag zigzag-2"></div>
        
        {/* Additional Decorative Elements */}
        <div className="decorative-shape circle-6"></div>
        <div className="decorative-shape circle-7"></div>
        <div className="decorative-shape square-3"></div>
        <div className="decorative-shape square-4"></div>
        <div className="decorative-shape triangle-3"></div>
        <div className="decorative-shape triangle-4"></div>
        <div className="decorative-shape line-4"></div>
        <div className="decorative-shape line-5"></div>
        <div className="decorative-shape dot-4"></div>
        <div className="decorative-shape dot-5"></div>
        <div className="plus-4"></div>
        <div className="plus-5"></div>
        <div className="hexagon hexagon-3"></div>
        <div className="hexagon hexagon-4"></div>
        <div className="wavy-line wavy-3"></div>
        <div className="wavy-line wavy-4"></div>
        <div className="zigzag zigzag-3"></div>
        <div className="zigzag zigzag-4"></div>
        
        {/* Additional Balanced Decorative Elements */}
        <div className="decorative-shape circle-8"></div>
        <div className="decorative-shape circle-9"></div>
        <div className="decorative-shape square-5"></div>
        <div className="decorative-shape square-6"></div>
        <div className="decorative-shape triangle-5"></div>
        <div className="decorative-shape triangle-6"></div>
        <div className="decorative-shape line-6"></div>
        <div className="decorative-shape line-7"></div>
        <div className="decorative-shape dot-6"></div>
        <div className="decorative-shape dot-7"></div>
        <div className="plus-6"></div>
        <div className="plus-7"></div>
        <div className="hexagon hexagon-5"></div>
        <div className="hexagon hexagon-6"></div>
        <div className="wavy-line wavy-5"></div>
        <div className="wavy-line wavy-6"></div>
        <div className="zigzag zigzag-5"></div>
        <div className="zigzag zigzag-6"></div>
        
        {/* Special Decorative Elements */}
        <div className="diamond diamond-1"></div>
        <div className="diamond diamond-2"></div>
        <div className="cross cross-1"></div>
        <div className="cross cross-2"></div>
        
        <div className="container">
          <div className="hero-content">
            <h1>Website Gallery <span>SMK Negeri 4 Kota Bogor</span></h1>
            <p>Selamat datang di galeri digital resmi SMK Negeri 4 Kota Bogor. Temukan momen-momen berharga, kegiatan belajar mengajar, dan prestasi siswa kami.</p>
            <div className="hero-cta">
              <Link to="/gallery" className="btn btn-primary" onClick={handleButtonClick}>Lihat Galeri</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Rujukan Section */}
      <section className="rujukan-section">
        <div className="container">
          <div className="section-title">
            <h2>Rujukan</h2>
          </div>
          <div className="rujukan-grid">
            <div className="rujukan-card">
              <div className="rujukan-icon">
                <i className="fas fa-book"></i>
              </div>
              <h3>Tentang</h3>
              <a href="/tentang" className="rujukan-link"></a>
            </div>
            
            <div className="rujukan-card">
              <div className="rujukan-icon">
                <i className="fas fa-chalkboard-teacher"></i>
              </div>
              <h3>Keunggulan</h3>
              <a href="/guru-staf" className="rujukan-link"></a>
            </div>
            
            <div className="rujukan-card">
              <div className="rujukan-icon">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <h3>Agenda</h3>
              <a href="/prestasi" className="rujukan-link"></a>
            </div>
            
            <div className="rujukan-card">
              <div className="rujukan-icon">
                <i className="fas fa-calendar-alt"></i>
              </div>
              <h3>Berita</h3>
              <a href="/kalender" className="rujukan-link"></a>
            </div>
          </div>
        </div>
      </section>

      {/* About School Section */}
      <section className="about-school">
        <div className="container">
          <div className="section-title">
            <h2>Tentang</h2>
            <h3>SMKN 4 Kota Bogor</h3>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p className="about-description">SMK Negeri 4 Kota Bogor adalah sekolah kejuruan terkemuka di Kota Bogor yang telah berdiri sejak 2009, berkomitmen menghasilkan lulusan kompeten dan siap kerja di dunia industri. Kami menyelenggarakan pendidikan berbasis kompetensi dengan fasilitas lengkap dan kurikulum yang selalu diperbarui sesuai kebutuhan industri terkini.</p>
              
              <div className="about-features">
                <div className="feature">
                  <div className="feature-icon">🏫</div>
                  <h3>Fasilitas Lengkap</h3>
                  <p>Ruang kelas nyaman, laboratorium, dan fasilitas pendukung lainnya untuk menunjang proses belajar mengajar.</p>
                </div>
                
                <div className="feature">
                  <div className="feature-icon">👨‍🏫</div>
                  <h3>Guru Berpengalaman</h3>
                  <p>Diajar oleh tenaga pendidik yang profesional dan berpengalaman di bidangnya masing-masing.</p>
                </div>
                
                <div className="feature">
                  <div className="feature-icon">🏆</div>
                  <h3>Prestasi Siswa</h3>
                  <p>Banyak prestasi yang telah diraih oleh siswa-siswi kami di berbagai kompetisi.</p>
                </div>

                <div className="feature">
                  <div className="feature-icon">🌐</div>
                  <h3>Kurikulum Modern</h3>
                  <p>Kurikulum berbasis industri yang selalu diperbarui sesuai perkembangan teknologi terkini.</p>
                </div>
              </div>
              
              <div className="text-center" style={{ marginTop: '2rem' }}>
                <Link to="/about" className="btn btn-secondary">Selengkapnya</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Keunggulan Kami</h2>
            <p>Beberapa keunggulan yang membuat kami berbeda dari yang lain</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">🏫</div>
              <h3>Lingkungan Belajar Nyaman</h3>
              <p>Ruang kelas yang nyaman dan fasilitas lengkap untuk mendukung proses belajar mengajar yang optimal.</p>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon">👨‍🏫</div>
              <h3>Pengajar Berkualitas</h3>
              <p>Diajar oleh tenaga pendidik yang profesional dan berpengalaman di bidangnya masing-masing.</p>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon">💻</div>
              <h3>Teknologi Terkini</h3>
              <p>Kurikulum berbasis industri dengan peralatan dan teknologi terbaru untuk mempersiapkan masa depan.</p>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon">🤝</div>
              <h3>Kemitraan Industri</h3>
              <p>Kerjasama dengan berbagai perusahaan ternama untuk peluang magang dan kerja bagi siswa.</p>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon">🌍</div>
              <h3>Berwawasan Global</h3>
              <p>Pembelajaran yang mengikuti perkembangan global dengan standar internasional.</p>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon">🎯</div>
              <h3>Prestasi Membanggakan</h3>
              <p>Banyak prestasi yang telah diraih baik di tingkat regional, nasional, maupun internasional.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Agenda Section */}
      <section className="home-agenda-section">
        <div className="container">
          <div className="section-header">
            <h2>Agenda Terdekat</h2>
            <Link to="/agenda" className="view-all">
              Lihat Semua <FaArrowRight className="arrow-icon" />
            </Link>
          </div>
          
          <div className="agenda-grid">
            {[
              {
                id: 1,
                title: 'Pembelajaran Tatap Muka',
                date: '25 Okt 2023',
                time: '07:30 - 14:00 WIB',
                location: 'SMKN 4 Bogor',
                type: 'academic'
              },
              {
                id: 2,
                title: 'Workshop Teknologi',
                date: '28 Okt 2023',
                time: '09:00 - 15:00 WIB',
                location: 'Aula Utama',
                type: 'workshop'
              },
              {
                id: 3,
                title: 'Bimbingan Karir',
                date: '30 Okt 2023',
                time: '08:00 - 12:00 WIB',
                location: 'Ruang Multimedia',
                type: 'career'
              }
            ].map((event) => (
              <div key={event.id} className="agenda-card">
                <div className="agenda-image">
                  <img src="/images/hero-bg.jpg" alt={event.title} />
                  <div className="agenda-date">
                    <span className="day">{event.date.split(' ')[0]}</span>
                    <span className="month">{event.date.split(' ')[1]} {event.date.split(' ')[2]}</span>
                  </div>
                </div>
                <div className="agenda-content">
                  <h3>{event.title}</h3>
                  <div className="agenda-meta">
                    <span className="agenda-time">
                      <FaClock /> {event.time}
                    </span>
                    <span className="agenda-location">
                      <FaMapMarkerAlt /> {event.location}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Berita Section */}
      <section className="news-section">
        <div className="container">
          <div className="section-header">
            <div className="section-header-content">
              <FaNewspaper className="section-icon" />
              <div>
                <h2>Berita Terkini</h2>
                <p className="section-subtitle">Informasi dan update terbaru seputar sekolah</p>
              </div>
            </div>
            <Link to="/news" className="view-all">
              Lihat Semua <FaArrowRight className="arrow-icon" />
            </Link>
          </div>
          
          <div className="news-grid">
            {[
              {
                id: 1,
                title: 'Prestasi Gemilang di Kompetisi Nasional',
                excerpt: 'Siswa SMKN 4 Bogor berhasil meraih juara 1 dalam kompetisi pemrograman tingkat nasional yang diselenggarakan di Jakarta.',
                date: '22 Oktober 2023',
                author: 'Admin',
                category: 'Prestasi',
                image: '/images/hero-bg.jpg'
              },
              {
                id: 2,
                title: 'Kerjasama dengan Industri Teknologi',
                excerpt: 'Sekolah menjalin kerjasama dengan perusahaan teknologi ternama untuk program magang siswa dan pengembangan kurikulum.',
                date: '20 Oktober 2023',
                author: 'Admin',
                category: 'Kerjasama',
                image: '/images/hero-bg.jpg'
              },
              {
                id: 3,
                title: 'Workshop Teknologi Terbaru',
                excerpt: 'Mengadakan workshop tentang teknologi AI dan Machine Learning untuk meningkatkan kompetensi siswa di bidang teknologi.',
                date: '18 Oktober 2023',
                author: 'Admin',
                category: 'Workshop',
                image: '/images/hero-bg.jpg'
              }
            ].map((news) => (
              <article key={news.id} className="news-card">
                <div className="news-image">
                  <img src={news.image} alt={news.title} />
                  <div className="news-category">{news.category}</div>
                </div>
                <div className="news-content">
                  <div className="news-meta">
                    <span className="news-date">
                      <FaCalendarAlt /> {news.date}
                    </span>
                    <span className="news-author">
                      <FaUser /> {news.author}
                    </span>
                  </div>
                  <h3>{news.title}</h3>
                  <p>{news.excerpt}</p>
                  <Link to={`/news/${news.id}`} className="read-more">
                    Baca Selengkapnya <FaArrowRight />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-wrapper">
            {/* Contact Form */}
            <div className="contact-form-container">
              <h2>Contact</h2>
              
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Nama"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="E-mail"
                      required
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Pesan"
                    rows="6"
                    required
                  />
                </div>
                
                <p className="form-note">*NB anda tidak perlu login untuk mengisi kritik dan saran</p>
                
                <button type="submit" className="btn-submit">
                  Kirim
                </button>
              </form>
            </div>

            {/* Contact Info & Map */}
            <div className="contact-info-container">
              <div className="contact-info-header">
                <h3>SMKN 4 Bogor</h3>
                <div className="contact-details">
                  <p><FaMapMarkerAlt /> Jl. Raya Tajur, Kp. Buntar RT.02/RW.08, Muarasari, Bogor 16810</p>
                  <p><FaPhone /> 0251-8242411</p>
                  <p><FaEnvelope /> info@smkn4bogor.sch.id</p>
                </div>
              </div>
              
              <div className="contact-map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.0445574374647!2d106.81987631477398!3d-6.640644695268154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69c8b16ee07ef5%3A0x14ab253dd267de49!2sSMK%20Negeri%204%20Bogor!5e0!3m2!1sid!2sid!4v1234567890123!5m2!1sid!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SMKN 4 Bogor Location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
