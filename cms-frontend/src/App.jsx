import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import HeroSettings from "./pages/HeroSettings";
import CategoryCards from "./pages/CategoryCards";
import GetInvolved from "./pages/GetInvolved";
import AboutPages from "./pages/AboutPages";
import Resources from "./pages/Resources";
import Blog from "./pages/Blog";
import BlogEdit from "./pages/BlogEdit";
import Donate from "./pages/Donate";
import Contact from "./pages/Contact";
import AccountSettings from "./pages/AccountSettings";

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="hero" element={<HeroSettings />} />
          <Route path="categories" element={<CategoryCards />} />
          <Route path="get-involved" element={<GetInvolved />} />
          <Route path="about" element={<AboutPages />} />
          <Route path="resources" element={<Resources />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:id" element={<BlogEdit />} />
          <Route path="donate" element={<Donate />} />
          <Route path="contact" element={<Contact />} />
          <Route path="account" element={<AccountSettings />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}
