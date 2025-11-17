import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllMovies } from "../services/movies";
import type { Movie } from "../types/api";
import { safeRating } from "../utils/ratings";


const AllMoviesPage = () => {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const load = async () => {
            try {
                const data = await getAllMovies();
                setMovies(data);
            } catch (err) {
                console.error(err);
                setError("Error al cargar las películas.");
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    if (loading) {
        return (
            <div className="container py-4">
                <p>Cargando películas...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container py-4">
                <div className="alert alert-danger">{error}</div>
            </div>
        );
    }

    return (
        <div className="container py-4">
            <h1 className="mb-4">Todas las películas</h1>
            {movies.length === 0 && <p>Todavía no hay películas cargadas.</p>}

            <div className="row g-3">
                {movies.map(movie => (
                    <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={movie.id}>
                        <div className="card h-100">
                            <img
                                src={movie.imageUrl}
                                className="card-img-top"
                                alt={movie.title}
                                style={{ objectFit: "cover", height: "250px" }}
                            />
                            <div className="card-body d-flex flex-column">
                                <h5 className="card-title">{movie.title}</h5>
                                <p className="card-text mb-1">Año: {movie.year}</p>
                                <p className="card-text">
                                    ⭐ {safeRating(movie.avgRating)}
                                </p>
                                <Link to={`/movie/${movie.id}`} className="btn btn-primary mt-auto">
                                    Ver detalles
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AllMoviesPage;
