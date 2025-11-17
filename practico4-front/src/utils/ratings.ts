import type { Movie, Review } from "../types/api";

export const getMovieAverage = (movie: Movie): number => {
    if (movie.avgRating != null) return movie.avgRating;

    const reviews: Review[] = movie.reviews ?? [];
    if (reviews.length === 0) return 0;

    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return sum / reviews.length;
};

export const safeRating = (value: number | null | undefined): string => {
    if (value === null || value === undefined) return "Sin puntuación";

    const num = Number(value);
    if (Number.isNaN(num)) return "Sin puntuación";

    return num.toFixed(1); 
};