import React, { useContext, useEffect } from "react";
import "./Menu.scss";
import { Design } from "../../context";

const Menu = () => {
  const { product } = useContext(Design);

  function AddOrder(item) {
    let res = JSON.parse(localStorage.getItem("order")) || [];
    let result = [...res, item];
    localStorage.setItem("order", JSON.stringify(result));
  }


  return (
    <div id="menu">
      <div className="container">
        <div className="menu">
          <h1>MENU</h1>
          <div className="menu--blocks">
            {product.map((el) => (
              <div className="menu--blocks__block" key={el._id}>
                <img src={el.url} alt="img" />
                <h2>{el.name}</h2>
                <div className="menu--blocks__block--btn">
                  <h3>{el.price}$</h3>
                  <button onClick={() => AddOrder(el)}>to order</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
