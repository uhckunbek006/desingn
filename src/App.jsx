import { Route, Routes } from "react-router-dom";
import "./App.scss";
import Header from "./leyout/header/Header";
import Admin from "./paiges/admin/Admin";
import Menu from "./paiges/menu/Menu";
import MyOrders from "./paiges/myorders/MyOrders";

function App() {
  let routers = [
    {
      id: 1,
      path: "admin",
      element: <Admin />,
    },
    {
      id: 2,
      path: "menu",
      element: <Menu />,
    },
    {
      id: 3,
      path: "orders",
      element: <MyOrders />,
    },
  ];
  return (
    <>
      <Header />
      <Routes>
        {routers.map((el) => {
          return <Route path={el.path} element={el.element} key={el.id} />;
        })}
      </Routes>
    </>
  );
}

export default App;
