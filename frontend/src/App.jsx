
import { Routes, Route } from "react-router-dom";
import "./App.css";

import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import SearchMatching from "./pages/SearchMatching.jsx";
import ClaimPage from "./pages/ClaimPage.jsx";
import FoundItem from "./pages/FoundItem.jsx";
import LostItem from "./pages/LostItem.jsx";

import ProtectedRoute from "./components/ProtectedRoute.jsx";
import ScrollToHash from "./components/ScrollToHash.jsx";

function App() {
  return (
    <>
      <ScrollToHash />

      <Routes>
        <Route path="/" element={<Landing />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/search" element={<SearchMatching />} />

        <Route path="/found-item" element={<FoundItem />} />

        <Route path="/lost-item" element={<LostItem />} />

        <Route
          path="/claims"
          element={
            <ProtectedRoute>
              <ClaimPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
