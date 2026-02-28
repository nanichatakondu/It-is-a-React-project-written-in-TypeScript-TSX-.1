import { Routes, Route } from "react-router-dom";
import Home from "./Home/Home";
import About from "./about/About";
import Contact from "./contact/contact";
import Rank from "./Rank/Rank";
import Maps from "./Maps/Maps";
import Login from "./Login/Login";
import Signup from "./Signup/Signup";
import Navigation from "./Navigation/Navigation";

export default function App() {
  return (
    <>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/rank" element={<Rank />} />
        <Route path="/maps" element={<Maps />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </>
  );
}
