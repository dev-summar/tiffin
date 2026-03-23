import { Navigate, Route, Routes } from "react-router-dom";
import { LoginPage } from "./pages/LoginPage";
import { AdminDashboard } from "./pages/AdminDashboard";
import { CustomerDashboard } from "./pages/CustomerDashboard";
import { useAuth } from "./hooks/useAuth";

function App() {
  const { user, login, logout } = useAuth();

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to={user.role === "admin" ? "/admin" : "/customer"} /> : <LoginPage onLogin={login} />} />
      <Route
        path="/admin"
        element={
          user?.role === "admin" ? (
            <AdminDashboard onLogout={logout} userName={user.name} />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route
        path="/customer"
        element={user?.role === "customer" ? <CustomerDashboard user={user} onLogout={logout} /> : <Navigate to="/" replace />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
