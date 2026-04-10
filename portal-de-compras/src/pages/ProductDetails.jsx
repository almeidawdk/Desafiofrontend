import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingCart } from 'lucide-react';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(res => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(err => console.error("Erro", err));
  }, [id]);

  if (loading) return <div className="container" style={{ padding: '4rem 0', textAlign: 'center', fontSize: '1.2rem' }}>Carregando detalhes do produto...</div>;
  if (!product) return <div className="container" style={{ padding: '4rem 0', textAlign: 'center', fontSize: '1.2rem' }}>Produto não encontrado.</div>;

  const priceBRL = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(product.price * 5.20);

  return (
    <motion.div 
      className="container"
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0, y: -20 }}
      style={{ padding: '4rem 20px', display: 'flex', gap: '4rem', flexWrap: 'wrap' }}
    >
      <div style={{ flex: '1', minWidth: '300px', backgroundColor: 'var(--surface)', padding: '2rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img src={product.images && product.images.length > 0 ? product.images[0] : product.thumbnail} alt={product.title} style={{ width: '100%', maxHeight: '450px', objectFit: 'contain' }} />
      </div>
      
      <div style={{ flex: '1', minWidth: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <Link to="/" style={{ color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '1.5rem', fontWeight: '500' }}>
          <ArrowLeft size={16} /> Voltar para lista
        </Link>
        
        <span style={{ fontSize: '0.9rem', color: 'var(--primary)', textTransform: 'uppercase', fontWeight: '800', letterSpacing: '1.5px', marginBottom: '8px' }}>
          {product.category}
        </span>
        
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', marginTop: '0', color: 'var(--text-main)', lineHeight: '1.2' }}>
          {product.title}
        </h1>
        
        <h2 style={{ fontSize: '2.5rem', color: 'var(--text-main)', marginBottom: '1.5rem', fontWeight: '800' }}>
          {priceBRL}
        </h2>
        
        <p style={{ lineHeight: '1.8', color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '3rem' }}>
          {product.description}
        </p>
        
        <button onClick={() => addToCart(product)} className="btn-primary" style={{ padding: '1.2rem 2rem', fontSize: '1.1rem', width: '100%', maxWidth: '400px' }}>
          <ShoppingCart size={22} />
          Adicionar ao Carrinho
        </button>
      </div>
    </motion.div>
  );
}
