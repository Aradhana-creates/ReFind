import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import LostItem from "./pages/LostItem";
import LostItems from "./pages/LostItems";

import FoundItem from "./pages/FoundItem";
import ViewFoundItems from "./pages/ViewFoundItems";

import Dashboard from "./pages/Dashboard";
import PossibleMatches from "./pages/PossibleMatches";
import ClaimItem from "./pages/ClaimItem";
import Notifications from "./pages/Notifications"; // ✅ New Import

function App() {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Lost Items */}
      <Route path="/lost-item" element={<LostItem />} />
      <Route path="/lost-items" element={<LostItems />} />

      {/* Found Items */}
      <Route path="/found-item" element={<FoundItem />} />
      <Route path="/found-items" element={<ViewFoundItems />} />

      {/* Possible Matches */}
      <Route path="/matches" element={<PossibleMatches />} />

      {/* Claim Item */}
      <Route path="/claim" element={<ClaimItem />} />

      {/* Notifications */}
      <Route path="/notifications" element={<Notifications />} />

      {/* Dashboard */}
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;