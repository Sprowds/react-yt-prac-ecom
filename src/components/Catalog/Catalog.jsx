import React from "react";
import classes from "./Catalog.module.css";

import Card from "../Card/Card";

const Catalog = ({ catalogData, addToOrder }) => {
  return (
    <section className={classes.catalog}>
      {catalogData.map((item) => (
        <Card item={item} key={item.id} addToOrder={addToOrder} />
      ))}
    </section>
  );
};

export default Catalog;
