import { useEffect, useState } from 'react';
import { useDebounce } from 'use-debounce';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch] = useDebounce(searchTerm, 500);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/products/categories')
      .then(res => setCategories(res.data))
      .catch(err => console.error("Erro categorias", err));
  }, []);

  useEffect(() => {
    setLoading(true);
    const url = selectedCategory ? `/products/category/${selectedCategory}` : '/products?limit=0';
    api.get(url)
      .then(res => {
        setProducts(res.data.products);
        setLoading(false);
      })
      .catch(err => {
        console.error("Erro produtos", err);
        setLoading(false);
      });
  }, [selectedCategory]);

  const filteredProducts = products.filter(product => 
    product.title.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  return (
    <motion.div 
      className="container"
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0, y: -20 }}
      style={{ padding: '3rem 20px' }}
    >
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--text-main)', fontWeight: '800', letterSpacing: '-1px' }}>Encontre o que você precisa</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>Explore nossa vitrine inteligente e descubra as melhores ofertas e produtos de alta qualidade separados especialmente para você.</p>
      </div>

      <div id="categorias" style={{ display: 'flex', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap', alignItems: 'center', backgroundColor: 'var(--surface)', padding: '1.5rem', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border)' }}>
        
        <div style={{ position: 'relative', flex: 2, minWidth: '250px' }}>
          <Search size={20} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            placeholder="Pesquisar produtos (debounce)..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-modern"
            style={{ width: '100%', paddingLeft: '40px' }}
          />
        </div>

        <select 
          value={selectedCategory} 
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="input-modern"
          style={{ flex: 1, minWidth: '200px', textTransform: 'capitalize', cursor: 'pointer' }}
        >
          <option value="">Todas as Categorias</option>
          {categories.map(cat => (
             <option key={cat.slug} value={cat.slug} style={{ textTransform: 'capitalize' }}>{cat.name}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', fontSize: '1.2rem', padding: '4rem 0', color: 'var(--text-muted)' }}>
          <div style={{ display: 'inline-block', width: '40px', height: '40px', borderRadius: '50%', border: '4px solid var(--border)', borderTopColor: 'var(--primary)', animation: 'spin 1s linear infinite', marginBottom: '1rem' }} />
          <br />
          Carregando vitrine...
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      ) : (
        <main className="product-grid">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
          {filteredProducts.length === 0 && (
             <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px dashed var(--border)' }}>
               <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Nenhum produto encontrado</h3>
               <p>Tente buscar por termos diferentes ou alterar a sua categoria de filtro.</p>
             </div>
          )}
        </main>
      )}
    </motion.div>
  );
}
