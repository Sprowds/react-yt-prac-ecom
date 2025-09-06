import React from "react";
import classes from "./Card.module.css";

const Card = ({ item, addToOrder }) => {
  return (
    <article className={classes.card}>
      <div className={classes.img__wrapper}>
        <img src={item.img} alt={item.title} className={classes.img} />
      </div>
      <div className={classes.info__wrapper}>
        <h3 className={classes.title}>{item.title}</h3>
        <p className={classes.desc}>{item.desc}</p>
        <p className={classes.price}>${item.price}</p>
        <button className={classes.btn} onClick={() => addToOrder(item)}>
          +
        </button>
      </div>
    </article>
  );
};

export default Card;
