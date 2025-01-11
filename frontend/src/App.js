import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Pages/Login";
import Cportal from "./Pages/Cportal";
import ProtectedRoute from "./Components/ProtectedRoute";
import { useState } from "react";
import Tportal from "./Pages/Tportal";
import JwtProtectedRoute from "./Components/JwtProtectedRoute";
function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login handleLogin={handleLogin} />} />
        <Route
          path="/TDASHBOARD"
          element={
            <JwtProtectedRoute>
              <Tportal />
            </JwtProtectedRoute>
          }
        />
        <Route
          path="/CTDashboard"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <Cportal />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
