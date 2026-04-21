import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar, ProtectedRoute } from "./components/ComponentPage";
import {
  Login,
  Register,
  AdminDashboard,
  StudentDashboard,
} from "./pages/Page";
import CreateCourse from "./pages/CreateCourse";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/student"
          element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/create-course"
          element={
            <ProtectedRoute role="admin">
              <CreateCourse />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
