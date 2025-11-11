import React, {useState, useEffect, useRef} from 'react';
import {Link, useLocation} from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);
    const navbarRef = useRef(null);
    const menuRef = useRef(null);
    const [kategoriData, setData] = useState([]);
    const [kategoriLoading, setLoading] = useState(true);
    const [kategoriError, setError] = useState(null);

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Handle scroll effect
    useEffect(() => {
        const navbar = navbarRef.current;
        let ticking = false;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const isScrolled = currentScrollY > 10;

            if (isScrolled !== scrolled) {
                setScrolled(isScrolled);
            }

            if (!ticking) {
                window.requestAnimationFrame(() => {
                    if (currentScrollY > lastScrollY && currentScrollY > 100) {
                        // Scrolling down
                        navbar.classList.remove('scrolling-up');
                        navbar.classList.add('scrolling-down');
                    } else {
                        // Scrolling up
                        navbar.classList.remove('scrolling-down');
                        navbar.classList.add('scrolling-up');
                    }

                    if (currentScrollY < 10) {
                        navbar.classList.remove('scrolling-up', 'scrolling-down');
                    }

                    setLastScrollY(currentScrollY);
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', handleScroll, {passive: true});
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY, scrolled]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('http://localhost:4444/api/kategori'); // Replace with your actual API endpoint
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const result = await response.json();

                console.log('Fetched data:', result);
                setData(result.data);
            } catch (error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const toggleMobileMenu = (e) => {
        e.stopPropagation();
        setIsOpen(!isOpen);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };

    return (
        <nav
            ref={navbarRef}
            className={`navbar ${scrolled ? 'scrolled' : ''}`}
        >
            <div className="navbar-container">
                <div className="logo">
                    <Link to="/" onClick={closeMenu} className="logo-container">
                        <img src="/images/smkn4.jpg" alt="Logo SMKN 4" className="navbar-logo"/>
                        <div>
                            <span>SMK</span> NEGERI 4 KOTA BOGOR
                        </div>
                    </Link>
                </div>

                <div className={`nav-links ${isOpen ? 'active' : ''}`} ref={menuRef}>
                    {kategoriData.map((item) => (
                        <Link
                            to="/"
                            key={item.id}
                            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
                            onClick={closeMenu}
                        >
                            {item.nama}
                        </Link>
                    ))}
                </div>

                <div className="mobile-menu-btn" onClick={toggleMobileMenu}>
                    <div className={`hamburger ${isOpen ? 'open' : ''}`}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
