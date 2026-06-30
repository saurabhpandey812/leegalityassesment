import { Link } from 'react-router-dom';
import NavbarSearch from './NavbarSearch';
import { CartIcon, WishlistIcon, ProfileIcon } from './icons/NavIcons';
import { useSidebar } from '../context/SidebarContext';

function HamburgerIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function Navbar() {
  const { open, toggle } = useSidebar();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className={`navbar-left ${open ? 'sidebar-open' : 'sidebar-collapsed'}`}>
          <Link to="/" className="navbar-logo" aria-hidden={!open} tabIndex={open ? 0 : -1}>
            <span className="logo-icon">🛒</span>
            <span className="logo-text">Product Store</span>
          </Link>
          <button
            type="button"
            className={`navbar-menu-btn ${open ? 'active' : ''}`}
            onClick={toggle}
            aria-label="Toggle filters sidebar"
            aria-expanded={open}
          >
            <HamburgerIcon />
          </button>
        </div>

        <div className="navbar-search">
          <NavbarSearch />
        </div>

        <nav className="navbar-actions" aria-label="User actions">
          <button type="button" className="nav-action-btn" aria-label="Wishlist" title="Wishlist">
            <WishlistIcon />
          </button>
          <button type="button" className="nav-action-btn" aria-label="Add to Cart" title="Cart">
            <CartIcon />
            <span className="nav-badge">0</span>
          </button>
          <button type="button" className="nav-action-btn" aria-label="Profile" title="Profile">
            <ProfileIcon />
          </button>
        </nav>
      </div>
    </header>
  );
}
