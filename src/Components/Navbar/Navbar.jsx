import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import logo from '../Assets/logo.png';
import cart_icon from '../Assets/cart_icon.png';
import { ShopContext } from '../../Context/ShopContext';  // ✅ Add this
import { AuthContext } from '../../Context/AuthContext';

const Navbar = () => {
  const { getTotalCartItems } = useContext(ShopContext); // ✅ use context
  const { currentUser, logout } = useContext(AuthContext);
  const [menu, setMenu] = React.useState("shop");

  return (
    <div className="navbar">
      <div className="nav-logo">
        <img src={logo} alt="Logo" />
        <p>SHOPNOW</p>
      </div>

      <ul className="nav-menu">
        <li onClick={() => setMenu("shop")}>
          <Link style={{ textDecoration: 'none' }} to="/">Shop</Link>
          {menu === "shop" ? <hr /> : null}
        </li>
        <li onClick={() => setMenu("mens")}>
          <Link style={{ textDecoration: 'none' }} to="/mens">Men</Link>
          {menu === "mens" ? <hr /> : null}
        </li>
        <li onClick={() => setMenu("womens")}>
          <Link style={{ textDecoration: 'none' }} to="/women">Women</Link>
          {menu === "womens" ? <hr /> : null}
        </li>
        <li onClick={() => setMenu("kids")}>
          <Link style={{ textDecoration: 'none' }} to="/kids">Kids</Link>
          {menu === "kids" ? <hr /> : null}
        </li>
      </ul>

      <div className="nav-login-cart">
        {currentUser ? (
          <>
            <div className="nav-user-pill">
              <span className="nav-user-name">Hi, {currentUser.name}</span>
              {currentUser.role === 'admin' && (
                <Link to="/admin" className="nav-admin-link">
                  Admin panel
                </Link>
              )}
            </div>
            <button type="button" className="nav-logout" onClick={logout} aria-label="Logout">
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">
            <button type="button" aria-label="Login">Login</button>
          </Link>
        )}
        <Link to="/cart" aria-label={`View cart with ${getTotalCartItems()} items`}>
          <img src={cart_icon} alt="Shopping cart" />
        </Link>
        <div className="nav-cart-count" aria-live="polite" aria-label={`${getTotalCartItems()} items in cart`}>{getTotalCartItems()}</div>
      </div>
    </div>
  );
};

export default Navbar;
