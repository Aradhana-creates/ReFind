import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import LostItem from "./pages/LostItem";
import LostItems from "./pages/LostItems";   // 👈 New Import
import FoundItem from "./pages/FoundItem";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/lost-item" element={<LostItem />} />
      <Route path="/lost-items" element={<LostItems />} />   {/* 👈 New Route */}
      <Route path="/found-item" element={<FoundItem />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;