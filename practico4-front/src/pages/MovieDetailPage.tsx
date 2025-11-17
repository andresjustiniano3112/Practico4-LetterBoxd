import { useEffect, useState, type FormEvent } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getMovieById } from "../services/movies";
import { createReview, updateReview, deleteReview } from "../services/reviews";
import type { Movie, Review } from "../types/api";
import { useAuth } from "../context/AuthContext";
import { getMovieAverage } from "../utils/ratings";

const MoviePage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [movie, setMovie] = useState<Movie | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    
    const [rating, setRating] = useState(5);
    const [text, setText] = useState("");
    const [saving, setSaving] = useState(false);

   
    const [userReview, setUserReview] = useState<Review | null>(null);

   
    const refreshUserReviewState = (reviews: Review[]) => {
        if (!user) return;
        const existing = reviews.find((r: Review) => r.user.id === user.id) ?? null;
        setUserReview(existing);
        if (existing) {
            setRating(existing.rating);
            setText(existing.text);
        } else {
            setRating(5);
            setText("");
        }
    };

    useEffect(() => {
        const load = async () => {
            if (!id) return;
            setLoading(true);
            setError(null);
            try {
                const data = await getMovieById(Number(id));
                setMovie(data);

                if (user && data.reviews) {
                    const existing =
                        data.reviews.find((r: Review) => r.user.id === user.id) ?? null;
                    setUserReview(existing);
                    if (existing) {
                        setRating(existing.rating);
                        setText(existing.text);
                    } else {
                        setRating(5);
                        setText("");
                    }
                } else {
                    setUserReview(null);
                    setRating(5);
                    setText("");
                }
            } catch (err) {
                console.error(err);
                setError("No se pudo cargar la película.");
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [id, user]);

    const handleSubmitReview = async (e: FormEvent) => {
        e.preventDefault();
        if (!user) {
            navigate("/login");
            return;
        }
        if (!movie) return;

        if (rating < 1 || rating > 5) {
            setError("La puntuación debe estar entre 1 y 5.");
            return;
        }

        setSaving(true);
        setError(null);
        try {
            const currentReviews: Review[] = movie.reviews ?? [];
            let updatedReviews: Review[] = currentReviews;

            if (userReview) {
                const updated = await updateReview(userReview.id, rating, text);
                updatedReviews = currentReviews.map((r: Review) =>
                    r.id === userReview.id ? updated : r,
                );
            } else {
                const created = await createReview(movie.id, rating, text);
                updatedReviews = [created, ...currentReviews];
            }

            setMovie({ ...movie, reviews: updatedReviews });
            refreshUserReviewState(updatedReviews);
        } catch (err) {
            console.error(err);
            setError("Error al guardar la reseña.");
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteReview = async () => {
        if (!user || !userReview || !movie) return;
        if (!confirm("¿Seguro que deseas eliminar tu reseña?")) return;

        try {
            const currentReviews: Review[] = movie.reviews ?? [];
            const updatedReviews = currentReviews.filter(
                (r: Review) => r.id !== userReview.id,
            );
            await deleteReview(userReview.id);
            setMovie({ ...movie, reviews: updatedReviews });
            setUserReview(null);
            setRating(5);
            setText("");
        } catch (err) {
            console.error(err);
            setError("Error al eliminar la reseña.");
        }
    };

    if (loading) {
        return (
            <div className="container py-4 text-light">
                <p>Cargando...</p>
            </div>
        );
    }

    if (error || !movie) {
        return (
            <div className="container py-4 text-light">
                <div className="alert alert-danger">
                    {error ?? "Película no encontrada."}
                </div>
                <Link to="/" className="btn btn-secondary mt-2">
                    Volver al inicio
                </Link>
            </div>
        );
    }

    const reviews: Review[] = movie.reviews ?? [];
    const avg = getMovieAverage(movie);

    return (
        <div className="container py-4 text-light">
            <div className="row mb-4">
                <div className="col-md-4">
                    {movie.imageUrl && (
                        <img
                            src={movie.imageUrl}
                            alt={movie.title}
                            className="img-fluid rounded"
                        />
                    )}
                </div>
                <div className="col-md-8">
                    <h2>
                        {movie.title} ({movie.year})
                    </h2>
                    <p className="fs-5">
                        ⭐ {avg.toFixed(1)} / 5
                    </p>
                    <Link to="/" className="btn btn-outline-light btn-sm">
                        Volver al inicio
                    </Link>
                </div>
            </div>

            {/* Reseñas de la película */}
            <h4 className="mb-3">Reseñas</h4>
            {reviews.length === 0 ? (
                <p>No hay reseñas todavía para esta película.</p>
            ) : (
                <div className="list-group mb-4">
                    {reviews.map((review: Review) => (
                        <div
                            key={review.id}
                            className="list-group-item bg-dark text-light border-secondary mb-2"
                        >
                            <div className="d-flex justify-content-between">
                                <strong>{review.user.fullName}</strong>
                                <span>⭐ {review.rating} / 5</span>
                            </div>
                            <p className="mb-1">{review.text}</p>
                            <small className="text-muted">
                                {new Date(review.createdAt).toLocaleString()}
                            </small>
                        </div>
                    ))}
                </div>
            )}

            {/* Formulario para la reseña */}
            <div className="card bg-dark text-light">
                <div className="card-body">
                    <h5 className="card-title">
                        {userReview ? "Editar tu reseña" : "Escribe una reseña"}
                    </h5>

                    {!user && (
                        <p>
                            <Link to="/login" className="btn btn-sm btn-primary">
                                Inicia sesión
                            </Link>{" "}
                            para poder escribir una reseña.
                        </p>
                    )}

                    {user && (
                        <>
                            {error && <div className="alert alert-danger">{error}</div>}

                            <form onSubmit={handleSubmitReview}>
                                <div className="mb-3">
                                    <label className="form-label">Puntuación (1 a 5)</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        min={1}
                                        max={5}
                                        value={rating}
                                        onChange={e =>
                                            setRating(Number(e.target.value))
                                        }
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Tu opinión</label>
                                    <textarea
                                        className="form-control"
                                        rows={3}
                                        value={text}
                                        onChange={e => setText(e.target.value)}
                                        required
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={saving}
                                >
                                    {saving
                                        ? "Guardando..."
                                        : userReview
                                        ? "Guardar cambios"
                                        : "Publicar reseña"}
                                </button>
                                {userReview && (
                                    <button
                                        type="button"
                                        className="btn btn-outline-danger ms-2"
                                        onClick={handleDeleteReview}
                                    >
                                        Eliminar mi reseña
                                    </button>
                                )}
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MoviePage;
