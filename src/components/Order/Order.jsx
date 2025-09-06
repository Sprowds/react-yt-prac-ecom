import React from "react";
import classes from "./Order.module.css";

const Order = ({ order }) => {
  return (
    <li className={classes.item}>
      <div className={classes.item__wrapper}>
        <img src={order.img} alt={order.title} className={classes.img} />
        <div className={classes.desc__wrapper}>
          <h3 className={classes.title}>{order.title}</h3>
          <p className={classes.price}>{order.price}$</p>
        </div>
      </div>
      <div className={classes.btn__wrapper}>
        <button className={classes.delete__btn}>−</button>
        <span className={classes.count}>2</span>
        <button className={classes.add__btn}>+</button>
      </div>
    </li>
  );
};

export default Order;
