import { BrowserRouter, Routes, Route } from "react-router-dom";
import Main from "./components/main";
import FilteredProducts from "./components/filteredproducts";
import CardDetail from "./components/carddetail";
import Cart from "./components/cart";
import Login from "./components/login";
import ProtectedRoute from "./components/protectedRoute";
import Layout from "./components/layout";
import Register from './components/register/index';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Main />} />
            <Route
              path="/filteredproducts/:type"
              element={<FilteredProducts />}
            />
            <Route
              path="/carddetail/:type/:id"
              element={<CardDetail />}
            />
            <Route path="/cart" element={<Cart />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;