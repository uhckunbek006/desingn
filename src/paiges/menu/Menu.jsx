import React, { useContext } from "react";
import "./Menu.scss";
import { Design } from "../../context";

const Menu = () => {
  const { product } = useContext(Design);

  function AddOrder(item) {
    let res = JSON.parse(localStorage.getItem("order")) || [];

    const existingItem = res.find((el) => el._id === item._id);

    if (existingItem) {
      res = res.map((el) =>
        el._id === item._id ? { ...el, quantity: el.quantity + 1 } : el
      );
    } else {
      res.push({ ...item, quantity: 1 });
    }

    localStorage.setItem("order", JSON.stringify(res));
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
