import React, { useContext } from "react";
import "./MyOrders.scss";
import { Design } from "../../context";

const MyOrders = () => {
  const { order, setOrder } = useContext(Design);

  function delOrder(item) {
    let res = order.filter((el) => el._id !== item);
    localStorage.setItem("order", JSON.stringify(res));
    setOrder(res);
  }
  function Remove() {
    localStorage.removeItem("order");
  }

  function incriment(item) {
    let changeQuantity = order.map((el) => {
      return el._id === item ? { ...el, quantity: el.quantity + 1 } : el;
    });
    localStorage.setItem("basket", JSON.stringify(changeQuantity));
    setOrder(changeQuantity);
  }
  function decrement(item) {
    let changeQuantity = order.map((el) =>
      el._id === item
        ? { ...el, quantity: el.quantity > 1 ? el.quantity - 1 : el.quantity }
        : el
    );
    localStorage.setItem("basket", JSON.stringify(changeQuantity));
    setOrder(changeQuantity);
  }

  return (
    <div id="orders">
      <div className="container">
        <div className="orders">
          <h1>MY ORDERS</h1>
          <div className="orders--nav">
            {order.map((el) => (
              <div className="orders--nav__block" key={el._id}>
                <img src={el.url} alt="img" />
                <div className="orders--nav__block--text">
                  <h2>{el.name}</h2>
                  <h3>{el.price}$</h3>
                </div>
                <div className="orders--nav__block--btn">
                  <h4 onClick={() => delOrder(el._id)}>Delete order</h4>
                  <div className="orders--nav__block--btn__but">
                    <button onClick={() => decrement(el._id)}>-</button>
                    <h5>{el.quantity}</h5>
                    <button onClick={() => incriment(el._id)}>+</button>
                  </div>
                </div>
              </div>
            ))}
            <button onClick={() => Remove()} className="btn">
              to order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyOrders;
