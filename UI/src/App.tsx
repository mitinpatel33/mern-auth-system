import "./App.css";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import SignIn from "./features/auth/SignIn";
import Signup from "./features/auth/Signup";
import ProtectedRoute from "./routes/ProtectedRoute";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect root */}
        <Route path="/" element={<Navigate to="/signin" />} />

        {/* Public Routes */}
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Route */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute role="admin">
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* 404 fallback */}
        <Route path="*" element={<h1>404 Not Found ❌</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
