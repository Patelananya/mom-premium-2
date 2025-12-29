import { Link, useNavigate } from 'react-router-dom'
import { getCart } from '../utils/storage'
import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import './Header.css'

const Header = () => {
  const [cartCount, setCartCount] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const updateCartCount = () => {
      const cart = getCart()
      const count = cart.reduce((sum, item) => sum + item.quantity, 0)
      setCartCount(count)
    }

    updateCartCount()
    
    // Listen for storage changes (when cart is updated from other tabs)
    window.addEventListener('storage', updateCartCount)
    
    // Custom event for same-tab updates
    window.addEventListener('cartUpdated', updateCartCount)

    return () => {
      window.removeEventListener('storage', updateCartCount)
      window.removeEventListener('cartUpdated', updateCartCount)
    }
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/medicines?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <div className="logo-icon">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 4L16 28M4 16L28 16" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                <text x="16" y="21" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold" fontFamily="Arial, sans-serif">m</text>
              </svg>
            </div>
            <span className="logo-text">mom premium</span>
          </Link>
          
          <form className="search-bar" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search medicines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-btn">🔍</button>
          </form>
          
          <nav className="nav">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/medicines" className="nav-link">Medicines</Link>
            {isAuthenticated ? (
              <>
                <div className="user-menu">
                  <span className="user-name">Hi, {user.name}</span>
                  <button onClick={handleLogout} className="logout-btn">Logout</button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link">Login</Link>
                <Link to="/signup" className="nav-link signup-btn">Sign Up</Link>
              </>
            )}
            <Link to="/cart" className="nav-link cart-link">
              Cart
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          </nav>

          <button 
            className="mobile-menu-toggle"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
          >
            ☰
          </button>
        </div>

        {showMobileMenu && (
          <div className="mobile-menu">
            <Link to="/" className="mobile-nav-link">Home</Link>
            <Link to="/medicines" className="mobile-nav-link">Medicines</Link>
            {isAuthenticated ? (
              <>
                <span className="mobile-user-name">Hi, {user.name}</span>
                <button onClick={handleLogout} className="mobile-logout-btn">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="mobile-nav-link">Login</Link>
                <Link to="/signup" className="mobile-nav-link">Sign Up</Link>
              </>
            )}
            <Link to="/cart" className="mobile-nav-link">
              Cart {cartCount > 0 && `(${cartCount})`}
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header

