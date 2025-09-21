import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import Cookies from 'js-cookie';

const Navbar = () => {
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Roadmap', path: '/roadmap' },
    { name: 'Chatbot', path: '/chatbot' },
    { name: 'Contact', path: '/contact' },
    { name: 'About', path: '/about' },
  ];

  const [open, setOpen] = React.useState(false);
  const { user, setUser, showUserLogin, setShowUserLogin, navigate } = useAppContext();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const logout = async () => {
    setUser(null);
    Cookies.remove('user');
    navigate('/');
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-4 md:px-16 lg:px-24 xl:px-32 flex items-center justify-between ${
        isScrolled
          ? 'bg-white/80 shadow-md text-gray-700 backdrop-blur-lg py-3 md:py-4'
          : 'bg-indigo-500 py-4 md:py-6 text-white'
      }`}
    >
      <NavLink to="/" className="flex items-center gap-2">
        <h1 className={`h-9 ${isScrolled ? 'invert opacity-80' : ''}`}>CareerGuru</h1>
      </NavLink>

      <div className="hidden md:flex items-center gap-4 lg:gap-8">
        {navLinks.map((link, i) => (
          <NavLink
            key={i}
            to={link.path}
            onClick={() => setOpen(false)}
            className={`group flex flex-col gap-0.5 ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}
          >
            {link.name}
            <div
              className={`${
                isScrolled ? 'bg-gray-700' : 'bg-white'
              } h-0.5 w-0 group-hover:w-full transition-all duration-300`}
            />
          </NavLink>
        ))}
        <button
          className={`border px-4 py-1 text-sm font-light rounded-full cursor-pointer ${
            isScrolled ? 'text-black' : 'text-white'
          } transition-all`}
        >
          About Us
        </button>
      </div>

      {!user ? (
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => {
              setOpen(false);
              setShowUserLogin(true);
            }}
            className={`cursor-pointer px-8 py-2.5 rounded-full ml-4 transition-all duration-500 ${
              isScrolled ? 'text-white bg-black' : 'bg-white text-black'
            }`}
          >
            Login
          </button>
        </div>
      ) : (
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={logout}
            className={`cursor-pointer px-8 py-2.5 rounded-full ml-4 transition-all duration-500 ${
              isScrolled ? 'text-white bg-black' : 'bg-white text-black'
            }`}
          >
            Logout
          </button>
        </div>
      )}

      <div className="flex items-center gap-3 md:hidden">
        <svg
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`h-6 w-6 cursor-pointer ${isScrolled ? 'invert' : ''}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="18" x2="20" y2="18" />
        </svg>
      </div>

      <div
        className={`fixed top-0 left-0 w-full h-screen bg-white text-base flex flex-col md:hidden items-center justify-center gap-6 font-medium text-gray-800 transition-all duration-500 ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <button className="absolute top-4 right-4" onClick={() => setIsMenuOpen(false)}>
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {navLinks.map((link, i) => (
          <NavLink key={i} to={link.path} onClick={() => setIsMenuOpen(false)}>
            {link.name}
          </NavLink>
        ))}

        <button className="border px-4 py-1 text-sm font-light rounded-full cursor-pointer transition-all">
          About Us
        </button>
        {!user ? (
          <button
            onClick={() => {
              setOpen(false);
              setShowUserLogin(true);
            }}
            className="bg-black text-white px-8 py-2.5 rounded-full transition-all duration-500 cursor-pointer"
          >
            Login
          </button>
        ) : (
          <button
            onClick={logout}
            className="bg-black text-white px-8 py-2.5 rounded-full transition-all duration-500 cursor-pointer"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
