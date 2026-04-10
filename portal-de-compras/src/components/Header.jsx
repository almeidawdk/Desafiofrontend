import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ShoppingCart, Store, Sun, Moon } from 'lucide-react';

export default function Header() {
  const { totalItems } = useCart();
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  const location = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <header className="glass-header">
      <div className="container header-content">
        <Link to="/" className="logo">
          <Store size={28} />
          Lara Store
        </Link>
        <nav>
          <ul className="nav-links">
            <li><Link to="/">Início</Link></li>
            <li>
              {location.pathname === '/' ? (
                <a href="#categorias">Categorias</a>
              ) : (
                <Link to="/#categorias">Categorias</Link>
              )}
            </li>
            <li style={{ padding: '0 8px' }}>
              <Link to="/cart" className="cart-link">
                <ShoppingCart size={20} />
                <span>Carrinho</span>
                {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
              </Link>
            </li>
            <li>
              <button onClick={toggleTheme} className="btn-icon" title="Alternar Tema">
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}