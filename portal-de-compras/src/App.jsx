import { useEffect, useState } from 'react';
import api from './services/api';
import ProductCard from './components/ProductCard';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true); // UX: Indicador de loading

  useEffect(() => {
    api.get('/products')
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(err => console.error("Erro ao buscar produtos", err));
  }, []);

  if (loading) return <div>Carregando produtos...</div>;

  return (
    <div>
    <Header />
      
      <main className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </main>
      <Footer />
    </div>
    
  );
}

export default App;