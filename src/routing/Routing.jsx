import Home from "../pages/Home"
import Cart from "../pages/Cart";
import Navbar from "../components/Navbar"
import { Routes, Route } from "react-router-dom";

const Routing = () => {
  return (
    <>
    <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart/>} />
      </Routes>
    </>
   
  )
}

export default Routing