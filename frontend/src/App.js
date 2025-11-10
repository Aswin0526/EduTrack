import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Pages/Login";
import Cportal from "./Pages/Cportal";
import Error404 from "./Pages/Error404";
import { useState } from "react";
import Tportal from "./Pages/Tportal";
import JwtProtectedRoute from "./Components/JwtProtectedRoute";
import TeacherManage from "./Pages/TeacherManage";
import Pportal from "./Pages/Pportal";
import PassChange from "./Pages/PassChange";
import StudentManage from "./Pages/StudentManage";
import UpdateMarks from "./Components/UpdateMarks";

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
          path="/*"
          element={
            <JwtProtectedRoute>
              <Error404 />
            </JwtProtectedRoute>
          }
        />
        <Route
          path="/TDASHBOARD"
          element={
            <JwtProtectedRoute>
              <Tportal />
            </JwtProtectedRoute>
          }
        />
        <Route
          path="/marksUpload"
          element={
            <JwtProtectedRoute>
              <Cportal />
            </JwtProtectedRoute>
          }
        />
        <Route
          path="/teachermanage"
          element={
            <JwtProtectedRoute>
              <TeacherManage />
            </JwtProtectedRoute>
          }
        />
        <Route
          path="/PDASHBOARD"
          element={
            <JwtProtectedRoute>
              <Pportal />
            </JwtProtectedRoute>
          }
        />

        <Route
          path="/PassChange"
          element={
            <JwtProtectedRoute>
              <PassChange />
            </JwtProtectedRoute>
          }
        />
        <Route
          path="/studentmanage"
          element={
            <JwtProtectedRoute>
              <StudentManage />
            </JwtProtectedRoute>
          }
        />
        <Route
          path="/UpdateMarks"
          element={
            <JwtProtectedRoute>
              <UpdateMarks />
            </JwtProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
