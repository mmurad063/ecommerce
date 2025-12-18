import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import ProductCard from "./components/ProductCard";
import ProductTable from "./components/ProductTable";
import Modal from "./components/Modal";

const API_URL = "https://dummyjson.com/products";

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);


  const handleData = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setProducts(data.products);
    } catch (error) {
      toast.error("Failed to fetch products");
    }
  };


  const alreadyAdded = (id) => {
    return cart.some((item) => item.id === id);
  };
  const addToTable = (product) => {
    if (alreadyAdded(product.id)) {
      toast.warning("Product already in table");
      return;
    }

    const newCart = [...cart, { ...product, quantity: 1 }];
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart)); // 8
    toast.success("Product added to table"); // 6
  };

  const openModal = (product) => setSelectedProduct(product);
  const closeModal = () => setSelectedProduct(null);



  const updateQty = (id, type) => {
    const updated = cart.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity:
              type === "inc"
                ? item.quantity + 1
                : Math.max(1, item.quantity - 1),
          }
        : item
    );

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };


  const removeItem = (id) => {
    const filtered = cart.filter((item) => item.id !== id);
    setCart(filtered);
    localStorage.setItem("cart", JSON.stringify(filtered));
  };


  useEffect(() => {
    handleData();

    const storedCart = localStorage.getItem("cart"); // 9
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, []);

  return (
    <div className="container">
      <h2>Product Table</h2>

      <ProductTable
        cart={cart}
        updateQty={updateQty}
        removeItem={removeItem}
      />

      <h2>Products</h2>

      <div className="grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToTable={addToTable}
            added={cart.some((item) => item.id === product.id)}
            openModal={openModal}
          />
        ))}
      </div>

       <Modal product={selectedProduct} closeModal={closeModal} />

      <ToastContainer
        position="top-right"
        autoClose={2000}
        pauseOnHover
        theme="colored"
      />
    </div>
  );
}
