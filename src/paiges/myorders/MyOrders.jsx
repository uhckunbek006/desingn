import React, { useContext } from "react";
import "./MyOrders.scss";
import { Design } from "../../context";

const MyOrders = () => {
  const { order, setOrder } = useContext(Design);

  function delOrder(id) {
    const updated = order.filter((el) => el._id !== id);
    localStorage.setItem("order", JSON.stringify(updated));
    setOrder(updated);
  }

  function Remove() {
    localStorage.removeItem("order");
    setOrder([]);
  }

  function increment(id) {
    const updated = order.map((el) =>
      el._id === id ? { ...el, quantity: el.quantity + 1 } : el
    );
    localStorage.setItem("order", JSON.stringify(updated));
    setOrder(updated);
  }

  function decrement(id) {
    const updated = order.map((el) =>
      el._id === id
        ? { ...el, quantity: el.quantity > 1 ? el.quantity - 1 : 1 }
        : el
    );
    localStorage.setItem("order", JSON.stringify(updated));
    setOrder(updated);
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
                    <button onClick={() => increment(el._id)}>+</button>
                  </div>
                </div>
              </div>
            ))}
            {order.length > 0 && (
              <button onClick={Remove} className="btn">
                Clear All Orders
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyOrders;
