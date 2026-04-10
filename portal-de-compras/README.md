# 🛒 Lara Store - Portal de Compras

**Lara Store** é um e-commerce desenvolvido com React e Vite, consumindo dados da [Fake Store API](https://fakestoreapi.com/). Este projeto demonstra a implementação de funcionalidades essenciais de uma loja virtual, focado em organização, navegação fluída e gerenciamento de estado global.

## 🚀 Funcionalidades

- **Listagem de Produtos:** Grid responsivo dos produtos disponíveis.
- **Página de Detalhes:** Roteamento dinâmico para visualização das características de cada item.
- **Busca e Filtros:** 
  - Pesquisa em tempo real com Debounce (a busca evita sobrecarregar a interface a cada nova letra).
  - Filtragem local via Sidebar por Categorias dinâmicas vindas da API.
- **Carrinho de Compras:** 
  - Adição de produtos utilizando a Context API.
  - Formatação e cálculo do preço base em BRL (R$).
  - **Persistência (Local Storage):** carrinho e tema não são perdidos ao dar F5 na página.
- **UI/UX Moderno:**
  - Animações refinadas entre as trocas de rotas graças ao *Framer Motion*.
  - Alternância de *Tema (Dark/Light Mode)* pelo Header.

## 🛠️ Tecnologias Utilizadas

- **[React]**: Interface componentizada.
- **[Vite]**: Inicialização e Build ultrarápido.
- **[React Router DOM]**: Rotas e Linkagem SPA (Single Page Application).
- **[Axios]**: Centralização e facilidade das requisições via Fetch na Fake API.
- **[Context API]**: Distribuição e escuta global da "Store" do Carrinho e do status dos itens de forma orgânica à stack do React.
- **[Framer Motion]**: Micro-Animações de entrada nas *Pages*.
- **[Use-Debounce]**: Utilitário robusto de timeout nativo em componentes.

## 📦 Como rodar o projeto localmente

Siga estreitamente as instruções para iniciar o sistema na sua máquina:

1. **Navegue até o diretório do frontend:**
   ```bash
   cd portal-de-compras
   ```

2. **Instale os pacotes (node_modules):**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

4. **Acesse:**
   O terminal exibirá um link (por exemplo `http://localhost:5173/`). Abra e utilize todas as funcionalidades descritas!
