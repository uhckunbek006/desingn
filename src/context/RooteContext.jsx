import React, { useEffect, useState } from "react";
import { Design } from ".";
import axios from "axios";

const RooteContext = ({ children }) => {
  const [product, setProduct] = useState([]);
  const [order, setOrder] = useState([]);

  async function getProduct() {
    let res = await axios(
      `https://api-crud.elcho.dev/api/v1/15568-67561-c23e8/design`
    );
    const { data } = res.data;
    console.log(data, "loog");
    setProduct(data);
  }

  function getOrder() {
    let res = JSON.parse(localStorage.getItem("order")) || [];
    console.log(res);
    setOrder(res);
  }

  useEffect(() => {
    getProduct();
    getOrder();
  }, []);
  return (
    <Design.Provider
      value={{
        product,
        order,
        setOrder,
        setProduct,
      }}
    >
      {children}
    </Design.Provider>
  );
};

export default RooteContext;
