import React, { useState } from "react";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Carousel from "./components/carousel";
import ProductGrid from "./components/ProductGrid";
import CartSidebar from "./components/CartSidebar";
import Quemsomos from "./components/quemsomos.js";
import hospitalLogo from "./assets/image/logohospital.png";
import banner from "./assets/image/banner2.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './index.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  // FUNÇÃO ATUALIZADA: Adiciona item ou incrementa a quantidade
  const addToCart = (productToAdd) => {
    setCartItems((prevItems) => {
      // 1. Verifica se o produto já existe no carrinho (usando o título como ID)
      const existingItem = prevItems.find(
        (item) => item.title === productToAdd.title
      );

      // 2. Se existir, aumenta a quantidade
      if (existingItem) {
        return prevItems.map((item) =>
          item.title === productToAdd.title
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      // 3. Se não existir, adiciona o novo produto com quantidade 1
      return [...prevItems, { ...productToAdd, quantity: 1 }];
    });
    setCartOpen(true);
  };

  // FUNÇÃO ATUALIZADA: Remove o item completamente, independentemente da quantidade
  const handleRemoveFromCart = (productTitle) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.title !== productTitle)
    );
  };

  // NOVA FUNÇÃO: Aumenta a quantidade de um item no carrinho
  const handleIncreaseQuantity = (productTitle) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.title === productTitle
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // NOVA FUNÇÃO: Diminui a quantidade e remove se chegar a zero
  const handleDecreaseQuantity = (productTitle) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.title === productTitle);

      // Se a quantidade for 1, diminuir irá remover o item
      if (existingItem?.quantity === 1) {
        return prevItems.filter((item) => item.title !== productTitle);
      }
      
      // Caso contrário, apenas diminui a quantidade
      return prevItems.map((item) =>
        item.title === productTitle
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
    });
  };

  return (
    <>
      <Navbar setCartOpen={setCartOpen} cartItemCount={cartItems.length} />
      
      <Carousel />
      
      <ProductGrid addToCart={addToCart} />
      
      <img src={banner} alt="banner" className="h-15 w-full my-5 h-1/2"/>

      <Quemsomos/>
      <Footer />

      {/* ALTERADO: O CartSidebar agora está sempre renderizado e controla sua própria visibilidade */}
      <CartSidebar 
          cartOpen={cartOpen} 
          cartItems={cartItems} 
          onClose={() => setCartOpen(false)}
          onRemove={handleRemoveFromCart}
          onIncrease={handleIncreaseQuantity}
          onDecrease={handleDecreaseQuantity}
      />
    </>
  );
}

export default App;
