import React from "react";
import classes from "./Cart.module.css";
import Order from "../Order/Order";

const Cart = ({ productsInCart }) => {
  return (
    <ul className={classes.cart}>
      <h2 className={classes.title}>Корзина товаров</h2>
      {productsInCart.length > 0 ? (
        productsInCart.map((product) => (
          <Order order={product} key={product.id} />
        ))
      ) : (
        <p>Нет товаров в корзине</p>
      )}
    </ul>
  );
};

export default Cart;
