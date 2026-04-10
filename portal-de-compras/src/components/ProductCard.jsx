import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const priceBRL = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(product.price * 5.20);

  return (
    <div className="product-card">
      <img src={product.thumbnail} alt={product.title} />
      <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <h3>{product.title}</h3>
        <p className="price">{priceBRL}</p>
      </div>
      <Link to={`/product/${product.id}`} className="btn-outline" style={{ display: 'block', textAlign: 'center', padding: '0.8rem', borderRadius: '8px', fontWeight: '600', marginTop: '1rem', transition: 'all 0.2s' }}>
        Ver Detalhes
      </Link>
    </div>
  );
}
