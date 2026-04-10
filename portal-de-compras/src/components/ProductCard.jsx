export default function ProductCard({ product }) {
  // Formatador de moeda (Requisito 4)
  const priceBRL = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(product.price * 5.20); // Multipliquei por 5.20 pra simular conversão de USD para BRL

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} style={{ width: '100px' }} />
      <h3>{product.title}</h3>
      <p>{priceBRL}</p>
      <button>Ver Detalhes</button>
    </div>
  );
}
