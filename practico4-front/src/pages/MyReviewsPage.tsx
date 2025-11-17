import { useEffect, useState, type FormEvent } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import type { Review } from "../types/api";
import { getMyReviews, updateReview, deleteReview } from "../services/reviews";

const MyReviewsPage = () => {
    const { user, loading: authLoading } = useAuth();
    const navigate = useNavigate();

    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editRating, setEditRating] = useState<number>(5);
    const [editText, setEditText] = useState<string>("");
    const [saving, setSaving] = useState(false);

    
    useEffect(() => {
        if (!authLoading && !user) {
            navigate("/login");
        }
    }, [authLoading, user, navigate]);

   
    useEffect(() => {
        const load = async () => {
            if (!user) return;
            setLoading(true);
            setError(null);
            try {
                const data = await getMyReviews();
                setReviews(data);
            } catch (err) {
                console.error(err);
                setError("Error al cargar tus reseñas.");
            } finally {
                setLoading(false);
            }
        };
        if (!authLoading && user) {
            load();
        }
    }, [authLoading, user]);

    const startEdit = (review: Review) => {
        setEditingId(review.id);
        setEditRating(review.rating);
        setEditText(review.text);
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditRating(5);
        setEditText("");
    };

    const handleUpdate = async (e: FormEvent, reviewId: number) => {
        e.preventDefault();
        if (editRating < 1 || editRating > 5) {
            setError("La puntuación debe estar entre 1 y 5.");
            return;
        }
        setSaving(true);
        setError(null);
        try {
            const updated = await updateReview(reviewId, editRating, editText);
            setReviews(prev =>
                prev.map(r => (r.id === reviewId ? updated : r)),
            );
            cancelEdit();
        } catch (err) {
            console.error(err);
            setError("Error al actualizar la reseña.");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("¿Seguro que deseas eliminar esta reseña?")) return;
        try {
            await deleteReview(id);
            setReviews(prev => prev.filter(r => r.id !== id));
            if (editingId === id) {
                cancelEdit();
            }
        } catch (err) {
            console.error(err);
            alert("Error al eliminar la reseña.");
        }
    };

    if (authLoading || loading) {
        return (
            <div className="container py-4">
                <p>Cargando...</p>
            </div>
        );
    }

    if (!user) {
        return null;
    }

    return (
        <div className="container py-4">
            <h1 className="mb-4">Mis reseñas</h1>

            {error && <div className="alert alert-danger">{error}</div>}

            <p className="text-muted">
                Para crear una nueva reseña, entra al detalle de una película y hazla desde ahí.
            </p>

            <h3 className="mb-3">Tus reseñas</h3>
            {reviews.length === 0 && <p>Aún no has hecho ninguna reseña.</p>}

            <div className="list-group">
                {reviews.map(review => (
                    <div key={review.id} className="list-group-item">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                            <div>
                                <strong>{review.movie.title}</strong>{" "}
                                <span className="text-muted">({review.movie.year})</span>
                            </div>
                            <span>⭐ {review.rating}</span>
                        </div>

                        {editingId === review.id ? (
                            <form onSubmit={e => handleUpdate(e, review.id)}>
                                <div className="mb-2">
                                    <label className="form-label">Puntuación (1 a 5)</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        min={1}
                                        max={5}
                                        value={editRating}
                                        onChange={e => setEditRating(Number(e.target.value))}
                                        required
                                    />
                                </div>
                                <div className="mb-2">
                                    <label className="form-label">Texto</label>
                                    <textarea
                                        className="form-control"
                                        rows={3}
                                        value={editText}
                                        onChange={e => setEditText(e.target.value)}
                                        required
                                    />
                                </div>
                                <button
                                    className="btn btn-primary btn-sm"
                                    type="submit"
                                    disabled={saving}
                                >
                                    {saving ? "Guardando..." : "Guardar cambios"}
                                </button>
                                <button
                                    className="btn btn-secondary btn-sm ms-2"
                                    type="button"
                                    onClick={cancelEdit}
                                >
                                    Cancelar
                                </button>
                            </form>
                        ) : (
                            <>
                                <p className="mb-1">{review.text}</p>
                                <small className="text-muted">
                                    {new Date(review.createdAt).toLocaleString()}
                                </small>
                                <div className="mt-2 d-flex gap-2">
                                    <Link
                                        to={`/movie/${review.movie.id}`}
                                        className="btn btn-sm btn-outline-primary"
                                    >
                                        Ver película    
                                    </Link>
                                    <button
                                        className="btn btn-sm btn-outline-secondary"
                                        type="button"
                                        onClick={() => startEdit(review)}
                                    >
                                        Editar
                                    </button>
                                    <button
                                        className="btn btn-sm btn-outline-danger"
                                        type="button"
                                        onClick={() => handleDelete(review.id)}
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyReviewsPage;
