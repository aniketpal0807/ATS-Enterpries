import { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/Ats.png'


// Inline SVG components for a self-contained example
const MenuIcon = () => (
  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
  </svg>
);

const CloseIcon = () => (
  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
  </svg>
);

// Placeholder image URL
;

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (isProductsOpen) {
      setIsProductsOpen(false);
    }
  };

  // const toggleProducts = (e) => {
  //   // e.preventDefault();
  //   setIsProductsOpen(!isProductsOpen);
  //   if (isMenuOpen) {
  //     setIsMenuOpen(false);
  //   }
  // };

  const handleMouseEnter = () => {
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
    setIsProductsOpen(true);
  };

  const handleMouseLeave = () => {
    setIsProductsOpen(false);
  };

  return (
    <>
      <header className="bg-gray-300 shadow-lg sticky top-0 z-50">
        <nav className="container mx-auto px-6 flex items-center justify-between">
          {/* Logo/Company Name */}
          <div className="text-2xl font-bold text-gray-800">
            <Link to="/">
              <img className="logo" src={logo} alt="Company Logo" />
            </Link>
          </div>
          
          {/* Navigation Links (for desktop) */}
          <ul className="hidden md:flex space-x-8">
            <li>
              <Link to="/" className="text-xl text-gray-600 header-link transition duration-300">
                Home
              </Link>
            </li>
            <li>
              <Link to="/aboutats"  className="text-xl text-gray-600 header-link transition duration-300">
                Company
              </Link>
            </li>
            <li id="products-container">
              <Link
                id="products-link"
                onMouseEnter={handleMouseEnter} 
                
                className="text-xl text-gray-600 header-link transition transition-colors duration-300"
              >
                Products
              </Link>
            </li>
            <li>
              <Link to="#contact" className="text-xl text-gray-600 header-link transition duration-300">
                Contact Us
              </Link>
            </li>
          </ul>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-gray-600 hover:text-gray-900 transition-colors">
              <MenuIcon className="w-6 h-6" />
            </button>
          </div>
        </nav>
        
        {/* Mobile Menu Sidebar */}
        <aside
          id="menu-sidebar"
          className={`menusidebar fixed top-0 right-0 w-60 h-[450px] bg-white shadow-xl rounded-bl-3xl z-20 transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="p-8">
            <ul className="space-y-4 text-lg">
              <li className="flex items-center justify-between gap-5 border-b border-gray-200 pb-2">
                <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors">
                  Home
                </Link>
                <button id="c-btn" onClick={toggleMenu} className="text-gray-500 hover:text-gray-900 transition-colors">
                  <CloseIcon className="w-6 h-6" />
                </button>
              </li>
              <li className="border-b border-gray-200 pb-2">
                <Link to="/aboutats" className="text-gray-700 hover:text-blue-600 transition-colors">
                  Company
                </Link>
              </li>
              <li className="border-b border-gray-200 pb-2">
                <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors" onMouseEnter={handleMouseEnter}>
                  Products
                </a>
              </li>
              <li className="border-b border-gray-200 pb-2">
                <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </aside>
        
        {/* Products Sidebar */}
        <aside
          id="product-sidebar" onMouseLeave={handleMouseLeave}
          className={`sidebar fixed top-18.5 right-0 w-80 h-[450px] bg-white rounded-bl-3xl shadow-xl z-20 transform transition-transform duration-300 ease-in-out ${isProductsOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Our Products</h2>
              <button id="close-btn" onClick={() => setIsProductsOpen(false)} className="text-gray-500 hover:text-gray-900 transition-colors">
                <CloseIcon className="w-6 h-6" />
              </button>
            </div>
            <ul className="space-y-4 text-lg">
              <li className="border-b border-gray-200 pb-2">
                <Link to="/tileadhesive" className="text-gray-700 hover:text-blue-600 transition-colors">
                  Tile Adhesive
                </Link>
              </li>
              <li className="border-b border-gray-200 pb-2">
                <Link to="/notfound" className="text-gray-700 hover:text-blue-600 transition-colors">
                  Tile Leveler
                </Link>
              </li>
              <li className="border-b border-gray-200 pb-2">
                <Link to="/grout" className="text-gray-700 hover:text-blue-600 transition-colors">
                  Grout
                </Link>
              </li>
              <li className="border-b border-gray-200 pb-2">
                <Link to="/epoxy" className="text-gray-700 hover:text-blue-600 transition-colors">
                  Epoxy
                </Link>
              </li>
              
            </ul>
          </div>
        </aside>
      </header>
    </>
  );
}
