import { Link, NavLink, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import { useAuth } from "./context/AuthContext";
import MovieDetailPage from "./pages/MovieDetailPage";
import MyReviewsPage from "./pages/MyReviewsPage";
import CreateMoviePage from "./pages/CreateMoviePage";
import AllMoviesPage from "./pages/AllMoviesPage";


function App() {
    const { user, logout } = useAuth();

    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                <div className="container">
                    <Link className="navbar-brand" to="/">
                        Movie Reviews
                    </Link>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav me-auto">
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/">
                                    Home
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/movies">
                                    Todas las películas
                                </Link>
                            </li>
                            {/* */}
                        </ul>
                        <ul className="navbar-nav ms-auto">
                            {user ? (
                                <>

                                    <li className="nav-item">
                                        <Link className="nav-link" to="/movies/new">
                                            Crear película
                                        </Link>
                                    </li>
                                    
                                    <li className="nav-item">
                                        <NavLink className="nav-link" to="/my-reviews">
                                            Mis reseñas
                                        </NavLink>
                                    </li>                                    
                                    
                                    <li className="nav-item">
                                        <span className="navbar-text me-3">{user.fullName}</span>
                                    </li>
                                    <li className="nav-item">
                                        <button className="btn btn-outline-light btn-sm" onClick={logout}>
                                            Cerrar sesión
                                        </button>
                                    </li>
                                </>
                            ) : (
                                <>
                                    <li className="nav-item">
                                        <NavLink className="nav-link" to="/login">
                                            Iniciar sesión
                                        </NavLink>
                                    </li>
                                    <li className="nav-item">
                                        <NavLink className="nav-link" to="/register">
                                            Registrarse
                                        </NavLink>
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>
                </div>
            </nav>

            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/movie/:id" element={<MovieDetailPage />} />
                <Route path="/my-reviews" element={<MyReviewsPage />} />  
                <Route path="/movies/new" element={<CreateMoviePage />} />  
                <Route path="/movies" element={<AllMoviesPage />} /> 
            </Routes>
        </>
    );
}

export default App;
