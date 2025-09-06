import React, { useState } from "react";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Main from "./components/Main/Main";

import catalogData from "./data/products.json";

function App() {
  const [productsInCart, setProductsInCart] = useState({
    // orders: [],
    // items: catalogData,
    orders: [],
    quantity: 0,
  });

  function addToOrder(item) {
    setProductsInCart((prev) => ({
      ...prev,
      orders: [...prev.orders, item],
    }));
  }

  return (
    <div className="container">
      <Header productsInCart={productsInCart.orders} />
      <Main catalogData={catalogData} addToOrder={addToOrder} />
      <Footer />
    </div>
  );
}

export default App;
