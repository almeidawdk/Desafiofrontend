import React from 'react';

export default function Footer() {
  return (
    <footer style={footerStyle}>
      <p>&copy; 2026 Desenvolve Shop - Todos os direitos reservados.</p>
    </footer>
  );
}

const footerStyle = {
  textAlign: 'center',
  padding: '1.5rem',
  backgroundColor: '#f4f4f4',
  marginTop: 'auto', // Faz o footer "empurrar" para baixo
  borderTop: '1px solid #ddd'
};