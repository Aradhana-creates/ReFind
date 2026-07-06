import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import LostItem from "./pages/LostItem";
import FoundItem from "./pages/FoundItem";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/lost-item" element={<LostItem />} />
      <Route path="/found-item" element={<FoundItem />} />
    </Routes>
  );
}

export default App;