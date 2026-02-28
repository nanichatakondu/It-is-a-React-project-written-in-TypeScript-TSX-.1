import { Routes, Route, BrowserRouter } from "react-router-dom";
import Login from "../Login/Login";
import Signup from "../Signup/Signup";
import Temp from "../Temp/Temp"; // your starting page
import Landing from "../Landing/Landing";

export default function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Temp />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/Landing" element={<Landing/>}/>
    </Routes>
    </BrowserRouter>
  );
}
