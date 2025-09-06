import React from "react";
import classes from "./Menu.module.css";

const Menu = ({ menuItems }) => {
  return (
    <nav>
      <ul className={classes.menu}>
        {menuItems.map((item) => (
          <li className={classes.item} key={item.id}>
            <a href="#" className={classes.link}>
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;
