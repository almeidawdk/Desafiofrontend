import React from 'react';

export default function Header() {
  return (
    <header style={headerStyle}>
      <div style={logoStyle}>🛒 Lara Store</div>
      <nav>
        <ul style={menuStyle}>
          <li><a href="/" style={linkStyle}>Início</a></li>
          <li><a href="#categorias" style={linkStyle}>Categorias</a></li>
          <li><a href="#carrinho" style={linkStyle}>Carrinho (0)</a></li>
        </ul>
      </nav>
    </header>
  );
}

// Estilos rápidos (você pode mover para o CSS depois)
const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1rem 2rem',
  backgroundColor: '#20232a',
  color: 'white',
  boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
};

const logoStyle = { fontSize: '1.5rem', fontWeight: 'bold' };
const menuStyle = { display: 'flex', listStyle: 'none', gap: '20px' };
const linkStyle = { color: 'white', textDecoration: 'none' };