// src/components/ProductGrid.js - NOVO ESTILO PARA BOTÕES DE CATEGORIA

import React, { useState } from "react";
import ProductCard from "./productCard";
// ... (mantenha todas as suas importações de imagem) ...
import tenebrioMolitorImage from "../assets/image/tenebrio1.png";
import tenebrioMolitorImage2 from "../assets/image/tenebrio2.jpg";
import tenebrioMolitorImage3 from "../assets/image/tenebrio3.jpg";
import tenebrioMolitorImage4 from "../assets/image/tenebrio4.jpg";
import tenebrioMolitorImage5 from "../assets/image/tenebrio5.jpg";
import tenebrioMolitorImage6 from "../assets/image/tenebrio6.jpg";
import griloimage from "../assets/image/grilos/grilo.jpg";
import griloimage2 from "../assets/image/grilos/grilo2.jpg";
import griloimage3 from "../assets/image/grilos/grilos3.jpg";
import griloimage4 from "../assets/image/grilos/grilos4.jpg";
import dubiuaimage from "../assets/image/Dubia/dubia1.jpg";
import dubiaimage2 from "../assets/image/Dubia/dubia2.jpg";


export default function ProductGrid({ addToCart }) {
  // Mantenha seu objeto productData aqui (certifique-se de que os paths das imagens estão corretos)
  const productData = {
    Dubia: [
      { 
        image: dubiuaimage,
        title: "Barata Dubia", // Título ajustado para corresponder ao design
        price: "25,00", 
        quantity: "200", 
        description: "Alto Teor Cálcio\nFácil Digestão\nSuporte Reprodução" // Descrição formatada para lista
      },
      { 
        image: dubiaimage2, 
        title: "Dubia Food", 
        price: "25,00", 
        quantity: "200", 
        description: "Alimento natural para pássaros e insetos." 
      },
      { 
        image: tenebrioMolitorImage , 
        title: "Barata Dubia", 
        price: "25,00", 
        quantity: "200", 
        description: "Alto Teor Cálcio\nFácil Digestão\nSuporte Reprodução" 
      },
      { 
        image: tenebrioMolitorImage , 
        title: "Barata Dubia", 
        price: "25,00", 
        quantity: "200", 
        description: "Alto Teor Cálcio\nFácil Digestão\nSuporte Reprodução" 
      },
    ],
    Tenebrios: {
      subcategories: {
        "Tenebrio Molitor": [
          { 
            image: tenebrioMolitorImage, 
            title: "Tenebrio Desidratado", 
            price: "35,00", 
            quantity: "400", 
            description: "45% Proteína\nFonte de Ferro e Zin\nEstimula Crescimento" 
          },
          { 
            image: tenebrioMolitorImage2, 
            title: "Tenebrio Vivo", 
            price: "35,00", 
            quantity: "400", 
            description: "Fonte natural de proteína" 
          },
          { 
            image: tenebrioMolitorImage3, 
            title: "Tenebrio Seco", 
            price: "35,00", 
            quantity: "400", 
            description: "Fonte natural de proteína" 
          },
          { 
            image: tenebrioMolitorImage4, 
            title: "Tenebrio Orgânico", 
            price: "35,00", 
            quantity: "400", 
            description: "Fonte natural de proteína" 
          },
          { 
            image: tenebrioMolitorImage5, 
            title: "Tenebrio Congelado", 
            price: "35,00", 
            quantity: "400", 
            description: "Fonte natural de proteína" 
          },
          { 
            image: tenebrioMolitorImage6, 
            title: "Tenebrio Premium", 
            price: "35,00", 
            quantity: "400", 
            description: "Fonte natural de proteína" 
          },
        ],
        "Tenebrio Grande": [
          { 
            image: tenebrioMolitorImage, // Usando uma imagem temporária
            title: "TENEBRIO GRANDE", 
            price: "65,00", 
            quantity: "1000", 
            description: "Alimento vivo premium" 
          },
        ],
      },
    },
    Grilo: [
      { 
        image: griloimage, 
        title: "Grilos Vivos", 
        price: "30,00", 
        quantity: "500", 
        description: "Proteína Essencial\nVitaminos B12\nEnergia Natural" 
      },
      { 
        image: griloimage2,
        title: "Grilos Vivos Pequenos", 
        price: "30,00", 
        quantity: "500", 
        description: "Fonte de proteína para pets carnívoros." 
      },
      { 
         image: griloimage3, 
        title: "Grilos Vivos Médios", 
        price: "30,00", 
        quantity: "500", 
        description: "Fonte de proteína para pets carnívoros." 
      },
      { 
         image: griloimage4,
        title: "Grilos Vivos Grandes", 
        price: "30,00", 
        quantity: "500", 
        description: "Fonte de proteína para pets carnívoros." 
      },
    ],
    Combos: [
      { 
        image: griloimage4, // Usando uma imagem temporária
        title: "Combo Nutrição Total", 
        price: "60,00", 
        quantity: "1000", 
        description: "Mix Completo\nSaúde Óssea\nCores Vibrantes" 
      },
    ],
  };

  // Estados para categorias e subcategorias selecionadas
  // Defina a categoria inicial como "Tenebrios" ou "Dubia" para que apareça ao carregar
  const [selectedCategory, setSelectedCategory] = useState("Tenebrios"); // Ou "Dubia" se preferir
  const [selectedSubcategory, setSelectedSubcategory] = useState(
    selectedCategory === "Tenebrios"
      ? Object.keys(productData.Tenebrios.subcategories)[0]
      : null
  );

  const renderProducts = () => {
    const categoryData = productData[selectedCategory];

    if (!categoryData) {
        return <p className="text-center text-gray-500 col-span-full">Nenhum produto encontrado nesta categoria.</p>;
    }

    if (selectedCategory === "Tenebrios" && selectedSubcategory) {
      const products = categoryData.subcategories[selectedSubcategory];
      return products.map((product, index) => (
        <ProductCard
          key={product.title + index} // Usar title + index para chave única
          image={product.image}
          title={product.title}
          price={product.price}
          quantity={product.quantity}
          description={product.description}
          addToCart={addToCart}
        />
      ));
    }

    if (Array.isArray(categoryData)) {
      return categoryData.map((product, index) => (
        <ProductCard
          key={product.title + index} // Usar title + index para chave única
          image={product.image}
          title={product.title}
          price={product.price}
          quantity={product.quantity}
          description={product.description}
          addToCart={addToCart}
        />
      ));
    }
    return null;
  };

  return (
    <div className="px-4 py-12 max-w-7xl mx-auto">
      {/* Título da Seção */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold text-green-800 tracking-tight">NOSSOS PRODUTOS</h2>
        <p className="mt-2 text-xl text-gray-600">Nutrição Superior para Seus Animais</p>
      </div>

      {/* Filtros de Categoria */}
      <div className="mb-10 flex justify-center gap-3 md:gap-4 flex-wrap">
        {Object.keys(productData).map((category) => (
          <button
            key={category}
            onClick={() => {
              setSelectedCategory(category);
              setSelectedSubcategory(
                category === "Tenebrios"
                  ? Object.keys(productData.Tenebrios.subcategories)[0]
                  : null
              );
            }}
            className={`px-6 py-3 rounded-full text-base font-bold transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg
              ${selectedCategory === category
                ? "bg-orange-500 text-white shadow-md"
                : "bg-green-600 text-white hover:bg-green-700" // Cor principal verde para os botões não selecionados
              }`}
          >
            {category === "Dubia" ? "BARATAS DUBIA" : category.toUpperCase()} {/* Renomeia 'Dubia' para 'TODOS' */}
          </button>
        ))}
      </div>

      {/* Filtros de Subcategorias (se houver) */}
      {selectedCategory === "Tenebrios" && (
        <div className="mb-10 flex justify-center gap-3 md:gap-4 flex-wrap">
          <h3 className="sr-only">Subcategorias de Tenebrios</h3> {/* Esconde visualmente */}
          {Object.keys(productData.Tenebrios.subcategories).map((subcategory) => (
            <button
              key={subcategory}
              onClick={() => setSelectedSubcategory(subcategory)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300
                ${selectedSubcategory === subcategory
                  ? "bg-green-700 text-white shadow-md"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
            >
              {subcategory}
            </button>
          ))}
        </div>
      )}

      {/* Exibição dos produtos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {renderProducts()}
      </div>
          <p className="mt-8 text-center text-gray-500 text-sm">
            Os valores "à partir de" e a quantidade são ilustrativos. Verifique a descrição do produto para detalhes.
          </p>
    </div>
  );
}