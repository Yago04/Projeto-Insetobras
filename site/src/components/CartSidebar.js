// src/components/CartSidebar.jsx - ATUALIZADO COM TRANSIÇÕES

import React from "react";
import { X, Trash2, ShoppingCart, Plus, Minus } from "lucide-react";

// Adicionamos 'cartOpen' às props recebidas
const CartSidebar = ({ cartOpen, cartItems, onClose, onRemove, onIncrease, onDecrease }) => {
  
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(String(item.price).replace(",", "."));
      return total + (price * item.quantity);
    }, 0).toFixed(2);
  };

  return (
    // Fundo escurecido (overlay)
    <div
      // 1. Classes de transição para o fundo
      className={`fixed inset-0 bg-black z-40 transition-opacity duration-300 ease-in-out
        ${cartOpen ? 'bg-opacity-50' : 'bg-opacity-0 pointer-events-none'}`
      }
      onClick={onClose}
    >
      {/* O painel do carrinho */}
      <div 
        onClick={(e) => e.stopPropagation()}
        // 2. Classes de transição para o painel deslizar
        className={`fixed top-0 right-0 bg-gray-50 w-full max-w-sm h-full shadow-xl z-50 flex flex-col transform transition-transform duration-300 ease-in-out
          ${cartOpen ? 'translate-x-0' : 'translate-x-full'}`
        }
      >
        {/* Cabeçalho */}
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">Meu Carrinho</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-200">
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Lista de Produtos (sem alterações aqui) */}
        {cartItems.length === 0 ? (
          <div className="flex-grow flex flex-col justify-center items-center text-gray-500">
            <ShoppingCart className="w-16 h-16 mb-4" />
            <h3 className="text-lg font-semibold">Seu carrinho está vazio</h3>
          </div>
        ) : (
          <ul className="flex-grow overflow-y-auto p-4 space-y-4">
            {cartItems.map((product) => (
              <li key={product.title} className="flex gap-4 bg-white p-3 rounded-lg shadow-sm border border-gray-200">
                <img src={product.image} alt={product.title} className="w-20 h-20 object-cover rounded-md" />
                <div className="flex-grow flex flex-col">
                  <div className="flex justify-between items-start">
                    <p className="font-semibold text-gray-800 flex-grow pr-2">{product.title}</p>
                    <button onClick={() => onRemove(product.title)} className="p-1 rounded-full hover:bg-red-100 text-red-500">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-2 border border-gray-300 rounded">
                      <button onClick={() => onDecrease(product.title)} className="px-2 py-1 hover:bg-gray-200">
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-2 font-semibold">{product.quantity}</span>
                      <button onClick={() => onIncrease(product.title)} className="px-2 py-1 hover:bg-gray-200">
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="font-bold text-gray-800">R$ {product.price}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Rodapé (sem alterações aqui) */}
        {cartItems.length > 0 && (
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex justify-between items-center mb-4 text-lg">
              <span className="font-semibold text-gray-800">Total:</span>
              <span className="font-bold text-green-700">R$ {calculateTotal()}</span>
            </div>
            <button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition-colors">
              Finalizar Compra
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartSidebar;