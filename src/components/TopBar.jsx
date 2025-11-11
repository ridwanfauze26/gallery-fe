import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faEnvelope, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';
import { faFacebookF, faTwitter, faInstagram, faYoutube } from '@fortawesome/free-brands-svg-icons';
import '../styles/TopBar.css';

const TopBar = () => {
  return (
    <div className="top-bar">
      <div className="top-bar-container">
        <div className="top-bar-info">
          <span className="info-text">
            <FontAwesomeIcon icon={faPhone} style={{ color: 'white', fontSize: '1em', marginRight: '5px' }} />
            <a href="tel:02518321374" className="info-link">(0251) 8321374</a>
          </span>
          <span className="info-text">
            <FontAwesomeIcon icon={faEnvelope} style={{ color: 'white', fontSize: '1em', marginRight: '5px' }} />
            <a href="mailto:info@smkn4-bogor.sch.id" className="info-link">info@smkn4-bogor.sch.id</a>
          </span>
          <span className="info-text">
            <FontAwesomeIcon icon={faMapMarkerAlt} style={{ color: 'white', fontSize: '1em', marginRight: '5px' }} />
            <span>Jl. Raya Tajur No. 35, Bogor</span>
          </span>
        </div>
        <div className="top-bar-social">
          <a href="#" className="social-icon" aria-label="Facebook">
            <FontAwesomeIcon icon={faFacebookF} />
          </a>
          <a href="#" className="social-icon" aria-label="Twitter">
            <FontAwesomeIcon icon={faTwitter} />
          </a>
          <a href="#" className="social-icon" aria-label="Instagram">
            <FontAwesomeIcon icon={faInstagram} />
          </a>
          <a href="#" className="social-icon" aria-label="YouTube">
            <FontAwesomeIcon icon={faYoutube} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
