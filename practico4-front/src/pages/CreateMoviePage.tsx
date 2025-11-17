import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { createMovie } from "../services/movies";

const CreateMoviePage = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [year, setYear] = useState<number>(new Date().getFullYear());
    const [imageUrl, setImageUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!user) {
            navigate("/login");
        }
    }, [user, navigate]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setError(null);
        setLoading(true);
        try {
            const movie = await createMovie(title.trim(), year, imageUrl.trim());
            navigate(`/movie/${movie.id}`);
        } catch (err) {
            console.error(err);
            setError("Error al crear la película.");
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return (
            <div className="container py-4">
                <p>Redirigiendo al inicio de sesión...</p>
            </div>
        );
    }

    return (
        <div className="container py-4">
            <h1 className="mb-4">Crear nueva película</h1>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Título</label>
                    <input
                        type="text"
                        className="form-control"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Año</label>
                    <input
                        type="number"
                        className="form-control"
                        min={1900}
                        max={2100}
                        value={year}
                        onChange={e => setYear(Number(e.target.value))}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">URL de la imagen</label>
                    <input
                        type="url"
                        className="form-control"
                        value={imageUrl}
                        onChange={e => setImageUrl(e.target.value)}
                        placeholder="https://ejemplo.com/poster.jpg"
                        required
                    />
                </div>

                <button className="btn btn-primary" type="submit" disabled={loading}>
                    {loading ? "Creando..." : "Crear película"}
                </button>
            </form>
        </div>
    );
};

export default CreateMoviePage;
