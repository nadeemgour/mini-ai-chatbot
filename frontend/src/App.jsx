
import { Link, Navigate, Route, Routes } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Documents from "./pages/Documents";
import Chat from "./pages/Chat";

import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./App.css";

function App() {
    const { user, logout } = useAuth();

    return (
        <>
            {user && (
                <nav className="navbar navbar-dark bg-dark px-4">
                    <Link className="navbar-brand fw-bold" to="/documents">
                        <i className="bi bi-robot me-2"></i>
                        Mini AI Chatbot
                    </Link>

                   

                    <div className="d-flex align-items-center gap-3">
                        <span className="text-white">
                            {user.name}
                        </span>

                        <Link className="nav-link text-white" to="/chat">
                            <i className="bi bi-chat-dots me-1"></i>
                            Chat
                        </Link>

                        <button
                            className="btn btn-outline-light btn-sm"
                            onClick={logout}
                        >
                            Logout
                        </button>
                    </div>
                </nav>
            )}

            <Routes>
                <Route path="/login" element={
                    user ? <Navigate to="/documents" replace /> : <Login />
                } />

                <Route path="/register" element={
                    user ? <Navigate to="/documents" replace /> : <Register />
                } />

                <Route element={<ProtectedRoute />}>
                    <Route path="/chat" element={<Chat />} />
                    <Route path="/documents" element={<Documents />} />
                </Route>
                 

                <Route path="*" element={
                    <Navigate to={user ? "/documents" : "/login"} replace />
                } />
            </Routes>
        </>
    );
}

export default App;
