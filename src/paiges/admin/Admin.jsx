import React, { useState } from "react";
import "./Admin.scss";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";

const Admin = () => {
  const [proUrl, setProUrl] = useState("");
  const [proName, setProName] = useState("");
  const [proPrice, setProPrice] = useState("");
  const [proDesc, setProDesc] = useState("");
  const [proSelect, setProSelect] = useState("");

  const messageError = () =>
    toast.error("🦄 Заполните Пустые Ячейки!", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored",
    });

  function postProduct() {
    if (
      proName.trim() === "" ||
      proPrice.trim() === "" ||
      proUrl.trim() === ""
    ) {
      messageError();
    } else {
      let newProduct = {
        url: proUrl,
        name: proName,
        price: proPrice,
        desc: proDesc,
        select: proSelect,
        quantity: 1,
      };
      axios.post(
        `https://api-crud.elcho.dev/api/v1/15568-67561-c23e8/design`,
        newProduct
      );
      setProUrl("");
      setProPrice("");
      setProName("");
    }
  }

  return (
    <div id="admin">
      <div className="container">
        <div className="admin">
          <h1>CREATE PRODUCT</h1>
          <div className="admin--nav">
            <div className="admin--nav__input">
              <select onChange={(e) => setProSelect(e.target.value)}>
                <option value="choosefile">choose file</option>
              </select>
              {/* <input
                type="text"
                placeholder="Url"
                onChange={(e) => setProUrl(e.target.value)}
                value={proUrl}
              /> */}
              <input
                type="text"
                placeholder="food name"
                onChange={(e) => setProName(e.target.value)}
                value={proName}
              />
              <input
                type="text"
                placeholder="price"
                onChange={(e) => setProPrice(e.target.value)}
                value={proPrice}
              />

              <button onClick={() => postProduct()}>create</button>
            </div>
            <div className="admin--nav__textarea">
              <textarea
                onChange={(e) => setProUrl(e.target.value)}
                value={proUrl}
                placeholder="place for a photo"
              ></textarea>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Admin;
