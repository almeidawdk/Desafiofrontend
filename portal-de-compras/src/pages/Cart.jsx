import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Trash2, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  const priceBRL = (price) => new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(price * 5.20); 

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '6rem 0' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Seu carrinho está vazio 🛒</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Dê uma olhada em nossos produtos e adicione os que gostar aqui!</p>
        <Link to="/" className="btn-primary">Explorar Produtos</Link>
      </div>
    );
  }

  return (
    <motion.div 
      className="container"
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0, y: -20 }}
    >
      <div style={{ margin: '2rem 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Link to="/" style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '500' }}>
          <ArrowLeft size={16} /> Continuar Comprando
        </Link>
      </div>
      
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Meu Carrinho</h1>
      
      <div className="cart-container">
        <div className="cart-items-section">
          {cartItems.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.thumbnail || item.images?.[0]} alt={item.title} />
              <div className="cart-item-details">
                <h4>{item.title}</h4>
                <p>{priceBRL(item.price)}</p>
              </div>
              
              <div className="quantity-controls">
                <button onClick={() => updateQuantity(item.id, -1)} disabled={item.quantity <= 1}>-</button>
                <span style={{ width: '20px', textAlign: 'center', fontWeight: 'bold' }}>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)}>+</button>
              </div>
              
              <div style={{ fontWeight: 'bold', minWidth: '100px', textAlign: 'right', fontSize: '1.1rem' }}>
                {priceBRL(item.price * item.quantity)}
              </div>
              
              <button className="btn-icon" style={{ color: '#ef4444' }} onClick={() => removeFromCart(item.id)} title="Remover item">
                <Trash2 size={20} />
              </button>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'flex-start', marginTop: '1.5rem' }}>
            <button className="btn-outline" style={{ padding: '0.8rem 1.5rem', borderRadius: '8px', cursor: 'pointer' }} onClick={clearCart}>
              Esvaziar Carrinho
            </button>
          </div>
        </div>
        
        <div className="cart-summary">
          <h2 style={{ marginTop: 0, borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>Resumo do Pedido</h2>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1.5rem 0 0.5rem 0' }}>
            <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
            <span style={{ fontWeight: '600' }}>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalPrice)}</span>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0 1.5rem 0', borderBottom: '1px solid var(--border)' }}>
            <span style={{ color: 'var(--text-muted)' }}>Frete Estimado</span>
            <span style={{ color: 'var(--primary)', fontWeight: '600' }}>Grátis</span>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1.5rem 0', fontWeight: '800', fontSize: '1.4rem' }}>
            <span>Total</span>
            <span>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalPrice)}</span>
          </div>
          
          <button className="btn-primary" style={{ width: '100%', padding: '1.2rem', fontSize: '1.1rem' }}>Finalizar Compra</button>
        </div>
      </div>
    </motion.div>
  );
}
