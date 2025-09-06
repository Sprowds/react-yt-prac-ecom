import React from "react";
import classes from "./Main.module.css";
import Catalog from "../Catalog/Catalog";

const Main = ({ catalogData, addToOrder }) => {
  return (
    <main>
      <Catalog catalogData={catalogData} addToOrder={addToOrder} />
    </main>
  );
};

export default Main;
