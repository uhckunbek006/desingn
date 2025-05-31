import React from "react";
import "./Header.scss";
import headerlogo from "../../assets/image/headerlogo.svg";
import { Link, NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header id="header">
      <div className="container">
        <div className="header">
          <Link to={"/"}>
            <img src={headerlogo} alt="" />
          </Link>
          <div className="header--nav">
            <NavLink to={"/menu"}>Menu</NavLink>
            <NavLink to={"/orders"}>Orders</NavLink>
            <NavLink to={"/admin"}>Admin</NavLink>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
